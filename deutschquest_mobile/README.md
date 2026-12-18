# DeutschQuest Android 1.1

Install DeutschQuest-1.1.apk over the matching v1 build. This is a sideload build for arm64-v8a and x86_64. Keep the old app installed to preserve its data. See HANDOFF.md for project history, validation and next tasks, and EVALUATOR.md for scoring and build instructions.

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
