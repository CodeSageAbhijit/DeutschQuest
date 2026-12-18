import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';

import 'dart:convert';

import 'package:shared_preferences/shared_preferences.dart';
import 'package:deutschquest_mobile/main.dart' as app;

void main() {
  testWidgets(
    'checkpoint survives restart, blocks bypass and requires repair',
    (tester) async {
      for (String name in ['flutter_tts', 'com.llfbandit.record/messages']) {
        tester.binding.defaultBinaryMessenger.setMockMethodCallHandler(
          MethodChannel(name),
          (m) async => null,
        );
      }
      SharedPreferences.setMockInitialValues({});
      app.prefs = await SharedPreferences.getInstance();
      app.db = {};
      app.arcade = jsonDecode(File('assets/arcade.json').readAsStringSync());
      app.course = jsonDecode(File('assets/course.json').readAsStringSync());
      Future<void> launch() async {
        await tester.pumpWidget(MaterialApp(home: app.Quest(key: UniqueKey())));
        await tester.pumpAndSettle();
      }

      await launch();
      expect(find.text('Training desk'), findsOneWidget);
      dynamic state = tester.state(find.byType(app.Quest));
      state.begin(true);
      await tester.pumpAndSettle();
      expect(state.qs.length, 8);
      var saved = jsonEncode(state.qs);
      app.db = jsonDecode(app.prefs.getString('profile')!);
      await launch();
      state = tester.state(find.byType(app.Quest));
      expect(state.page, 'Checkpoint');
      state.go('Exams');
      expect(state.page, 'Checkpoint');
      state.begin(true);
      await tester.pumpAndSettle();
      expect(jsonEncode(state.qs), saved);
      for (int i = 0; i < 8; i++) {
        state.field.text = 'bad';
        final b = tester.widget<FilledButton>(
          find.widgetWithText(FilledButton, 'Submit'),
        );
        b.onPressed!();
        await tester.pumpAndSettle();
      }
      expect(app.db['repair'], isNotNull);
      expect(state.locked, true);
      state.chapter = app.db['repair'];
      state.begin(false);
      await tester.pumpAndSettle();
      for (int i = 0; i < state.qs.length; i++) {
        state.field.text = state.qs[i]['answer'];
        tester
            .widget<FilledButton>(
              find.widgetWithText(FilledButton, 'Check answer'),
            )
            .onPressed!();
        await tester.pumpAndSettle();
        tester
            .widget<FilledButton>(find.widgetWithText(FilledButton, 'Continue'))
            .onPressed!();
        await tester.pumpAndSettle();
      }
      expect(app.db['repair'], null);
      expect(state.locked, true);
      state.begin(true);
      await tester.pumpAndSettle();
      for (int i = 0; i < 8; i++) {
        state.field.text = state.qs[i]['answer'];
        tester
            .widget<FilledButton>(find.widgetWithText(FilledButton, 'Submit'))
            .onPressed!();
        await tester.pumpAndSettle();
      }
      expect(state.locked, false);
      state.go('Exams');
      await tester.pumpAndSettle();
      expect(find.text('Exam centre'), findsOneWidget);
      final profile = jsonEncode(app.db);
      Future<void> hit(String label) async {
        tester
            .widget<FilledButton>(find.widgetWithText(FilledButton, label))
            .onPressed!();
        await tester.pumpAndSettle();
      }

      state.go('League');
      await tester.pumpAndSettle();
      await hit('Join this season');
      state.go('Plan');
      await tester.pumpAndSettle();
      await hit('Start today');
      expect(find.text('Day 1 · A1'), findsOneWidget);
      for (int d = 1; d <= 60; d++) {
        state.preview = d;
        state.refresh();
        await tester.pumpAndSettle();
        expect(find.text('Day $d · ${d <= 28 ? "A1" : "A2"}'), findsOneWidget);
      }
      state.go('Worlds');
      await tester.pumpAndSettle();
      for (int n = 0; n < 24; n++) {
        app.db['last'] = state.count;
        state.scene = n;
        state.phase = 0;
        state.go('Scene');
        await tester.pumpAndSettle();
        final s = app.scenes[n];
        await hit(s[3]);
        expect(state.phase, 0);
        await hit(s[2]);
        state.field.text = n % 4 == 3 ? app.finales[n ~/ 4][1] : s[5];
        await hit('Submit');
        expect(app.db['story'], n + 1);
        if (n % 4 == 3) await hit(app.finales[n ~/ 4][3]);
      }
      expect(app.db['seasons'].values.first['points'], 14);
      expect(app.db['xp'], (jsonDecode(profile)['xp'] ?? 0) + 1170);
      app.db = jsonDecode(profile);

      for (String l in app.levels) {
        // Same 7/8 total, different evidence of independent production.
        for (final miss in [0, 4]) {
          app.db = jsonDecode(profile);
          app.db['level'] = l;
          state.begin(true);
          await tester.pumpAndSettle();
          expect(state.qs.where((q) => q['alternatives'] != null).length, 2);
          for (int i = 0; i < 8; i++) {
            state.field.text = i == miss ? 'bad' : state.qs[i]['answer'];
            tester
                .widget<FilledButton>(
                  find.widgetWithText(FilledButton, 'Submit'),
                )
                .onPressed!();
            await tester.pumpAndSettle();
          }
          expect(state.hits, 7);
          expect(
            state.locked,
            miss == 4 && l.startsWith('B'),
            reason: '$l miss $miss',
          );
        }
        for (String name in app.games.keys) {
          app.db = jsonDecode(profile);
          app.db['level'] = l;
          app.db['medals'] = {'boss$l': true};
          app.db['revisions'] = {
            '0-0': {
              ...app.course['grammar'][0]['questions'][0],
              'L': l,
              'due': 0,
              'stage': 0,
            },
          };
          state.go('Arcade');
          await tester.pumpAndSettle();
          tester.widget<ListTile>(find.widgetWithText(ListTile, name)).onTap!();
          await tester.pump(const Duration(seconds: 1));
          await tester.pump(const Duration(seconds: 1));
          expect(state.page, 'Game', reason: name);
          expect(state.qs.isNotEmpty, true);
          expect(tester.takeException(), isNull);
          if (name == 'Boss battle' || name == 'Master trial') {
            for (int i = 0; i < 8; i++) {
              state.field.text = state.qs[i]['answer'];
              tester
                  .widget<FilledButton>(
                    find.widgetWithText(FilledButton, 'Submit'),
                  )
                  .onPressed!();
              await tester.pump(const Duration(milliseconds: 350));
              await tester.pump(const Duration(milliseconds: 360));
            }
            expect(state.page, 'Result');
            expect(state.points, name == 'Boss battle' ? 150 : 300);
          }
        }
      }
      app.db = jsonDecode(profile);
      state.go('Today');
      await tester.pumpAndSettle();
      for (String level in app.levels) {
        app.db['level'] = level;
        for (var form in state.papers) {
          for (var section in form['sections']) {
            for (var block in section) {
              expect(block['text'], isNot(contains('undefined')));
              for (var q in block['qs']) {
                expect(q['options'], contains(q['answer']));
              }
            }
          }
        }
        state.paper = state.papers.last;
        state.order = [0, 1, 2, 3];
        state.section = 0;
        state.answers = {};
        state.plays = {};
        state.go('Exam');
        state.startSection();
        await tester.pumpAndSettle();
        var time = state.deadline;
        state.restore();
        state.timer.cancel();
        expect(state.deadline, time);
        for (int j = 0; j < 5 && state.paper != null; j++) {
          state.nextSection(false);
          await tester.pumpAndSettle();
        }
        expect(state.page, 'Result');
      }
    },
  );
}
