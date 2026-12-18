# DeutschQuest Android handoff

Start in outputs/deutschquest_mobile. This is the active Flutter app. User wants a rigorous adult German Goethe A1–B2 companion, A2 in 60 days, Rust evaluation, frosted glass UI, mandatory repeat testing and guided remediation, adaptive examiner, gamification, notifications, in-app media, cloud sync and an installable updated APK. Preserve decisions, evidence and gaps here. No unrelated portfolio work remains in scope.

## Starting point

- Read ../DeutschQuest/DeutschQuest.md for the product requirements and EVALUATOR.md for rationale. The sibling browser app is an older, separate product. Its experimental Worker and browser sync code were never verified in production. Do not publish or overwrite it incidentally.
- Version 1.0.0+1 was built and signed with this machine's Android debug signing certificate. Keep application ID dev.abhijitkad.deutschquest_mobile and the certificate so an update retains data. Never package credentials. Previous APK is ../DeutschQuest.apk.
- lib/main.dart owns the app, profile in SharedPreferences under profile, course in assets/course.json. export.cjs rebuilds it from ../DeutschQuest/dist. Android package includes 130 generated forms (25/40/25/40), 6250 keyed items, 2820 distinct block texts, 68 phrase sets, 32 grammar chapters, 192 gaps and 64 transformations. Patterns recur. No teacher calibration.
- Rust FFI in rust/lib.rs ranks weaknesses, gates after 3 rounds or 24 hours and calculates thresholds. Precompiled ARM64 and x86_64 .so files under android/app/src/main/jniLibs. Test library on Mac in rust/libquest.dylib. Use PATH=$HOME/Developer/flutter/bin:$PATH, ANDROID_HOME=$HOME/Library/Android/sdk, JAVA_HOME=/Applications/Android Studio.app/Contents/jbr/Contents/Home. Workspace Rust tools in ../../work/cargo/bin with RUSTUP_HOME and CARGO_HOME pointing at ../../work/rustup and ../../work/cargo.
- Earlier tests covered failed checkpoint, restart, repair, passing retest and exam section transitions. A previous emulator rejected adb authorization. No Gemini key is provisioned. Never invent a live test result.

## Current iteration

Started 1.1. Goals in order are cloud sync, restoring web games and animation in Flutter, rigorous voice and evaluator tests, APK build and verification. Check the progress entries below for the latest verified point. If interrupted inspect the current source before making changes.


### Cloud work

lib/sync.dart and lib/cloud_panel.dart implement opt-in encrypted WebDAV using a separate recovery key, conditional writes, readback and explicit conflict choice. HTTPS account and app password are entered by the learner, never bundled. Secure storage and cryptography dependencies added. Learning profile sync excludes exam drafts, recordings, chats, detailed exam responses, device preferences and pending sets. Checkpoint and exam completion trigger deferred sync. No live account supplied. Integration, games, tests and build are in progress.

### Arcade work

assets/arcade.json contains the earlier site's article and café banks. lib/games.dart adds 14 activities, timed tasks, local duel, branching dialogue, shadowing, combo, ranks, badges, review intervals, daily quests and passport. MainActivity.kt handles shadow audio playback only from the cache. lib/main.dart is being integrated with these extensions. The APK version is now 1.1.0+2. Build and tests still needed. Last known good APK is still v1.

### Voice work

lib/examiner.dart validates audio and strict JSON, handles uncertainty and bounds exchanges at three turns with six feedback fields. Generic voice failures and live tests still need checking. Initial widget test caught a typed Dart map error when storing the first successful day's boolean next to its integer count. Fixed with Map<String,dynamic>. B1/B2 checks now require both rewrites. Retest needed.

### Verification checkpoint

Flutter tests passed after the day-map fix. test/widget_test.dart covers checkpoint persistence, refusal to skip, failure, repair, retest, every game opening at all four levels, boss and master wins, exam answer-key membership, clocks and phases. test/examiner_test.dart exercises 350 real speaking cards with 1,050 simulated responses plus failures and Rust boundaries. No microphone, Android OS or live Gemini result is implied. tool/cloud_test.dart passed two isolated clients talking to a loopback TLS WebDAV fixture with an exact certificate pin in test code only, including races, wrong-key, wrong-login, damaged-file and deleted-file behavior. No third-party server credentials supplied. Still need final APK, source archive and signature checks.
## Continuation plan for another model

