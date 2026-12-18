# DeutschQuest Android 1.2

Install DeutschQuest-1.2.apk over the matching v1 build. This is a sideload build for arm64-v8a and x86_64. Keep the old app installed to preserve its data. See HANDOFF.md for project history, validation and next tasks, and EVALUATOR.md for scoring and build instructions.

## Training

Select your CEFR level under the sliders icon. Today recommends a chapter. Complete a lesson or play in Arcade. Review mistakes after 1, 3, 7, 14 and 30 days. Look in Journey & passport for Berlin stations, badges and seals. Win a boss battle to unlock the master trial. Sound and animation can be turned off in Settings. Local duel uses one shared device.

After three rounds or 24 hours, finish the mandatory assessment. Follow the assigned repair and retest after failure. This is a training recommendation. Timed practice uses original material with recurring patterns and synthesized audio. It cannot certify Goethe readiness.

## Encrypted progress sync

1. Prepare a private HTTPS WebDAV folder supporting strong ETags and conditional PUT. Use an account with access only to this folder where possible.
2. Open Settings → Cloud sync. Enter the direct folder URL, username and app password. Generate a key once for a new vault and save it separately in a password manager.
3. Connect and sync. On another device use the same URL, account and saved key. Losing the key prevents recovery of the encrypted copy.
4. Check sync status before switching devices. If both versions changed, choose the copy to keep. This replaces the other profile without merging. Disconnect retains both copies.

The app encrypts the learning profile using AES-256-GCM before upload. Credentials and the recovery key use platform secure storage. Local progress uses app preferences. Exam drafts, detailed reports, recordings, coach chat, reminders, sound, motion and unfinished assessment tasks stay local. Finish pending checks on the original device. Sync runs while the app is open on eligible screens. Use Sync now for a manual retry.

## Voice

Install a German system voice. Enter your own Gemini API key in Settings for the session. The tutor sends context and the speaking examiner sends your recorded voice and conversation to Gemini. Provider charges may apply. Use fictional details. Shadowing lets you compare a local recording with the model sentence. Voice feedback does not determine progression.

## Verification

From this folder run the host Rust build described in EVALUATOR.md, then flutter pub get, flutter test and sh tool/test_sync.sh. The last command needs OpenSSL and Dart. It uses an ephemeral loopback HTTPS fixture. It does not require a cloud account.
## What's new in 1.2

Use the sliders on Today to sign up, log in or log out. A fresh installation offers guest access and local device accounts. Your 1.1 profile stays under Guest. New usernames start empty. A device login cannot recover a forgotten password or retrieve a profile on another device. Connect the same WebDAV vault to transfer progress. Use separate folders and recovery keys for different people. Reminders are shared by the Android installation.

- Worlds opens six sequential adventures. Listen to each clue or reveal its transcript. Choose a response, then supply the missing word. Every fourth scene ends with sentence reconstruction and a choice of epilogue. Tap the skyline icon after clearing the first stop in each world to equip a souvenir. Each first clear counts toward the assessment gate. The story starts at A1 independently of the selected training level.
- Plan sets a 30–300 minute budget and a preferred skill. Start today and tap a block to train at that day's level. Days 1–28 cover A1 and days 29–60 cover A2. The calendar previews the full schedule. Extra minutes go toward weak test skills, missed work or grammar. Block minutes are recommendations. The calendar stays on day 60 after the deadline.
- League opens a monthly, opt-in solo competition against seven simulated rivals. Earn points for the first successful round per activity each day. The third distinct win adds a bonus. Past season totals stay in your profile. Disable scoring with the switch below the standings.
