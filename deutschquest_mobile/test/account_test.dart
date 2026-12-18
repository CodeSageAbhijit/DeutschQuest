import 'dart:io';
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:deutschquest_mobile/main.dart' as app;

void main() {
  testWidgets(
    'registration, logout, wrong password, scoped login and guest retention',
    (t) async {
      FlutterSecureStorage.setMockInitialValues({});
      SharedPreferences.setMockInitialValues({
        'profile': jsonEncode({'level': 'B1'}),
      });
      app.prefs = await SharedPreferences.getInstance();
      app.learner = '';
      app.arcade = jsonDecode(File('assets/arcade.json').readAsStringSync());
      app.course = jsonDecode(File('assets/course.json').readAsStringSync());
      for (final name in ['flutter_tts', 'com.llfbandit.record/messages']) {
        t.binding.defaultBinaryMessenger.setMockMethodCallHandler(
          MethodChannel(name),
          (m) async => null,
        );
      }
      t.binding.defaultBinaryMessenger.setMockMethodCallHandler(
        const MethodChannel('quest/identity'),
        (m) async {
          expect(m.method, 'derive');
          expect(base64Decode(m.arguments[1]).length, 16);
          return base64Encode(utf8.encode(m.arguments[0]));
        },
      );
      Future<void> tap(String label) async {
        await t.tap(find.text(label));
        await t.pumpAndSettle();
      }

      Future<void> fill(String pw) async {
        await t.enterText(find.byType(TextField).first, 'tester');
        await t.enterText(find.byType(TextField).at(1), pw);
      }

      await t.pumpWidget(const MaterialApp(home: app.Accounts()));
      await tap('Sign up on this phone');
      final pw = 'sample-${DateTime.now().microsecondsSinceEpoch}';
      await fill(pw);
      await t.enterText(find.byType(TextField).last, pw);
      await tap('Create account');
      expect(app.learner, 'tester');
      expect(app.db['level'], null);
      app.db['level'] = 'A2';
      app.save();
      dynamic q = t.state(find.byType(app.Quest));
      q.go('Settings');
      await t.pumpAndSettle();
      await tap('Log out · tester');
      await fill('incorrect-test');
      await tap('Log in');
      expect(find.text('Incorrect name or password.'), findsOneWidget);
      await fill(pw);
      await tap('Log in');
      expect(app.db['level'], 'A2');
      expect(jsonDecode(app.prefs.getString('profile')!)['level'], 'B1');
    },
  );
}
