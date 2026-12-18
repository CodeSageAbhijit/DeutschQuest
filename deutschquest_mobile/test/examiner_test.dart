import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:deutschquest_mobile/examiner.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:deutschquest_mobile/main.dart' as app;

void main() {
  final course = jsonDecode(File('assets/course.json').readAsStringSync());
  final wave = Uint8List(6400)
    ..setAll(0, ascii.encode('RIFF'))
    ..setAll(8, ascii.encode('WAVE'))
    ..[200] = 44;
  const sample = {
    'clear': true,
    'transcript': 'Ich bin dafür.',
    'reply': 'Welche Gründe haben Sie dafür?',
  };
  final end = {
    ...sample,
    'reply': 'Vielen Dank.',
    'feedback': {for (var k in Examiner.criteria) k: 'Evidence for $k'},
  };
  test(
    'Every speaking card uses its correct role, constraints and history',
    () async {
      int count = 0;
      for (var p in course['exams']) {
        List cards = p['sections'][3];
        expect(cards.length, Examiner.roles[p['L']]!.length);
        for (int i = 0; i < cards.length; i++) {
          final prior = [];
          for (int j = 0; j < 3; j++) {
            final result = await Examiner.turn(
              p['L'],
              i,
              cards[i],
              prior,
              wave,
              (prompt, bytes) async {
                expect(bytes, same(wave));
                expect(prompt, contains(cards[i]['text']));
                expect(prompt, contains(Examiner.roles[p['L']]![i]));
                if (j > 0) expect(prompt, contains('Ich bin dafür.'));
                expect(prompt, contains('turn ${j + 1} of 3'));
                return jsonEncode(j == 2 ? end : sample);
              },
            );
            expect(result.containsKey('feedback'), j == 2);
            expect(Examiner.display(result), contains('Sie · Ich bin dafür.'));
            prior.add(result);
            count++;
          }
          await expectLater(
            Examiner.turn(
              p['L'],
              i,
              cards[i],
              prior,
              wave,
              (_, _) async => 'bad',
            ),
            throwsA(isA<VoiceFailure>()),
          );
        }
      }
      expect(count, 1050);
    },
  );
  test(
    'malformed, uncertain, empty, incomplete and long output never counted',
    () {
      for (var value in [
        '',
        'not JSON',
        '{}',
        '{"clear":false}',
        jsonEncode({...sample, 'reply': ''}),
        jsonEncode({...sample, 'reply': 'X' * 650}),
        jsonEncode({...sample, 'feedback': {}}),
      ]) {
        expect(() => Examiner.parse(value, 3), throwsA(isA<VoiceFailure>()));
      }
      expect(Examiner.parse(jsonEncode(end), 1).containsKey('feedback'), false);
      expect(Examiner.display('legacy | response'), 'legacy | response');
    },
  );
  test('short, wrong container and silent files stay local', () async {
    for (var data in [
      Uint8List(4),
      Uint8List(5000),
      Uint8List.fromList(wave)..[200] = 0,
    ]) {
      await expectLater(
        Examiner.turn(
          'B2',
          1,
          {},
          [],
          data,
          (_, _) async => fail('should not send invalid audio'),
        ),
        throwsA(isA<VoiceFailure>()),
      );
    }
  });
  test(
    'provider timeout and transport failure propagate without mutating history',
    () async {
      var prior = [];
      await expectLater(
        Examiner.turn(
          'A2',
          0,
          {},
          prior,
          wave,
          (_, _) => Completer<String>().future,
          timeout: const Duration(milliseconds: 3),
        ),
        throwsA(isA<VoiceFailure>()),
      );
      await expectLater(
        Examiner.turn(
          'A2',
          0,
          {},
          prior,
          wave,
          (_, _) async => throw const SocketException('offline'),
        ),
        throwsA(isA<SocketException>()),
      );
      expect(prior, isEmpty);
    },
  );
  test('Rust thresholds, coverage and overdue priority', () {
    for (int l = 0; l < 4; l++) {
      for (int total = 1; total <= 30; total++) {
        for (int h = 0; h <= total; h++) {
          expect(app.pass(h, total, 0, l), 0);
          expect(
            app.pass(h, total, 1, l),
            h * 100 >= total * (l < 2 ? 80 : 85) ? 1 : 0,
          );
        }
      }
    }
    expect(app.gate(2, 0, 23, 0), 0);
    expect(app.gate(2, 0, 24, 0), 1);
    expect(app.gate(8, 5, 0, 0), 1);
    expect(app.gate(0, 0, 0, 1), 1);
    expect(app.priority(0, 4, 2, 0), greaterThan(app.priority(4, 4, 0, 0)));
    expect(app.priority(3, 3, 0, 13), greaterThan(app.priority(3, 3, 0, 0)));
  });
}
