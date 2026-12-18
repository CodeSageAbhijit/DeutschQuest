part of 'main.dart';

const stations = [
  'Hauptbahnhof',
  'Friedrichstraße',
  'Hackescher Markt',
  'Alexanderplatz',
  'Jannowitzbrücke',
  'Ostbahnhof',
  'Warschauer Straße',
  'Ostkreuz',
];
const titles = ['Reisender', 'Entdecker', 'Kenner', 'Stratege', 'Virtuose'];
const games = {
  'Word survivor': 'Recover the missing word before time runs out.',
  'Artikel attack': 'Find the definite article for each noun.',
  'Grammar puzzle': 'Tap words in order. Tap the last word to undo.',
  'Case detective': 'Write the missing form. Case and agreement matter.',
  'Listening escape': 'Choose the exact sentence you hear.',
  'Memory': 'Reveal six German and English pairs.',
  'Shadowing': 'Listen, record and compare your voice.',
  'Café am Markt': 'Choose a reply. Your choices change the conversation.',
  'Exam sprint': 'Ten comprehension questions in three minutes.',
  'Local duel': 'Pass the phone after each answer. Five turns each.',
  'Sentence forge': 'Rewrite eight complete sentences without a word bank.',
  'Boss battle': 'One task per station. Seven correct unlock the master trial.',
  'Master trial': 'Seven full rewrites earn a gold seal.',
  'Mistake repair': 'Retry missed forms and spaced reviews.',
};
const gameIcons = [
  Icons.bolt,
  Icons.abc,
  Icons.extension_outlined,
  Icons.search,
  Icons.headphones,
  Icons.grid_view_rounded,
  Icons.mic_none,
  Icons.local_cafe_outlined,
  Icons.timer_outlined,
  Icons.people_outline,
  Icons.draw_outlined,
  Icons.shield_outlined,
  Icons.workspace_premium_outlined,
  Icons.replay,
];
String dayAt([int offset = 0]) {
  final date = DateTime.now();
  return DateTime(
    date.year,
    date.month,
    date.day + offset,
  ).toIso8601String().substring(0, 10);
}

extension Play on _Quest {
  bool get moving =>
      db['motion'] != false && !MediaQuery.disableAnimationsOf(context);
  Map get events => db['events'] ??= {};
  Map get medals => db['medals'] ??= {};
  Map get revisions => db['revisions'] ??= {};
  List get recall =>
      revisions.values.where((q) => q['L'] == L && q['due'] <= now()).toList();
  List get phrases => [
    for (var l in course['lessons'])
      if (l['level'] == L) ...l['phrases'],
  ];
  int get streak {
    int start = events[dayAt()]?['ok'] == true ? 0 : 1, i = 0;
    while (events[dayAt(-start - i)]?['ok'] == true) i++;
    return i;
  }

  int get tier => math.sqrt(xp / 100).floor() + 1;
  void markRecall(Map q, bool success) {
    if (q['id'] == null || q['chapter'] == null) return;
    var old = revisions[q['id']];
    if (old != null && success && old['due'] > now()) return;
    int s = success ? math.min<int>(5, (old?['stage'] ?? 0) + 1) : 0;
    revisions[q['id']] = {
      ...q,
      'L': L,
      'stage': s,
      'due': now() + [0, 1, 3, 7, 14, 30][s] * 86400000,
    };
  }

  void recordDay(String type, bool ok, int n) {
    earnSeason(type, ok, n);
    planRecord(type, ok);
    var d = events[dayAt()] ??= <String, dynamic>{'correct': 0};
    d['correct'] += n;
    if (ok) {
      d['ok'] = true;
      d[type] = true;
    }
    if (ok && db['sound'] != false) {
      SystemSound.play(SystemSoundType.click);
      HapticFeedback.lightImpact();
    }
  }

