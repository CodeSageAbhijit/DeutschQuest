# DeutschQuest for Android

The training check has a narrow purpose. It chooses the next session. It cannot certify a German level.

## Design basis

- The [Council of Europe CEFR Companion Volume](https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-companion-volume) distinguishes reception, production and interaction. A learner who can recognise a form may struggle to produce it. The checkpoint therefore includes two unprompted sentence rewrites as well as comprehension.
- [Goethe adult practice material](https://www.goethe.de/en/spr/prf/ueb.html) informs the four modules, section timers, item counts, and oral preparation. For exact practice compare the [A1](https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_modellsatz.pdf), [A2](https://www.goethe.de/pro/relaunch/prf/materialien/A2/A2_Modellsatz_Erwachsene.pdf), [B1](https://bfu.goethe.de/b1_mod/lesen.php) and [B2](https://bfu.goethe.de/b2_mod_2MX6/lesen.php) materials. [Goethe B2 speaking criteria](https://bfu.goethe.de/b2_mod_2MX6/sprechen.php) inform the oral prompt. The examiner should elicit a response to a prior contribution and distinguish linguistic accuracy from communication and pronunciation.
- The [Australian Education Research Organisation guide](https://www.edresearch.edu.au/guides-resources/practice-guides/spacing-and-retrieval-practice-guide-full-publication) supports spaced retrieval and corrective feedback. The precise intervals, priority formula and cutoffs below are product decisions and have no external calibration.

## Decision rules

The learner selects A1, A2, B1 or B2 in Settings. Rust ranks topics within this level using a smoothed error rate, up to four recent consecutive misses and up to fourteen days since practice. Unseen topics start at a neutral prior. The highest priority appears on Today. Sparse evidence can change the order quickly.

After three completed rounds or 24 hours, the next assessment blocks ordinary training. It also runs on demand. The app preserves the pending task set across restarts. It samples four gaps and two transformations from the four highest-priority grammar chapters plus one reading and one listening question. A1 and A2 require 80 percent, B1 and B2 require 85 percent, and A1–A2 require at least one correct transformation while B1–B2 require both. With eight questions both percentages currently require seven answers. Reading and listening each have only one item per check, so a single miss is weak evidence.

A failed check routes to a missed grammar chapter ranked by need. If only comprehension was missed, the highest-priority chapter provides the base lesson. Missed comprehension questions are included in repair. A successful repair opens another checkpoint. Progress gates apply inside the app, not across resets of Android storage. The checker ignores capitalization and some punctuation. Valid alternatives outside the stored answers can be missed.

## Limits and next validation

The 130 forms contain 25 A1, 40 A2, 25 B1 and 40 B2 sets. Exact distinct block text is a technical check. Shared structures, repeated question patterns, simplified audio and overlapping vocabulary remain. Tests sample the exam bank, so later mock scores can include familiar content. Correct reading and listening counts are objective practice scores. Writing and speaking require review. Oral AI comments are advisory and do not determine the mandatory gate. The current checkpoint does not measure free writing, pronunciation or spontaneous interaction reliably.

Before using the results for readiness decisions, hold back genuinely unseen forms, ask two qualified German teachers to rate recordings independently, compare their ratings to the model's observations by criterion, examine disagreement by level and accent, and retest transfer after several days. Do not count inaudible speech or microphone failures as low proficiency. Benchmark with fresh official sample papers.

## Usage and data

Open Settings with the slider icon. Choose a level before starting an exam, enable reminders if wanted and supply a session Gemini key for AI features. Reminders are local Android alarms at approximately 08:00 and 19:00 based on local time when enabled. Re-enable after a timezone change. System restrictions may delay them. Install a German system voice for listening practice.

Stored on the device are progress, aggregate mistakes, last exam review, unfinished exam, checkpoint, and recent tutor context. Gemini receives learner context on tutor requests and recorded audio on speaking turns. Charges can apply. Use fictional personal details. Clear Android app data to remove local progress. Opt-in WebDAV sync covers learning progress. See README.md for setup and exclusions. External learning pages open in an embedded browser and third-party playback can be restricted.

## Building

The source archive includes the prepared JSON asset and Rust libraries. Flutter renders the interface with blur, gradient borders and animated transitions. Rust runs through Dart FFI. From deutschquest_mobile run `flutter pub get`, then `flutter build apk --release --target-platform android-arm64,android-x64`. The app uses the local Android debug certificate for sideload testing. Do not use it as a store signing identity.

To rebuild Rust on macOS install the aarch64-linux-android and x86_64-linux-android rustup targets and Android NDK 28.2.13676358. Run `bash rust/build.sh`. For local widget tests build the host library with `rustc rust/lib.rs --crate-type cdylib -o rust/libquest.dylib` and run `flutter test`. Use `node export.cjs` to regenerate the asset from the sibling course_inputs directory.
