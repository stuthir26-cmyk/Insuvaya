"""Sends one notification to every phone that asked for it."""
import json
import logging
import os
from urllib.parse import urlparse

from pywebpush import WebPushException, webpush

log = logging.getLogger("uvicorn.error")

# Only the real notification services of Chrome, Firefox, Safari and Edge.
PUSH_SERVICES = ("fcm.googleapis.com", "push.services.mozilla.com",
                 "push.apple.com", "notify.windows.com")

MESSAGES = {
    "owner": {
        "en": "Your needle box is almost full. Tap to listen.",
        "kn": "ನಿಮ್ಮ ಸೂಜಿ ಡಬ್ಬಿ ತುಂಬುತ್ತಾ ಬಂದಿದೆ. ಕೇಳಲು ಒತ್ತಿ.",
    },
    "helper": {
        "en": "Your family member's needle box is almost full. Please help them return it.",
        "kn": "ನಿಮ್ಮ ಕುಟುಂಬದವರ ಸೂಜಿ ಡಬ್ಬಿ ತುಂಬುತ್ತಾ ಬಂದಿದೆ. ಹಿಂತಿರುಗಿಸಲು ಸಹಾಯ ಮಾಡಿ.",
    },
}


def is_push_service(endpoint):
    link = urlparse(endpoint)
    host = link.hostname or ""
    return link.scheme == "https" and any(
        host == name or host.endswith("." + name) for name in PUSH_SERVICES)


def send_reminder(conn, box_code):
    """Returns how many phones were reached."""
    phones = conn.execute(
        "SELECT * FROM push_phones WHERE box_code = %s", (box_code,)).fetchall()
    sent = 0
    for phone in phones:
        message = {
            "title": "Insuvaya",
            "body": MESSAGES[phone["role"]][phone["lang"]],
            "open": "/alert" if phone["role"] == "owner" else "/shops",
        }
        try:
            webpush(
                subscription_info={
                    "endpoint": phone["endpoint"],
                    "keys": {"p256dh": phone["p256dh"], "auth": phone["auth"]},
                },
                data=json.dumps(message),
                vapid_private_key=os.environ["VAPID_PRIVATE_KEY"],
                vapid_claims={"sub": f"mailto:{os.environ['VAPID_EMAIL']}"},
                ttl=24 * 60 * 60,
                timeout=10,
            )
            sent += 1
        except WebPushException as error:
            if error.response is not None and error.response.status_code in (404, 410):
                # The person turned notifications off, so forget this phone.
                conn.execute("DELETE FROM push_phones WHERE endpoint = %s",
                             (phone["endpoint"],))
            else:
                log.warning("A reminder was not sent: %s", error)
    return sent