  Widget meter(double value, Color color) => TweenAnimationBuilder<double>(
    duration: Duration(milliseconds: moving ? 750 : 0),
    tween: Tween(begin: 0, end: value.clamp(0, 1).toDouble()),
    curve: Curves.easeOutCubic,
    builder: (c, t, w) => LinearProgressIndicator(
      value: t,
      minHeight: 7,
      color: color,
      borderRadius: BorderRadius.circular(6),
      backgroundColor: Colors.white12,
    ),
  );
  Widget rewardView() => TweenAnimationBuilder<double>(
    duration: Duration(milliseconds: moving ? 800 : 0),
    curve: Curves.easeOutBack,
    tween: Tween(begin: 0, end: 1),
    builder: (c, v, w) => Transform.scale(
      scale: .75 + .25 * v,
      child: Center(
        child: Column(
          children: [
            Transform.rotate(
              angle: (v - 1) * 1.5,
              child: Icon(Icons.workspace_premium, size: 74, color: gold),
            ),
            text(
              '+${(points * v.clamp(0, 1)).round()} XP',
              25,
              mint,
              FontWeight.bold,
            ),
          ],
        ),
      ),
    ),
  );
  List<Widget> dashboard() {
    final d = events[dayAt()] ?? {}, r = tier;
    return [
      glass([
        Row(
          children: [
            Expanded(
              child: tag('Rank $r · ${titles[math.min(4, (r - 1) ~/ 3)]}'),
            ),
            const Icon(Icons.local_fire_department, color: gold),
            text('$streak days', 15, gold),
          ],
        ),
        meter((xp - (r - 1) * (r - 1) * 100) / ((2 * r - 1) * 100), mint),
        text(
          '${100 * r * r - xp} XP to rank ${r + 1} · best combo ${db["combo"] ?? 0}',
          14,
          sub,
        ),
        TweenAnimationBuilder<double>(
          tween: Tween(begin: 0, end: 1),
          duration: Duration(milliseconds: moving ? 1300 : 0),
          curve: Curves.easeInOutCubic,
          builder: (_, fraction, child) => CustomPaint(
            size: const Size(double.infinity, 54),
            painter: BerlinRoute(fraction, [
              for (final chapter in chapters)
                db['cleared']?['${chapter["id"]}'] == true,
            ]),
          ),
        ),
        button('Journey & passport', () => go('Passport')),
      ]),
      title('Daily quests'),
      for (var q in [
        [
          'Recall five answers',
          (d['correct'] ?? 0) >= 5,
          recall.isEmpty ? 'Word survivor' : 'Mistake repair',
        ],
        [
          'Clear a listening challenge',
          d['Listening escape'] == true,
          'Listening escape',
        ],
        [
          rank < 2 ? 'Order at the café' : 'Defend a position at the café',
          d['Café am Markt'] == true,
          'Café am Markt',
        ],
      ])
        row(
          q[1] == true ? Icons.check_circle : Icons.radio_button_unchecked,
          q[0] as String,
          q[1] == true ? 'Complete' : q[2] as String,
          () => launchGame(q[2] as String),
        ),
      if (recall.isNotEmpty)
        button(
          'Review ${recall.length} due items',
          () => launchGame('Mistake repair'),
          true,
        ),
      button(
        'Switch it up',
        () => launchGame((games.keys.take(9).toList()..shuffle()).first),
      ),
    ];
  }

