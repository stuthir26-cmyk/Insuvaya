"""Turns every line in voice-lines.json into an MP3, one time only.

python make_voice.py            makes the files that are missing
python make_voice.py --compare  makes one Kannada line in three voices
"""
import base64
import json
import os
import sys
from pathlib import Path

import httpx
from dotenv import load_dotenv

HERE = Path(__file__).parent
load_dotenv(HERE / ".env")
FRONTEND = HERE.parent / "frontend"
LINES = json.loads((FRONTEND / "src/voice-lines.json").read_text(encoding="utf-8"))

# Model and speaker for each language. Change them after you compare.
VOICES = {
    "kn": ("bulbul:v4-flash", "chaitra_kn_conversation"),
    "en": ("bulbul:v4-flash", "sanchita_en_companion"),
}
COMPARE = [
    ("bulbul:v4-flash", "chaitra_kn_conversation"),
    ("bulbul:v4-flash", "suchitra_kn_narration"),
    ("bulbul:v3", "kavitha"),
]


def make(text, lang, model, speaker, file):
    reply = httpx.post(
        "https://api.sarvam.ai/text-to-speech",
        headers={"api-subscription-key": os.environ["SARVAM_API_KEY"]},
        json={
            "text": text,
            "language_code": f"{lang}-IN",
            "model": model,
            "speaker": speaker,
            "pace": 0.9,  # a little slower than normal, for older people
            "output_audio_codec": "mp3",
        },
        timeout=60,
    )
    if reply.is_error:
        sys.exit(f"Sarvam said {reply.status_code}: {reply.text}")
    file.parent.mkdir(parents=True, exist_ok=True)
    file.write_bytes(base64.b64decode(reply.json()["audios"][0]))
    print("made", file)


if "--compare" in sys.argv:
    for model, speaker in COMPARE:
        make(LINES["alert"]["kn"], "kn", model, speaker,
             HERE / "voice_compare" / f"{speaker}.mp3")
else:
    for name, line in LINES.items():
        for lang, (model, speaker) in VOICES.items():
            file = FRONTEND / "public/voice" / lang / f"{name}.mp3"
            if line.get("human"):
                print("record this one with a real person:", file)
            elif not file.exists():
                make(line[lang], lang, model, speaker, file)