The chronological entries above are a work log. Use the latest release checkpoint below for build status. The portable ZIP contains deutschquest_mobile and its sibling DeutschQuest with the original brief and the JavaScript course inputs. Extract together. The browser deployment, signing key, account secrets, Flutter SDK and host test library are deliberately excluded. Build and test instructions are in README.md and EVALUATOR.md. Keep this file current after every milestone. Do not upload learner data or include keys in logs or archives.

### Work still needed, in priority order

1. Verify actual Gemini audio. No key or consented speech samples were available. Use Settings to connect a session key, check the discovered Flash model accepts WAV and the requested response format, run three turns per part at A1/A2/B1/B2 and verify the transcript, audible reply, context and evidence for task, coherence, interaction, vocabulary, grammar and pronunciation. Repeat under noise, silence, denied permission, an expired timer, a changed card, network loss and quota limits. Verify recordings are removed after use. Inspect lib/main.dart for transport and lib/examiner.dart for parsing. Simulated provider tests do not measure German or accent accuracy.
2. Verify a real HTTPS WebDAV account on two devices using README.md. Test clean enrollment, recovery after restart, a simultaneous offline edit, both conflict choices, server revocation and restoration. No managed cloud service or user account was provisioned. Current sync runs in the foreground, and conflicts require choosing one copy. Avoid sending drafts, voice or chats. Device-only assessment locks can differ between devices.
3. Validate the evaluator with held-out, human-rated work using EVALUATOR.md. It scores closed answers and accepted rewrite variants. The gate cannot establish overall proficiency. Add more independent sentence variants, better routing for isolated listening/reading issues, writing and spontaneous speaking evidence and durable recall checks. Separate training from mock content. Commission human review of all forms, improve audio and check timing against current official materials before claiming exam parity.
4. Original brief sections 1–5. Expand the Berlin route to six illustrated narrative worlds with multi-stage weekly stories, secrets, equipment, seasonal challenges and optional leagues. Current duel is local pass-and-play. Add rest-day recovery, skill-specific XP, more varied adaptive daily missions, a same-objective boredom switch with resume, and a personalized 60-day placement and workload planner. Current café and article content is finite. Add more level-specific dialogues and close remaining curriculum gaps.
5. Sections 6–10. Add per-item analytics, independent writing review, richer coaching history, streaming interruption and role play, saved level-filtered media and rights-aware subtitles, quiet hours and adjustable reminder times. Test actual background alarms, TTS, mic, shadowing playback, embedded media and secure storage on a physical Android phone. Address material.dart deprecations and flutter_tts Gradle migration. Plan a private release signing identity before distribution. A different signing certificate cannot update the installed debug-signed build in place.

### How to resume

Read this file, README.md, EVALUATOR.md and ../DeutschQuest/DeutschQuest.md. Reproduce the tests before editing. Check lib/main.dart for routing, timers and preference writes, lib/games.dart for achievements, daily metrics and activities, lib/cloud_panel.dart for sync lifecycle, lib/sync.dart for transport and encryption, and the Android MainActivity.kt for alarms and local playback. The Rust pass function accepts at least one correct production item. The stricter two-rewrite B-level requirement is enforced by Dart in advance(). Retain both layers. Rebuild the APK and recheck the signature and version before replacing any deliverable.
## Latest release checkpoint · 1.1.0+2

- Deliverables in outputs are DeutschQuest-1.1.apk, DeutschQuest-Android-1.1.zip, DeutschQuest-Home.png and DeutschQuest-Arcade.png. Hand this ZIP and HANDOFF.md to the next model. The APK is a release-mode build using the same local debug certificate as v1. SHA-256 of APK is 9d43508bcc6c1cd796b06c5b76a950d14fa53c0fd79d0e76fbe8a7cab4316117.
- Android signing verification passed for both builds. Package dev.abhijitkad.deutschquest_mobile, version code 2. Verified ARM64 and x86_64 libquest.so and both JSON banks in APK. Temporary emulator installed v1, changed A1 to B1, upgraded in place with adb install -r and retained B1. Visually checked Today, animated Berlin route and Arcade. Used Undo in Grammar puzzle, submitted “Ich sehe das etwas anders.” and observed Richtig and ×1. This tested a level preference migration, not a complete history migration.
- All six Flutter tests passed including the additional eight 7/8 scenarios across four levels comparing a missed gap to a missed rewrite. The local TLS sync script passed again. Static analysis reported informational lints. No live Gemini or external WebDAV test, microphone quality evaluation or physical phone verification. See continuation plan.