  List<Widget> passportView() {
    var kept = revisions.values.where((v) => v['stage'] >= 2).length;
    return [
      tag('$L · Berlin S-Bahn'),
      title('Journey & passport'),
      glass([
        text(
          'Clear a written round at each stop. Challenge the boss early if you already know the material.',
        ),
        for (int i = 0; i < 8; i++)
          row(
            db['cleared']?['${chapters[i]["id"]}'] == true
                ? Icons.verified
                : Icons.train_outlined,
            stations[i],
            chapters[i]['title'],
            () {
              chapter = chapters[i]['id'];
              go('Lesson');
            },
          ),
      ]),
      button('Boss battle · 150 XP', () => launchGame('Boss battle'), true),
      if (medals['boss$L'] == true)
        button('Master trial · 300 XP', () => launchGame('Master trial')),
      title('Passport stamps'),
      glass([
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceAround,
          children: [
            for (String l in levels)
              Column(
                children: [
                  Icon(
                    medals['boss$l'] == true
                        ? Icons.verified
                        : Icons.lock_outline,
                    color: medals['elite$l'] == true
                        ? gold
                        : medals['boss$l'] == true
                        ? mint
                        : sub,
                    size: 36,
                  ),
                  text(l),
                ],
              ),
          ],
        ),
        text('Gold seals require the master trial.', 14, sub),
      ]),
      title('Achievements'),
      for (var pair in {
        'First victory': events.values.any((e) => e['ok'] == true),
        'Seven days': streak >= 7,
        'Eight in a row': (db['combo'] ?? 0) >= 8,
        '20 delayed recalls': kept >= 20,
        'Rail pass': chapters.every(
          (g) => db['cleared']?['${g["id"]}'] == true,
        ),
        'Four stamps': levels.every((l) => medals['boss$l'] == true),
      }.entries)
        row(
          pair.value ? Icons.emoji_events : Icons.lock_outline,
          pair.key,
          pair.value ? 'Unlocked' : 'In progress',
          () => go('Arcade'),
        ),
      title('Word bank · $L'),
      for (String n in arcade['nouns'][rank].split('|'))
        text('${n.split(" ").take(2).join(" ")}  ·  ${n.split(" ").last}'),
    ];
  }

  List<Widget> arcadeView() => [
    tag('$L  /  training lab'),
    title('Arcade'),
    if (deferred != null)
      button('Resume ${deferred!["game"]}', resumeGame, true),
    row(
      Icons.map_outlined,
      'Journey & passport',
      'Stations, stamps and records',
      () => go('Passport'),
    ),
    for (var e in games.entries)
      row(
        gameIcons[games.keys.toList().indexOf(e.key)],
        e.key,
        e.key == 'Master trial' && medals['boss$L'] != true
            ? 'Locked · clear Boss battle'
            : e.value,
        () => launchGame(e.key),
      ),
  ];
  Map sentence(Map p) => {'text': p['en'], 'answer': p['de']};
  Map talk(int i) {
    var t = arcade['cafe'][rank][i];
    return {
      'text': '${t[0]}\n\n${t[1]}',
      'answer': t[2],
      'options': [t[2], t[3]]..shuffle(),
    };
  }

  void launchGame(String name) {
    if (locked) {
      go('Checkpoint');
      return;
    }
    if (name == 'Master trial' && medals['boss$L'] != true) {
      msg('Clear the boss to unlock the trial.');
      return;
    }
    if (name == 'Mistake repair' && recall.isEmpty) {
      msg('No forms due. A correct answer returns after one day.');
      return;
    }
    var p = phrases..shuffle();
    List items = [for (var g in chapters) ...g['questions']]..shuffle();
    var rewrites =
        (course['transfers'] as List)
            .where((q) => chapters.any((g) => g['id'] == q['chapter']))
            .toList()
          ..shuffle();
    int secs = 0;
    switch (name) {
      case 'Word survivor':
        secs = 90 - rank * 8;
        items = [for (var a in p.take(10)) cloze(a)];
        break;
      case 'Artikel attack':
        secs = 90 - rank * 10;
        items = [
          for (String x in arcade['nouns'][rank].split('|'))
            {
              'text': x.split(' ')[1],
              'answer': x.split(' ')[0],
              'options': ['der', 'die', 'das'],
              'hint': 'Plural · ${x.split(" ").last}',
            },
        ]..shuffle();
        break;
      case 'Grammar puzzle':
        items = [
          for (var a in p.take(5))
            {...sentence(a), 'tokens': a['de'].split(' ')..shuffle()},
        ];
        break;
      case 'Case detective':
        var ids = [
          [3, 4],
          [8, 9, 12],
          [16, 21, 23],
          [25, 28, 29],
        ][rank];
        items = items
            .where((q) => ids.contains(q['chapter']))
            .take(10)
            .toList();
        secs = 180;
        break;
      case 'Listening escape':
        items = [
          for (int i = 0; i < 6; i++)
            {
              'text': 'Which line did you hear?',
              'audio': true,
              'answer': p[i]['de'],
              'options': [p[i]['de'], p[i + 1]['de'], p[i + 2]['de']]
                ..shuffle(),
            },
        ];
        secs = 120;
        break;
      case 'Memory':
        items = p.take(6).map((a) => sentence(a)).toList();
        cards = [
          for (int i = 0; i < 6; i++) ...[
            {'id': i, 'v': p[i]['de']},
            {'id': i, 'v': p[i]['en']},
          ],
        ]..shuffle();
        first = -1;
        pairs = [];
        break;
      case 'Shadowing':
        items = p.take(3).map((a) => sentence(a)).toList();
        break;
      case 'Café am Markt':
        items = [talk(0), talk(1), talk(3)];
        break;
      case 'Exam sprint':
        secs = 180;
        items = [for (var a in (papers..shuffle()).take(10)) sprint(a)];
        break;
      case 'Local duel':
        items = items.take(10).toList();
        duel = [0, 0];
        break;
      case 'Sentence forge':
      case 'Master trial':
        items = [
          for (var g in chapters)
            rewrites.firstWhere((q) => q['chapter'] == g['id']),
        ];
        if (name == 'Master trial') secs = rank < 2 ? 300 : 420;
        break;
      case 'Boss battle':
        items = [
          for (var g in chapters)
            items.firstWhere((q) => q['chapter'] == g['id']),
        ];
        secs = rank < 2 ? 180 : 240;
        break;
      case 'Mistake repair':
        items = recall.take(10).toList();
        break;
    }
    game = name;
    qs = items;
    index = hits = combo = bestRun = points = 0;
    selected = [];
    checked = false;
    wrong = [];
    strict = false;
    gameEnd = secs == 0 ? 0 : now() + secs * 1000;
    go('Game');
    startTimer();
  }

  Map sprint(Map p) {
    List blocks = List.from(p['sections'][0])..shuffle();
    var b = blocks.first;
    List questions = List.from(b['qs'])..shuffle();
    var q = questions.first;
    return {...q, 'text': '${b["text"]}\n\n${q["ask"]}'};
  }

  Map cloze(Map p) {
    var words = p['de'].split(' ');
    var w = (List.from(words)..shuffle()).first;
    return {
      'text': '${p["en"]}\n\n${p["de"].replaceFirst(w, "_____")}',
      'answer': w,
    };
  }

  void startTimer() {
    gameTimer?.cancel();
    if (gameEnd > 0)
      gameTimer = Timer.periodic(const Duration(milliseconds: 500), (_) {
        if (page != 'Game') {
          gameTimer?.cancel();
          return;
        }
        if (now() >= gameEnd) {
          finishGame();
        } else {
          refresh();
        }
      });
  }

  void switchActivity() {
    if (gameEnd == 0 &&
        game != 'Memory' &&
        game != 'Local duel' &&
        !checked &&
        deferred == null) {
      deferred = {
        'game': game,
        'qs': qs,
        'index': index,
        'hits': hits,
        'wrong': wrong,
        'combo': combo,
        'best': bestRun,
        'level': L,
      };
    }
    go('Arcade');
  }

  void resumeGame() {
    var s = deferred!;
    deferred = null;
    if (s['level'] != L) {
      msg('Return to the original level before switching.');
      return;
    }
    game = s['game'];
    qs = s['qs'];
    index = s['index'];
    hits = s['hits'];
    wrong = s['wrong'];
    combo = s['combo'];
    bestRun = s['best'];
    checked = false;
    gameEnd = 0;
    selected = [];
    go('Game');
  }

  void match(int i) {
    if (pairs.contains(i) || checked || first == i) return;
    if (first < 0) {
      first = i;
      refresh();
      return;
    }
    var a = first;
    first = -1;
    if (cards[i]['id'] == cards[a]['id']) {
      pairs.addAll([a, i]);
      hits++;
      combo++;
      bestRun = math.max(combo, bestRun);
      if (hits == 6) {
        finishGame();
        return;
      }
    } else {
      combo = 0;
      msg('Different meanings. Try another pair.');
    }
    refresh();
  }

  List<Widget> gameView() {
    Map q = qs[index];
    bool duelMode = game == 'Local duel',
        blind = ['Boss battle', 'Master trial'].contains(game);
    return [
      Row(
        children: [
          Expanded(child: tag('$L / $game')),
          if (gameEnd > 0)
            text(
              '${math.max(0, ((gameEnd - now()) / 1000).ceil())} s',
              16,
              gold,
            ),
        ],
      ),
      meter((game == 'Memory' ? hits : index) / qs.length, mint),
      text(
        duelMode
            ? 'Player ${index % 2 + 1} · ${duel[0]} : ${duel[1]}'
            : game == 'Memory'
            ? '$hits / 6 pairs'
            : blind
            ? '${index + 1} / ${qs.length} · no hints'
            : '${index + 1} / ${qs.length}    ×$combo combo',
        17,
        gold,
      ),
      if (game == 'Memory') ...[
        text('Match the German and English phrases.'),
        for (int i = 0; i < cards.length; i += 2)
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              for (int j in [i, i + 1])
                Expanded(
                  child: Padding(
                    padding: const EdgeInsets.all(3),
                    child: button(
                      pairs.contains(j) ? '✓' : cards[j]['v'],
                      () => match(j),
                      first == j,
                    ),
                  ),
                ),
            ],
          ),
      ] else
        glass([
          if (game == 'Shadowing') ...[
            title(q['answer']),
            text(q['text'], 15, sub),
            button('Listen', () => tts.speak(q['answer'])),
            button(recording ? 'Stop recording' : 'Record myself', shadow),
            if (!recording && recordPath.isNotEmpty)
              button('Play my recording', playShadow),
            if (!recording) ...[
              button('I matched it', () => gradeGame(q['answer']), true),
              button('Practise again later', () => gradeGame('')),
            ],
          ] else ...[
            text(q['text'], game == 'Exam sprint' ? 16 : 20),
            if (q['audio'] == true)
              button('Listen', () => tts.speak(q['answer'])),
            if (checked) ...[
              text(hint, 17, mint),
              button('Continue', nextGame, true),
            ] else if (q['options'] != null)
              for (var v in q['options']) button(v, () => gradeGame(v))
            else if (q['tokens'] != null) ...[
              text(selected.map((i) => q['tokens'][i]).join(' '), 18, mint),
              Wrap(
                spacing: 6,
                children: [
                  for (int i = 0; i < q['tokens'].length; i++)
                    if (!selected.contains(i))
                      ActionChip(
                        label: Text(q['tokens'][i]),
                        onPressed: () {
                          selected.add(i);
                          refresh();
                        },
                      ),
                ],
              ),
              button('Undo', () {
                if (selected.isNotEmpty) selected.removeLast();
                refresh();
              }),
              button(
                'Check',
                () => gradeGame(selected.map((i) => q['tokens'][i]).join(' ')),
                true,
              ),
            ] else ...[
              input('German answer', lines: 2),
              button(blind ? 'Submit' : 'Check', () {
                if (field.text.trim().isNotEmpty) gradeGame(field.text);
              }, true),
            ],
          ],
        ]),
      if (!recording && !blind && !duelMode)
        button('Switch it up', switchActivity),
    ];
  }

  void gradeGame(String value) {
    if (page != 'Game' || checked) return;
    if (gameEnd > 0 && now() >= gameEnd) {
      finishGame();
      return;
    }
    var q = qs[index];
    bool ok = [
      q['answer'],
      ...?q['alternatives'],
    ].any((a) => norm(a) == norm(value));
    if (game == 'Café am Markt' && index == 0) qs[1] = talk(ok ? 1 : 2);
    if (ok) {
      hits++;
      combo++;
      bestRun = math.max(combo, bestRun);
      if (game == 'Local duel') duel[index % 2]++;
    } else {
      wrong.add(q);
      combo = 0;
    }
    if (game != 'Local duel' && q['chapter'] != null) {
      updateMetric(q, ok);
    }
    if (['Boss battle', 'Master trial', 'Local duel'].contains(game)) {
      nextGame();
      return;
    }
    hint = ok
        ? 'Richtig!   ×$combo'
        : 'Target · ${q["answer"]}\n${q["hint"] ?? (q["chapter"] == null ? "" : course["grammar"][q["chapter"]]["rule"])}';
    checked = true;
    refresh();
  }

  void nextGame() {
    field.clear();
    selected = [];
    checked = false;
    tts.stop();
    recordPath = '';
    if (++index >= qs.length) {
      finishGame();
      return;
    }
    refresh();
  }

  void updateMetric(Map q, bool ok) {
    var v = metric(q['chapter']);
    v['total']++;
    if (ok) v['hits']++;
    v['miss'] = ok ? 0 : v['miss'] + 1;
    v['time'] = now();
    markRecall(q, ok);
  }

  void finishGame() {
    gameTimer?.cancel();
    tts.stop();
    var boss = game == 'Boss battle',
        elite = game == 'Master trial',
        local = game == 'Local duel';
    if (gameEnd > 0 && index < qs.length)
      wrong.addAll(qs.skip(index + (checked ? 1 : 0)));
    win = !local && hits >= (boss || elite ? 7 : (qs.length * .8).ceil());
    int award = boss
        ? 150
        : elite
        ? 300
        : game == 'Café am Markt'
        ? 50
        : game == 'Listening escape'
        ? 75
        : 25;
    String token = 'game-$L-$game-${boss || elite ? "once" : dayAt()}';
    if (win && db[token] != true) {
      points = award;
      db['xp'] = xp + award;
      db[token] = true;
    } else {
      points = 0;
    }
    if (win && boss) medals['boss$L'] = true;
    if (win && elite) medals['elite$L'] = true;
    if (!local) {
      db['combo'] = math.max<int>(db['combo'] ?? 0, bestRun);
      recordDay(game, win, hits);
      db['count'] = count + 1;
      history.insert(0, '$L · $game · $hits/${qs.length}');
      save();
    }
    lastTopic = local
        ? duel[0] == duel[1]
              ? 'Draw'
              : 'Player ${duel[0] > duel[1] ? 1 : 2} wins'
        : win
        ? boss
              ? 'Passport stamped'
              : elite
              ? 'Gold seal earned'
              : 'Challenge cleared'
        : 'Try another round';
    reply = local
        ? '${duel[0]} : ${duel[1]}'
        : '$game · $hits / ${qs.length} · best combo $bestRun${game == "Shadowing" ? " · self-rated" : ""}';
    page = 'Result';
    game = '';
    scheduleCloud();
    refresh();
  }

  Future<void> shadow() async {
    try {
      if (recording) {
        await mic.stop();
        recording = false;
      } else {
        if (!await mic.hasPermission() || page != 'Game') return;
        await tts.stop();
        recordPath = '${(await getTemporaryDirectory()).path}/shadow.wav';
        await mic.start(
          const RecordConfig(
            encoder: AudioEncoder.wav,
            sampleRate: 16000,
            numChannels: 1,
          ),
          path: recordPath,
        );
        recording = true;
      }
    } catch (_) {
      recording = false;
      msg('Microphone unavailable');
    }
    refresh();
  }

  Future<void> playShadow() async {
    try {
      await const MethodChannel('quest/playback')
          .invokeMethod('play', recordPath);
    } catch (_) {
      msg('Record your response first.');
    }
  }
}

