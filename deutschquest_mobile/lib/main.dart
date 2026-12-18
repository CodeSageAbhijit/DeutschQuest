import 'dart:async';
import 'dart:isolate';

import 'package:flutter/foundation.dart' show listEquals;
import 'package:cryptography/cryptography.dart' as crypto;

import 'dart:math' as math;

import 'package:flutter_secure_storage/flutter_secure_storage.dart';

import 'sync.dart';
import 'examiner.dart';

import 'dart:convert';
import 'dart:io';
import 'dart:ffi' as ffi;
import 'dart:ui';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:flutter_tts/flutter_tts.dart';
import 'package:webview_flutter/webview_flutter.dart';
import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:timezone/timezone.dart' as tz;
import 'package:record/record.dart';
import 'package:path_provider/path_provider.dart';

part 'cloud_panel.dart';
part 'games.dart';
part 'accounts.dart';
part 'journey.dart';

typedef C = ffi.Int32 Function(ffi.Int32, ffi.Int32, ffi.Int32, ffi.Int32);
typedef Eval = int Function(int, int, int, int);
final lib = ffi.DynamicLibrary.open(
  Platform.isMacOS ? 'rust/libquest.dylib' : 'libquest.so',
);
final priority = lib.lookupFunction<C, Eval>('priority'),
    gate = lib.lookupFunction<C, Eval>('gate'),
    pass = lib.lookupFunction<C, Eval>('pass');
const mint = Color(0xff7df1d0),
    gold = Color(0xffffcc87),
    sub = Color(0xffc2ceda);
const levels = ['A1', 'A2', 'B1', 'B2'],
    skills = ['Lesen', 'Hören', 'Schreiben', 'Sprechen'];
Map arcade = {};
late SharedPreferences prefs;
late Map db, course;
int now() => DateTime.now().millisecondsSinceEpoch;
void save() {
  prefs.setString(scope('profile'), jsonEncode(db));
}

final notifications = FlutterLocalNotificationsPlugin();
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  arcade = jsonDecode(await rootBundle.loadString('assets/arcade.json'));
  prefs = await SharedPreferences.getInstance();
  course = jsonDecode(await rootBundle.loadString('assets/course.json'));
  db = jsonDecode(prefs.getString(scope('profile')) ?? '{}');
  await notifications.initialize(
    settings: const InitializationSettings(
      android: AndroidInitializationSettings('@mipmap/ic_launcher'),
    ),
  );
  runApp(
    MaterialApp(
      debugShowCheckedModeBanner: false,
      theme: ThemeData.dark(useMaterial3: true).copyWith(
        colorScheme: ColorScheme.fromSeed(
          seedColor: mint,
          brightness: Brightness.dark,
        ),
      ),
      home: prefs.getBool('accounts') == true || db.isEmpty
          ? const Accounts()
          : const Quest(),
    ),
  );
}

class Quest extends StatefulWidget {
  const Quest({super.key});
  @override
  State<Quest> createState() => _Quest();
}

class _Quest extends State<Quest> with WidgetsBindingObserver {
  final folder = TextEditingController(),
      login = TextEditingController(),
      password = TextEditingController(),
      secret = TextEditingController();
  int scene = 0,
      phase = 0,
      strikes = 0,
      budget = 220,
      preference = 2,
      preview = 0;
  bool flip = false, editing = false;
  Cloud? link;
  Conflict? resolving;
  bool syncing = false;
  Timer? syncTimer, gameTimer;
  String cloudStatus = 'Local only';
  String game = '', missionId = '';
  int combo = 0, bestRun = 0, gameEnd = 0, points = 0;
  bool win = false;
  List selected = [], cards = [], pairs = [], duel = [0, 0];
  int first = -1;
  Map? deferred;
  final tts = FlutterTts(),
      mic = AudioRecorder(),
      field = TextEditingController();
  String page = 'Today',
      key = '',
      hint = '',
      reply = '',
      lastTopic = '',
      recordPath = '';
  bool busy = false,
      recording = false,
      cover = false,
      checked = false,
      strict = false;
  int chapter = 0,
      index = 0,
      hits = 0,
      hard = 0,
      section = 0,
      card = 0,
      deadline = 0;
  List qs = [], wrong = [], turns = [];
  Map? paper;
  Map answers = {}, plays = {};
  Timer? timer;
  WebViewController? web;
  String get L => db['level'] ?? 'A1';
  int get rank => levels.indexOf(L);
  List get chapters =>
      (course['grammar'] as List).where((g) => g['level'] == L).toList();
  List get papers =>
      (course['exams'] as List).where((p) => p['L'] == L).toList();
  Map get stats => db['stats'] ??= {};
  List get history => db['history'] ??= [];
  int get count => db['count'] ?? 0;
  int get xp => db['xp'] ?? 0;
  Map get lesson => course['grammar'][chapter];
  Map metric(int id) =>
      stats['$id'] ??= {'hits': 0, 'total': 0, 'miss': 0, 'time': 0};
  int need(int id) {
    var v = metric(id);
    return priority(
      v['hits'],
      v['total'],
      v['miss'],
      v['time'] == 0 ? 0 : (now() - v['time'] as int) ~/ 86400000,
    );
  }

