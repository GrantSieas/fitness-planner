# Fitness Maxing

A dark-mode fitness and wellness planner for home training with dumbbells, a kettlebell and bodyweight.

- Randomised workouts by muscle group, filtered to your equipment
- One-exercise-at-a-time workout logger with rest timer
- Front and back body map showing estimated muscle recovery
- Daily check-in and wellness habits
- XP, daily streaks with streak freezes, daily quests, levels and badges
- Personal records, progress report, weekly volume and monthly fitness tests

## Use it on your iPhone

1. Open the site in Safari.
2. Tap Share, then **Add to Home Screen**.
3. Open it from the Home Screen icon. It runs full screen and works offline.

## Your data

Workouts, food and check-ins are stored on your device (browser storage).
If you turn on sync, a copy is also saved to a private repository that you choose.
If you turn on reminders, your reminder messages, times and notification address are saved in this repository's `REMINDER_SETUP` secret.
Use **You → Settings → Backup** to download a backup now and then, and before clearing Safari data.
Opening the app from the Home Screen icon also protects its storage from Safari's automatic clean-up.

## Files

- `index.html` – the whole app
- `sw.js` – offline support
- `.github/` – the scheduled reminder sender
- `manifest.webmanifest` and icons – Home Screen app setup
