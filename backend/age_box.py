"""For demos only. Pretends a box was given some days ago.
Run: python age_box.py BOXCODE 19"""
import sys
from datetime import timedelta

from app.db import connect, today

code, days = sys.argv[1].upper(), int(sys.argv[2])
with connect() as conn:
    changed = conn.execute(
        """UPDATE boxes SET started_on = %s, remind_on = NULL, remind_done = false
           WHERE code = %s AND status = 'given'""",
        (today() - timedelta(days=days), code)).rowcount
print("Done" if changed else "No linked box has that code")
