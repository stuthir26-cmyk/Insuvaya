"""The reminder maths. Only sums here, so it is easy to test and explain."""
from math import ceil

FULL_LEVEL = 0.75  # remind when the box is three-quarters full


def estimate(capacity, needles_per_week, started_on, today, full_now=False):
    """Example: 50 needles, 14 a week. Remind at 37 needles, which is day 19."""
    days = max(0, (today - started_on).days)
    used = min(capacity, days * needles_per_week // 7)
    remind_at = int(capacity * FULL_LEVEL)
    days_needed = ceil(remind_at * 7 / needles_per_week)
    due = full_now or days >= days_needed
    return {
        "used": capacity if full_now else used,
        "capacity": capacity,
        "days_left": 0 if due else days_needed - days,
        "due": due,
    }