class BerlinRoute extends CustomPainter {
  final double fraction;
  final List<bool> cleared;
  BerlinRoute(this.fraction, this.cleared);
  @override
  void paint(Canvas canvas, Size size) {
    final points = [
      for (int i = 0; i < 8; i++)
        Offset(
          10 + (size.width - 20) * i / 7,
          const [36.0, 36.0, 18.0, 18.0, 18.0, 36.0, 36.0, 18.0][i],
        ),
    ];
    final track = Path()..addPolygon(points, false);
    final pen = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = 3
      ..strokeJoin = StrokeJoin.round
      ..color = Colors.white24;
    canvas.drawPath(track, pen);
    final segment = track.computeMetrics().first;
    canvas.drawPath(
      segment.extractPath(0, segment.length * fraction),
      pen..color = mint,
    );
    for (int i = 0; i < points.length; i++) {
      canvas.drawCircle(
        points[i],
        5,
        pen
          ..style = PaintingStyle.fill
          ..color = cleared[i] ? gold : const Color(0xff091421),
      );
      canvas.drawCircle(
        points[i],
        5,
        pen
          ..style = PaintingStyle.stroke
          ..strokeWidth = 2
          ..color = i <= fraction * 7 ? mint : Colors.white54,
      );
    }
    if (fraction < 1) {
      final dot = segment
          .getTangentForOffset(segment.length * fraction)!
          .position;
      canvas.drawCircle(
        dot,
        10,
        pen
          ..style = PaintingStyle.fill
          ..color = const Color(0x557af2d6),
      );
      canvas.drawCircle(dot, 4, pen..color = Colors.white);
    }
  }

  @override
  bool shouldRepaint(BerlinRoute oldDelegate) =>
      fraction != oldDelegate.fraction || cleared != oldDelegate.cleared;
}