  List get ranked =>
      chapters..sort((a, b) => need(b['id']).compareTo(need(a['id'])));
  bool get due =>
      gate(
        count,
        db['last'] ?? 0,
        (now() - (db['time'] ?? now())) ~/ 3600000,
        db['pending'] == true ? 1 : 0,
      ) ==
      1;
  bool get locked => due || db['repair'] != null;
  @override
  void initState() {
    super.initState();
    if (Platform.isAndroid) initCloud();
    db['time'] ??= now();
    save();
    chapter = rank * 8;
    WidgetsBinding.instance.addObserver(this);
    tts.setLanguage('de-DE');
    tts.setSpeechRate(.43 + rank * .025);
    if (db['exam'] != null) {
      restore();
    } else if (locked) {
      page = 'Checkpoint';
    }
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state == AppLifecycleState.resumed && link != null) scheduleCloud();
    if (state == AppLifecycleState.resumed &&
        paper == null &&
        locked &&
        !['Drill', 'Lesson', 'Settings'].contains(page)) {
      go('Checkpoint');
    }
  }

  @override
  void dispose() {
    timer?.cancel();
    syncTimer?.cancel();
    gameTimer?.cancel();
    for (var c in [folder, login, password, secret]) {
      c.dispose();
    }
    tts.stop();
    mic.dispose();
    field.dispose();
    WidgetsBinding.instance.removeObserver(this);
    super.dispose();
  }

  void refresh() {
    if (mounted) setState(() {});
  }

  void msg(String s) {
    if (mounted)
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(s)));
  }

  void go(String p) {
    if (paper != null && p != 'Exam') return;
    if (locked &&
        ![
          'Lesson',
          'Drill',
          'Checkpoint',
          'Settings',
          'Coach',
          'Cloud',
        ].contains(p))
      p = 'Checkpoint';
    tts.stop();
    if (page == 'Game' && recording) {
      mic.cancel();
      recording = false;
    }
    if (p != 'Game') {
      gameTimer?.cancel();
      game = '';
    }
    page = p;
    if (link != null && safeSync) scheduleCloud();
    hint = '';
    field.clear();
    cover = false;
    refresh();
  }

  Widget text(
    dynamic s, [
    double size = 16,
    Color color = Colors.white,
    FontWeight weight = FontWeight.w400,
  ]) => Text(
    '$s',
    style: TextStyle(
      fontSize: size,
      color: color,
      fontWeight: weight,
      letterSpacing: size > 22 ? -.9 : 0,
      height: 1.34,
    ),
  );
  Widget title(String s) => text(s, 26, Colors.white, FontWeight.w700);
  Widget tag(String s) => text(s.toUpperCase(), 12, mint, FontWeight.w700);
  Widget glass(List<Widget> children, {bool bright = false}) => ClipRRect(
    borderRadius: BorderRadius.circular(25),
    child: BackdropFilter(
      filter: ImageFilter.blur(sigmaX: 18, sigmaY: 18),
      child: Container(
        width: double.infinity,
        padding: const EdgeInsets.all(18),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(25),
          border: Border.all(color: Colors.white24),
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: [
              bright ? const Color(0x483eedc1) : const Color(0x2affffff),
              const Color(0x82152130),
            ],
          ),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          spacing: 12,
          children: children,
        ),
      ),
    ),
  );
  Widget button(String s, VoidCallback action, [bool main = false]) => SizedBox(
    width: double.infinity,
    child: FilledButton(
      style: FilledButton.styleFrom(
        backgroundColor: main ? mint : Colors.white12,
        foregroundColor: main ? Colors.black : Colors.white,
        padding: const EdgeInsets.symmetric(horizontal: 15, vertical: 14),
      ),
      onPressed: busy ? null : action,
      child: Text(s, textAlign: TextAlign.center),
    ),
  );
  Widget row(IconData icon, String s, String desc, VoidCallback f) => Material(
    color: Colors.white.withValues(alpha: .08),
    borderRadius: BorderRadius.circular(19),
    child: ListTile(
      onTap: f,
      leading: Icon(icon, color: mint),
      title: text(s, 17, Colors.white, FontWeight.w600),
      subtitle: text(desc, 14, sub),
      trailing: const Icon(Icons.chevron_right, color: Colors.white54),
    ),
  );
  Widget input(
    String s, {
    int lines = 1,
    bool hidden = false,
    Function(String)? change,
  }) => TextField(
    controller: field,
    maxLines: lines,
    obscureText: hidden,
    autocorrect: false,
    enableSuggestions: false,
    onChanged: change,
    decoration: InputDecoration(
      labelText: s,
      filled: true,
      fillColor: Colors.black26,
      border: OutlineInputBorder(borderRadius: BorderRadius.circular(16)),
    ),
  );
  @override
  Widget build(BuildContext context) {
    final tabs = ['Today', 'Learn', 'Arcade', 'Exams', 'Coach'];
    var active = tabs.indexOf(page);
    return PopScope(
      canPop: page == 'Today' || page == 'Checkpoint' || page == 'Exam',
      onPopInvokedWithResult: (ok, r) {
        if (!ok) go('Today');
      },
      child: Scaffold(
        body: Stack(
          children: [
            Positioned.fill(
              child: Image.asset(
                'assets/berlin.jpg',
                fit: BoxFit.cover,
                alignment: const Alignment(.48, 0),
              ),
            ),
            const Positioned.fill(
              child: DecoratedBox(
                decoration: BoxDecoration(
                  gradient: LinearGradient(
                    begin: Alignment.topCenter,
                    end: Alignment.bottomCenter,
                    colors: [
                      Color(0x84021520),
                      Color(0xdb091421),
                      Color(0xff07111a),
                    ],
                    stops: [0, .45, .96],
                  ),
                ),
              ),
            ),
            SafeArea(
              child: Column(
                children: [
                  Padding(
                    padding: const EdgeInsets.fromLTRB(18, 6, 12, 8),
                    child: Row(
                      children: [
                        if (active < 0 &&
                            page != 'Exam' &&
                            page != 'Checkpoint')
                          IconButton(
                            icon: const Icon(Icons.arrow_back),
                            onPressed: () => go('Today'),
                          )
                        else
                          const Icon(
                            Icons.double_arrow_rounded,
                            color: mint,
                            size: 30,
                          ),
                        const SizedBox(width: 7),
                        Expanded(
                          child: text(
                            'DeutschQuest',
                            20,
                            Colors.white,
                            FontWeight.bold,
                          ),
                        ),
                        if (page == 'Exam')
                          text(clock(), 18, gold, FontWeight.bold)
                        else ...[
                          text('$L  ·  $xp XP', 14, gold, FontWeight.w600),
                          IconButton(
                            onPressed: () => go('Settings'),
                            icon: const Icon(Icons.tune),
                          ),
                        ],
                      ],
                    ),
                  ),
                  Expanded(
                    child: page == 'Media'
                        ? WebViewWidget(controller: web!)
                        : AnimatedSwitcher(
                            duration: Duration(milliseconds: moving ? 320 : 0),
                            transitionBuilder: (child, a) => FadeTransition(
                              opacity: a,
                              child: SlideTransition(
                                position: Tween(
                                  begin: const Offset(.05, .025),
                                  end: Offset.zero,
                                ).animate(a),
                                child: child,
                              ),
                            ),
                            child: ListView(
                              key: ValueKey('$page-$card-$index'),
                              padding: const EdgeInsets.fromLTRB(
                                18,
                                10,
                                18,
                                25,
                              ),
                              children: [
                                Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  spacing: 14,
                                  children: body(),
                                ),
                              ],
                            ),
                          ),
                  ),
                  if (active >= 0 && !locked)
                    Padding(
                      padding: const EdgeInsets.all(10),
                      child: ClipRRect(
                        borderRadius: BorderRadius.circular(26),
                        child: NavigationBar(
                          height: 70,
                          backgroundColor: const Color(0xe5233342),
                          indicatorColor: const Color(0x5046e3bd),
                          selectedIndex: active,
                          onDestinationSelected: (i) => go(tabs[i]),
                          destinations: const [
                            NavigationDestination(
                              icon: Icon(Icons.home_outlined),
                              label: 'Today',
                            ),
                            NavigationDestination(
                              icon: Icon(Icons.auto_stories),
                              label: 'Learn',
                            ),
                            NavigationDestination(
                              icon: Icon(Icons.sports_esports_outlined),
                              label: 'Arcade',
                            ),
                            NavigationDestination(
                              icon: Icon(Icons.timer_outlined),
                              label: 'Exams',
                            ),
                            NavigationDestination(
                              icon: Icon(Icons.graphic_eq),
                              label: 'Coach',
                            ),
                          ],
                        ),
                      ),
                    ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  List<Widget> body() {
    switch (page) {
      case 'Plan':
        return planner();
      case 'League':
        return league();
      case 'Worlds':
        return worldView();
      case 'Scene':
        return episode();
      case 'Cloud':
        return cloudView();
      case 'Arcade':
        return arcadeView();
      case 'Game':
        return gameView();
      case 'Passport':
        return passportView();
      case 'Stats':
        return [
          title('Skill evidence'),
          for (var k in ['Lesen', 'Hören'])
            if (db[k] != null) text('$k · ${db[k][0]} / ${db[k][1]}'),
          if (db['lastReport'] != null)
            button('Review last exam', () {
              win = false;
              wrong = db['lastReport'];
              lastTopic = 'Exam review';
              reply = db['examSummary'] ?? '';
              go('Result');
            }),
          for (var g in ranked)
            row(
              Icons.analytics,
              g['title'],
              '${metric(g['id'])['hits']}/${metric(g['id'])['total']} correct',
              () {
                chapter = g['id'];
                go('Lesson');
              },
            ),
          for (var h in history.take(20)) glass([text(h)]),
        ];
      case 'Exam':
        return examUI();
      case 'Settings':
        return settings();
      case 'Coach':
        return coach();
      case 'Drill':
        return drill();
      case 'Lesson':
        return learn();
      case 'Checkpoint':
        return [
          tag('Required assessment'),
          title(
            db['repair'] == null
                ? 'Show what stayed with you'
                : 'Repair before advancing',
          ),
          glass([
            text(
              db['repair'] == null
                  ? 'Six written tasks, one reading and one listening item. Get at least seven correct, including ${rank < 2 ? "one correct rewrite" : "both rewrites"}. Leaving the app keeps this checkpoint active.'
                  : 'Your last check identified a weak area. Study the rule, clear the repair round and take a fresh check.',
            ),
            button(
              db['repair'] == null
                  ? 'Begin checkpoint'
                  : 'Study ${course['grammar'][db['repair']]['title']}',
              () {
                if (db['repair'] != null) {
                  chapter = db['repair'];
                  go('Lesson');
                } else {
                  begin(true);
                }
              },
              true,
            ),
            button('Ask coach', () => go('Coach')),
          ]),
        ];
      case 'Learn':
        return [
          title('$L · Grammar studio'),
          for (var g in chapters)
            row(
              Icons.school_outlined,
              g['title'],
              '${metric(g['id'])['hits']} / ${metric(g['id'])['total']} correct · memory table',
              () {
                chapter = g['id'];
                go('Lesson');
              },
            ),
          title('Listen & recall'),
          for (var l in course['lessons'])
            if (l['level'] == L)
              row(Icons.headphones, l['title'], 'Dictation · 3 phrases', () {
                qs = [
                  for (var p in l['phrases'])
                    {'audio': true, 'answer': p['de'], 'text': p['en']},
                ];
                startRound(false);
              }),
        ];
      case 'Exams':
        return [
          title('Exam centre'),
          text(
            '130 practice forms · ${papers.length} at $L. Timed sections, saved answers and German speech. Practice estimates only.',
            15,
            sub,
          ),
          for (var p in papers)
            row(
              Icons.description_outlined,
              '$L · ${p['n']}   ${p['theme']}',
              '${p['spec']['minutes'].join(" / ")} min',
              () => choose(p),
            ),
        ];
      case 'Result':
        return [
          if (win) rewardView(),
          title(lastTopic),
          glass([
            text(reply),
            button(
              locked ? 'Continue assessment' : 'Return home',
              () => go('Today'),
              true,
            ),
          ]),
          for (var q in wrong)
            glass([
              text(q['text']),
              text(q['answer'], 18, mint),
              if (q['chapter'] != null)
                text(course['grammar'][q['chapter']]['rule'], 15, sub),
            ]),
        ];
    }
    final g = ranked.first;
    return [
      const SizedBox(height: 15),
      tag('Berlin  /  $L  ·  intensive'),
      text(
        'Guten Tag${learner.isEmpty ? '' : ', $learner'}.',
        32,
        Colors.white,
        FontWeight.bold,
      ),
      Wrap(
        spacing: 7,
        children: [
          for (final e in [
            ('Worlds', Icons.explore),
            ('Plan', Icons.calendar_month),
            ('League', Icons.emoji_events),
          ])
            ActionChip(
              avatar: Icon(e.$2, size: 16, color: mint),
              label: Text(e.$1),
              onPressed: () => go(e.$1),
            ),
        ],
      ),
      glass([
        tag('Next training session'),
        title(g['title']),
        text(
          '${count - (db['last'] ?? 0)} of 3 rounds before assessment',
          15,
          sub,
        ),
        LinearProgressIndicator(
          value: ((count - (db['last'] ?? 0)) / 3).clamp(0, 1).toDouble(),
          color: mint,
        ),
        button('Start focused training', () {
          chapter = g['id'];
          go('Lesson');
        }, true),
      ], bright: true),
      ...hub(),
      ...dashboard(),
      title('Training desk'),
      row(
        Icons.psychology_outlined,
        'Assessment',
        'Check now · required after 3 rounds or 24 hours',
        () => begin(true),
      ),
      row(
        Icons.insights,
        'Performance',
        '${history.length} sessions · weak areas',
        () => go('Stats'),
      ),
      row(
        Icons.language,
        'German immersion',
        'News in simple German',
        () => media('https://www.tagesschau.de/einfache-sprache/'),
      ),
      row(
        Icons.movie_outlined,
        'Easy German',
        'Street interviews',
        () => media('https://www.easygerman.org/videos'),
      ),
      row(
        Icons.school,
        'Goethe practice',
        'Official exam materials',
        () => media('https://www.goethe.de/en/spr/prf/ueb.html'),
      ),
    ];
  }

  List<Widget> learn() {
    var g = lesson;
    return [
      tag('Grammar · ${g['level']}'),
      title(g['title']),
      glass([
        text(g['rule']),
        button(cover ? 'Reveal forms' : 'Cover answers', () {
          cover = !cover;
          refresh();
        }),
        for (var r in g['table'])
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              for (int i = 0; i < r.length; i++)
                Expanded(
                  child: text(
                    cover && i > 0 && r != g['table'][0] ? '•••' : r[i],
                    14,
                    i == 0 ? sub : mint,
                  ),
                ),
            ],
          ),
      ]),
      button('Start written round', () => begin(false), true),
      button('Explain in depth', () {
        reply = '';
        go('Coach');
        field.text =
            'Explain ${g['title']} in depth, with contrasts, pitfalls and examples.';
      }),
    ];
  }

  void begin(bool test) {
    if (test && db['pendingSet'] != null) {
      qs = db['pendingSet'];
      startRound(true);
      return;
    }
    if (test) {
      db['pending'] = true;
      save();
    }
    List ids = test ? ranked.take(4).map((g) => g['id']).toList() : [chapter];
    List pool = [for (var id in ids) ...course['grammar'][id]['questions']]
      ..shuffle();
    List transfer =
        (course['transfers'] as List)
            .where((q) => ids.contains(q['chapter']))
            .toList()
          ..shuffle();
    qs = [...pool.take(4), ...transfer.take(2)];
    if (!test && db['repair'] != null) qs.addAll(db['comprehension'] ?? []);
    if (test) {
      var poolP = List.from(papers)..shuffle();
      for (int part = 0; part < 2; part++) {
        var blocks = List.from(poolP[part]['sections'][part])..shuffle();
        var b = blocks.first;
        var items = List.from(b['qs'])..shuffle();
        var q = items.first;
        qs.add({
          'text': b['text'],
          'question': q['ask'],
          'options': q['options'],
          'answer': q['answer'],
          'skill': skills[part],
        });
      }
      db['pendingSet'] = qs;
      save();
    }
    startRound(test);
  }

  void startRound(bool test) {
    index = hits = hard = 0;
    strict = test;
    checked = false;
    wrong = [];
    go('Drill');
  }

  String norm(String x) => x
      .toLowerCase()
      .replaceAll(RegExp('[.,!?„“:;]'), '')
      .replaceAll(RegExp(r'\s+'), ' ')
      .trim();
  List<Widget> drill() {
    var q = qs[index];
    return [
      tag(
        '${strict ? "Checkpoint" : "Training"}  /  ${index + 1} of ${qs.length}',
      ),
      LinearProgressIndicator(value: (index + 1) / qs.length, color: mint),
      glass([
        if (q['skill'] != null) ...[
          if (q['skill'] == 'Hören')
            button('Listen', () => tts.speak(q['text']))
          else
            text(q['text']),
          text(q['question'], 17, mint),
          for (String option in q['options'])
            button(option, () {
              field.text = option;
              refresh();
            }, field.text == option),
        ] else if (q['audio'] == true)
          button('Play German', () => tts.speak(q['answer']))
        else
          title(q['text']),
        if (!checked && q["skill"] == null)
          input(q['audio'] == true ? 'Dictation' : 'Write in German', lines: 3),
        if (checked) text(hint, 17, mint),
        button(
          checked
              ? 'Continue'
              : strict
              ? 'Submit'
              : 'Check answer',
          () {
            if (checked) {
              advance();
              return;
            }
            if (field.text.trim().isEmpty) return;
            bool ok = [
              q['answer'],
              ...?q['alternatives'],
            ].any((x) => norm(x) == norm(field.text));
            if (ok) {
              hits++;
              if (q['alternatives'] != null || q['audio'] == true) hard++;
            } else {
              wrong.add(q);
            }
            if (q['skill'] != null) {
              var sk = db[q['skill']] ??= [0, 0];
              sk[1]++;
              if (ok) sk[0]++;
            }
            if (q['chapter'] != null) updateMetric(q, ok);
            if (strict) {
              advance();
            } else {
              checked = true;
              hint = ok ? 'Richtig!' : 'Target · ${q['answer']}';
              refresh();
            }
          },
          true,
        ),
      ]),
    ];
  }

  void advance() {
    field.clear();
    checked = false;
    if (++index < qs.length) {
      refresh();
      return;
    }
    bool ok =
        pass(hits, qs.length, hard, rank) == 1 &&
        (!strict || rank < 2 || hard == 2);
    if (strict) {
      db.remove('pendingSet');
      if (ok) {
        db.remove('pending');
        db['last'] = count;
        db['time'] = now();
      } else {
        var misses = wrong.where((q) => q['chapter'] != null).toList()
          ..sort((a, b) => need(b['chapter']).compareTo(need(a['chapter'])));
        db['repair'] = misses.isEmpty
            ? ranked.first['id']
            : misses.first['chapter'];
        db['comprehension'] = wrong.where((q) => q['skill'] != null).toList();
      }
    } else if (db['repair'] != null) {
      if (ok) db.remove('repair');
    } else {
      db['count'] = count + 1;
    }
    int oldXP = xp;
    if (ok) {
      var k =
          'reward-$L-${DateTime.now().toIso8601String().substring(0, 10)}-${strict
              ? "check"
              : qs.first["audio"] == true
              ? qs.first["answer"]
              : chapter}';
      if (db[k] != true) {
        db[k] = true;
        db['xp'] = xp + (strict ? 150 : 25);
      }
    }
    win = ok;
    points = xp - oldXP;
    if (ok && qs.first['audio'] != true && !strict)
      (db['cleared'] ??= {})['$chapter'] = true;
    recordDay(
      strict
          ? 'Checkpoint'
          : qs.first['audio'] == true
          ? 'Listening'
          : 'Grammar',
      ok,
      hits,
    );
    lastTopic = ok ? 'Round cleared' : 'Review required';
    reply =
        '$L · $hits / ${qs.length} correct. ${ok ? "Training threshold met." : "Review the missed forms below."}';
    history.insert(
      0,
      '$L · ${strict
          ? "Assessment"
          : qs.first['audio'] == true
          ? "Dictation"
          : lesson['title']} · $hits/${qs.length}',
    );
    save();
    page = 'Result';
    scheduleCloud();
    refresh();
  }

  List order = [];
  int get part => order[section];
  List get blocks => paper!['sections'][part];
  Map get block => blocks[card];
  String get code => '$part-$card';
  bool prep = false;
  void choose(Map p) {
    showModalBottomSheet(
      context: context,
      builder: (c) => SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            spacing: 8,
            children: [
              title(p['theme']),
              text(
                'The clock runs after exit. Typed answers save automatically. Speaking uses prepared prompts or optional Gemini.',
                14,
                sub,
              ),
              for (int i in [-1, 0, 1, 2, 3])
                button(
                  i < 0
                      ? 'All sections'
                      : '${skills[i]} · ${p['spec']['minutes'][i]} min',
                  () {
                    Navigator.pop(c);
                    paper = p;
                    section = 0;
                    answers = {};
                    plays = {};
                    order = i < 0 ? p['spec']['order'] : [i];
                    go('Exam');
                    startSection();
                    tick();
                  },
                  i < 0,
                ),
            ],
          ),
        ),
      ),
    );
  }

  void stash() {
    db['exam'] = {
      'n': paper!['n'],
      'order': order,
      'section': section,
      'card': card,
      'answers': answers,
      'plays': plays,
      'deadline': deadline,
      'prep': prep,
    };
    save();
  }

  void restore() {
    var a = db['exam'];
    paper = papers[a['n'] - 1];
    order = a['order'];
    section = a['section'];
    card = a['card'];
    answers = a['answers'];
    plays = a['plays'];
    deadline = a['deadline'];
    prep = a['prep'];
    page = 'Exam';
    loadCard();
    tick();
  }

  void tick() {
    timer?.cancel();
    timer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (now() >= deadline) {
        nextSection(true);
      } else {
        refresh();
      }
    });
  }

  String clock() {
    int n = ((deadline - now()) / 1000).ceil().clamp(0, 40000);
    return '${prep ? "Prep " : ""}${n ~/ 60}:${(n % 60).toString().padLeft(2, "0")}';
  }

  void startSection([int? start, bool speaking = false]) {
    card = 0;
    prep = part == 3 && paper!['spec']['prep'] > 0 && !speaking;
    int minutes = prep
        ? paper!['spec']['prep']
        : paper!['spec']['minutes'][part];
    deadline = (start ?? now()) + minutes * 60000;
    loadCard();
  }

  void loadCard() {
    tts.stop();
    field.text = answers[code] ?? '';
    turns = answers['dialog$code'] ??= [];
    stash();
    refresh();
  }

  void nextSection(bool expired) {
    if (paper == null) return;
    tts.stop();
    if (recording) {
      mic.cancel();
      recording = false;
    }
    if (prep) {
      startSection(expired ? deadline : null, true);
      return;
    }
    if (section + 1 < order.length) {
      section++;
      startSection(expired ? deadline : null);
      return;
    }
    timer?.cancel();
    wrong = [];
    reply = '';
    for (int i in order) {
      List sec = paper!['sections'][i];
      int n = 0, h = 0;
      for (int k = 0; k < sec.length; k++) {
        var b = sec[k];
        for (int j = 0; j < b['qs'].length; j++) {
          var q = b['qs'][j];
          n++;
          if (answers['$i-$k-$j'] == q['answer']) {
            h++;
          } else {
            wrong.add({
              'text': '${b['text']}\n\n${q['ask']}',
              'answer': q['answer'],
            });
          }
        }
        if (i >= 2) {
          wrong.add({
            'text': b['text'],
            'answer': b['fields'] != null
                ? [
                    for (int j = 0; j < 5; j++)
                      '${answers["$i-$k-$j"] ?? "—"} / ${paper!['form'][j]}',
                  ].join('\n')
                : '${answers["$i-$k"] ?? ""}\n${(answers["dialog$i-$k"] ?? []).join("\\n")}',
          });
        }
      }
      reply += '${skills[i]} · ${n > 0 ? "$h / $n" : "Review required"}\n';
    }
    win = false;
    recordDay('Mock', false, 0);
    lastTopic = '$L · Exam ${paper!['n']}';
    history.insert(0, '$lastTopic\n$reply');
    db['count'] = count + 1;
    db.remove('exam');
    db['lastReport'] = wrong;
    db['examSummary'] = reply;
    save();
    paper = null;
    page = 'Result';
    scheduleCloud();
    refresh();
  }

  List<Widget> examUI() {
    var b = block;
    return [
      tag('$L · ${skills[part]} · ${card + 1} / ${blocks.length}'),
      title(b['label']),
      LinearProgressIndicator(value: (card + 1) / blocks.length, color: mint),
      if (part == 1)
        button(
          'Listen · ${b["plays"] - (plays[code] ?? 0)} remaining',
          () async {
            String k = code;
            if ((plays[k] ?? 0) >= b['plays']) return;
            plays[k] = (plays[k] ?? 0) + 1;
            stash();
            refresh();
            try {
              if (await tts.speak(b['text']) != 1) throw Exception();
            } catch (_) {
              plays[k]--;
              stash();
              msg('Install a German speech voice.');
            }
          },
          true,
        )
      else
        glass([text(b['text'])]),
      for (int j = 0; j < b['qs'].length; j++)
        glass([
          text(b['qs'][j]['ask']),
          for (String v in b['qs'][j]['options'])
            button(v, () {
              answers['$code-$j'] = v;
              stash();
              refresh();
            }, answers['$code-$j'] == v),
        ]),
      if (part == 2 && b['fields'] != null)
        for (int j = 0; j < 5; j++)
          TextFormField(
            initialValue: answers['$code-$j'],
            decoration: InputDecoration(labelText: b['fields'][j]),
            onChanged: (v) {
              answers['$code-$j'] = v;
              stash();
            },
          )
      else if (part == 2) ...[
        text(
          '${b["words"]} Wörter · ${field.text.split(RegExp(r"\s+")).where((w) => w.isNotEmpty).length} written',
        ),
        input(
          'Ihr Text',
          lines: 8,
          change: (v) {
            answers[code] = v;
            stash();
            refresh();
          },
        ),
      ],
      if (part == 3 && !prep) ...[
        button('Examiner prompt', () => tts.speak(b['opener'] ?? b['text'])),
        for (var line in turns) text(Examiner.display(line), 16, mint),
        if (busy) const LinearProgressIndicator(),
        if (turns.length >= 3)
          tag('Exchange complete')
        else if (key.isNotEmpty) ...[
          text('Audio and task go to Gemini when you finish a turn.', 13, sub),
          button(
            recording ? 'End turn and send' : 'Speak to examiner',
            voice,
            true,
          ),
        ] else
          text(
            'Rehearse aloud. Connect Gemini in Settings before a test for microphone exchanges.',
          ),
        input(
          'Transcript or notes',
          lines: 3,
          change: (v) {
            answers[code] = v;
            stash();
          },
        ),
      ],
      if (!recording) ...[
        if (card > 0)
          button('Previous', () {
            card--;
            loadCard();
          }),
        button(
          card < blocks.length - 1
              ? 'Next'
              : prep
              ? 'Start speaking'
              : 'Submit section',
          () {
            if (card < blocks.length - 1) {
              card++;
              loadCard();
            } else {
              nextSection(false);
            }
          },
          true,
        ),
      ],
    ];
  }

  String? selectedModel;
  Future<String> ai(String prompt, [Uint8List? file]) async {
    final client = HttpClient()
      ..connectionTimeout = const Duration(seconds: 12);
    try {
      if (selectedModel == null) {
        var get = await client.getUrl(
          Uri.parse('https://generativelanguage.googleapis.com/v1beta/models'),
        );
        get.headers.set('x-goog-api-key', key);
        var data = jsonDecode(
          await utf8.decoder
              .bind(await get.close().timeout(const Duration(seconds: 15)))
              .join()
              .timeout(const Duration(seconds: 15)),
        );
        selectedModel = (data['models'] as List).firstWhere(
          (m) =>
              RegExp(r'^models/gemini-[0-9.]+-flash(-lite)?$')
                  .hasMatch(m['name']) &&
              m['supportedGenerationMethods'].contains('generateContent'),
        )['name'];
      }
      final req = await client.postUrl(
        Uri.parse(
          'https://generativelanguage.googleapis.com/v1beta/$selectedModel:generateContent',
        ),
      );
      req.headers.set('x-goog-api-key', key);
      req.headers.contentType = ContentType.json;
      req.write(
        jsonEncode({
          if (file != null)
            'generationConfig': {'responseMimeType': 'application/json'},
          'contents': [
            {
              'parts': [
                {'text': prompt},
                if (file != null)
                  {
                    'inlineData': {
                      'mimeType': 'audio/wav',
                      'data': base64Encode(file),
                    },
                  },
              ],
            },
          ],
        }),
      );
      final res = await req.close().timeout(const Duration(seconds: 45));
      if (res.statusCode == 429)
        throw const VoiceFailure('Gemini quota reached. Try again later.');
      if (res.statusCode != 200)
        throw const VoiceFailure(
          'Gemini request failed. Check key and model access.',
        );
      final json = jsonDecode(
        await utf8.decoder
            .bind(res)
            .join()
            .timeout(const Duration(seconds: 15)),
      );
      return json['candidates'][0]['content']['parts'].last['text'];
    } finally {
      client.close(force: true);
    }
  }

  Future<void> voice() async {
    var k = code;
    if (busy || turns.length >= 3 || prep || now() >= deadline) return;
    busy = true;
    refresh();
    try {
      if (!recording) {
        if (!await mic.hasPermission()) {
          msg('Microphone access required.');
          return;
        }
        if (!mounted || paper == null || code != k || now() >= deadline) return;
        await tts.stop();
        recordPath = '${(await getTemporaryDirectory()).path}/quest.wav';
        await mic.start(
          const RecordConfig(
            encoder: AudioEncoder.wav,
            sampleRate: 16000,
            numChannels: 1,
          ),
          path: recordPath,
        );
        if (!mounted || paper == null || code != k || now() >= deadline) {
          await mic.cancel();
          return;
        }
        recording = true;
        refresh();
        return;
      }
      busy = true;
      recording = false;
      refresh();
      await mic.stop();
      if (paper == null || k != code || now() >= deadline) return;
      var data = await File(recordPath).readAsBytes();
      var result = await Examiner.turn(
        L,
        card,
        block,
        List.from(turns),
        data,
        (p, w) => ai(p, w),
      );
      if (mounted && paper != null && k == code && now() < deadline) {
        turns.add(result);
        stash();
        tts.speak(result['reply']);
      }
    } on VoiceFailure catch (e) {
      msg(e.reason);
    } catch (_) {
      msg(
        'Voice unavailable. Check the microphone, Gemini key and connection.',
      );
    } finally {
      if (!recording &&
          recordPath.isNotEmpty &&
          recordPath.endsWith('/quest.wav')) {
        try {
          await File(recordPath).delete();
        } catch (_) {}
      }
      busy = false;
      refresh();
    }
  }

  String destination = '';
  int recommended = 0;
  List<Widget> coach() {
    var target = db['repair'] ?? ranked.first['id'];
    return [
      title('Personal tutor'),
      glass([
        tag('Your next step'),
        text(course['grammar'][target]['rule']),
        button('Open ${course["grammar"][target]["title"]}', () {
          chapter = target;
          go('Lesson');
        }, true),
      ]),
      if (key.isEmpty)
        button('Connect Gemini in Settings', () => go('Settings'))
      else ...[
        text(
          'Your question, recent scores, lesson and weak skills go to Gemini.',
          14,
          sub,
        ),
        input('Ask for a lesson or explanation', lines: 4),
        button('Ask tutor', () async {
          busy = true;
          refresh();
          try {
            String r = await ai(
              'Tutor an English speaker at $L. Answer in depth with German examples, corrections and a new challenge. Learner statistics: $stats. Recent results: ${history.take(8).join(";")}. Topics: ${chapters.map((g) => [g["id"], g["title"]]).toList()}. Current lesson: ${lesson["title"]}. Earlier conversation: ${db["chat"]}. Start your answer with one navigation target followed by |, choose a numeric lesson ID or Exams or Stats or Learn. Request: ${field.text}',
            );
            var pieces = r.split('|');
            destination = pieces.length > 1 ? pieces.first.trim() : '';
            recommended = int.tryParse(destination) ?? target;
            if (!chapters.any((g) => g['id'] == recommended))
              recommended = target;
            reply = pieces.length > 1 ? pieces.skip(1).join('|') : r;
            db['chat'] = '${field.text}\n$reply';
            save();
          } catch (_) {
            reply = 'Gemini unavailable. Check key, quota and network.';
          } finally {
            busy = false;
            refresh();
          }
        }, true),
        if (busy) const LinearProgressIndicator(),
        if (reply.isNotEmpty)
          glass([
            text(reply),
            if (!locked)
              button('Open recommendation', () {
                chapter = recommended;
                go(
                  ['Learn', 'Stats', 'Exams'].contains(destination)
                      ? destination
                      : 'Lesson',
                );
              }),
          ]),
      ],
    ];
  }

  void media(String url) {
    web = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setNavigationDelegate(
        NavigationDelegate(
          onNavigationRequest: (r) => r.url.startsWith('https://')
              ? NavigationDecision.navigate
              : NavigationDecision.prevent,
        ),
      )
      ..loadRequest(Uri.parse(url));
    go('Media');
  }

  Future<void> remind() async {
    try {
      if (db['notify'] == true) {
        await notifications.cancelAll();
        db['notify'] = false;
      } else {
        bool? ok = await notifications
            .resolvePlatformSpecificImplementation<
              AndroidFlutterLocalNotificationsPlugin
            >()
            ?.requestNotificationsPermission();
        if (ok != true) {
          msg('Notifications are disabled.');
          return;
        }
        for (int hour in [8, 19]) {
          var local = DateTime.now();
          var d = DateTime(local.year, local.month, local.day, hour);
          if (d.isBefore(local)) d = d.add(const Duration(days: 1));
          await notifications.zonedSchedule(
            id: hour,
            scheduledDate: tz.TZDateTime.from(d, tz.UTC),
            notificationDetails: const NotificationDetails(
              android: AndroidNotificationDetails(
                'practice',
                'German training',
                importance: Importance.high,
              ),
            ),
            androidScheduleMode: AndroidScheduleMode.inexactAllowWhileIdle,
            matchDateTimeComponents: DateTimeComponents.time,
            title: 'DeutschQuest · $L',
            body: hour == 8
                ? 'Start your focused German round.'
                : 'Test your recall before tomorrow.',
          );
        }
        db['notify'] = true;
      }
      save();
      refresh();
    } catch (e) {
      msg('Could not schedule reminders.');
    }
  }

  List<Widget> settings() => [
    title('Training settings'),
    row(
      Icons.person_outline,
      learner.isEmpty ? 'Sign up or log in' : 'Log out · $learner',
      'Guest and registered progress stay separate',
      () async {
        if (syncing || busy || recording) {
          msg('Wait for the current action to finish.');
          return;
        }
        syncTimer?.cancel();
        link = null;
        save();
        if (mounted)
          Navigator.of(context).pushAndRemoveUntil(
            MaterialPageRoute(builder: (_) => const Accounts()),
            (_) => false,
          );
      },
    ),
    row(
      Icons.cloud_sync_outlined,
      'Cloud sync',
      cloudStatus,
      () => go('Cloud'),
    ),
    SwitchListTile(
      title: const Text('Reward sounds'),
      value: db['sound'] != false,
      onChanged: (v) {
        db['sound'] = v;
        save();
        refresh();
      },
    ),
    SwitchListTile(
      title: const Text('Animations'),
      value: db['motion'] != false,
      onChanged: (v) {
        db['motion'] = v;
        save();
        refresh();
      },
    ),
    if (!locked)
      Wrap(
        spacing: 6,
        children: [
          for (var l in levels)
            ChoiceChip(
              label: Text(l),
              selected: l == L,
              onSelected: (_) {
                db['level'] = l;
                chapter = rank * 8;
                tts.setSpeechRate(.43 + rank * .025);
                save();
                refresh();
              },
            ),
        ],
      ),
    glass([
      tag('Gemini · session only'),
      text(
        'Use a Google Gemini API key. Provider charges may apply. Your key stays in memory until disconnected.',
        14,
        sub,
      ),
      if (key.isEmpty) input('API key', hidden: true),
      button(key.isEmpty ? 'Connect' : 'Disconnect', () {
        selectedModel = null;
        key = key.isEmpty ? field.text.trim() : '';
        field.clear();
        refresh();
      }),
    ]),
    button(
      db['notify'] == true
          ? 'Disable reminders'
          : 'Enable daily reminders · 08:00 and 19:00',
      remind,
    ),
    text(
      'Cloud sync is optional. Mandatory written checks after three rounds or one day. A1 and A2 require one correct rewrite. B1 and B2 require both.',
      14,
      sub,
    ),
  ];
}
