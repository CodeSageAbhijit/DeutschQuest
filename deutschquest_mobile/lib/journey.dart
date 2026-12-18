part of 'main.dart';

const worlds = [
  (
    'Ankunft',
    'Lea · Hauptbahnhof',
    'A1',
    'Find the missing suitcase',
    Icons.luggage,
    0xff68dccb,
  ),
  (
    'Der erste Monat',
    'Emre · Kreuzberg',
    'A1',
    'Host a neighbourhood breakfast',
    Icons.coffee,
    0xfff5bc76,
  ),
  (
    'Stadtleben',
    'Nina · Hamburg',
    'A2',
    'Rescue the harbour concert',
    Icons.sailing,
    0xff74c6ff,
  ),
  (
    'Das neue Zuhause',
    'Jan · Leipzig',
    'A2',
    'Turn an empty flat into a home',
    Icons.key,
    0xffd7a1ff,
  ),
  (
    'Deutschland entdecken',
    'Aylin · Dresden',
    'B1',
    'Save a community exhibition',
    Icons.camera_alt,
    0xfff39086,
  ),
  (
    'Die nächste Stufe',
    'David · Frankfurt',
    'B2',
    'Win the mobility debate',
    Icons.mic,
    0xffaabaff,
  ),
];
// Scene, spoken clue, appropriate response, foil, production, target, consequence.
const scenes = [
  [
    'Gleis 7',
    'Hallo! Ich bin Lea. Wie heißen Sie?',
    'Ich heiße Alex.',
    'Ich komme um acht.',
    'Ich ___ Alex.',
    'heiße',
    'Lea kennt jetzt deinen Namen.',
  ],
  [
    'Fundbüro',
    'Welche Farbe hat Ihr Koffer?',
    'Er ist blau.',
    'Er ist schwer.',
    'Mein Koffer ___ blau.',
    'ist',
    'Lea findet einen blauen Koffer.',
  ],
  [
    'Am Schalter',
    'Haben Sie den Schlüssel?',
    'Ja, hier ist er.',
    'Ja, dort fährt er.',
    'Ich habe ___ Schlüssel.',
    'den',
    'Der Schlüssel passt!',
  ],
  [
    'Ausgang',
    'Der Bus fährt um neun. Wann fahren wir?',
    'Um neun Uhr.',
    'Neun Minuten lang.',
    'Wir fahren ___ neun Uhr.',
    'um',
    'Mit dem Koffer geht es nach Kreuzberg.',
  ],
  [
    'Bäckerei',
    'Wie viele Brötchen brauchen Sie für vier Gäste, zwei pro Person?',
    'Acht, bitte.',
    'Sechs, bitte.',
    'Ich ___ acht Brötchen.',
    'brauche',
    'Emre trägt die Tüte.',
  ],
  [
    'Markt',
    'Möchten Sie auch Milch? Wir haben nur Hafermilch.',
    'Ja, einen Liter Hafermilch.',
    'Ja, zwei Kilo Äpfel.',
    'Wir kaufen ___ Liter Milch.',
    'einen',
    'Die Milch ist schon im Korb.',
  ],
  [
    'Einladung',
    'Ich arbeite bis zehn. Geht es später?',
    'Komm doch um elf.',
    'Komm um halb zehn.',
    'Ich lade dich zum Frühstück ___.',
    'ein',
    'Emre bringt einen Freund mit.',
  ],
  [
    'Im Hof',
    'Die Nachbarn schlafen noch. Können wir leiser sein?',
    'Wir machen die Musik aus.',
    'Wir singen lauter.',
    'Wir ___ die Musik aus.',
    'machen',
    'Im Hof beginnt ein ruhiges Frühstück.',
  ],
  [
    'Anleger',
    'Die Fähre fällt aus. Nehmen wir stattdessen den Bus?',
    'Ja, wann fährt er ab?',
    'Ich warte auf die Fähre.',
    'Wir fahren mit ___ Bus.',
    'dem',
    'Nina wartet am Busbahnhof.',
  ],
  [
    'Umleitung',
    'Die Bühne liegt hinter dem Museum, nicht davor.',
    'Wir gehen um das Museum herum.',
    'Wir bleiben vor dem Eingang.',
    'Die Bühne steht hinter ___ Museum.',
    'dem',
    'Ihr erreicht die Bühne.',
  ],
  [
    'Soundcheck',
    'Der Sänger hat sein Mikrofon im Hotel vergessen.',
    'Ich hole es für ihn.',
    'Er hat es doch dabei.',
    'Er ___ das Mikrofon vergessen.',
    'hat',
    'Der Sänger kann endlich proben.',
  ],
  [
    'Regen',
    'Wenn es regnet, spielen wir im Saal. Es regnet schon.',
    'Dann bauen wir drinnen auf.',
    'Dann bleiben wir draußen.',
    'Wir gehen hinein, weil es ___.',
    'regnet',
    'Der Saal ist voll. Das Konzert beginnt.',
  ],
  [
    'Besichtigung',
    'Die Miete beträgt 650 Euro kalt, dazu 120 Euro Nebenkosten.',
    'Also 770 Euro insgesamt?',
    'Sind die Kosten schon enthalten?',
    'Die Nebenkosten kommen noch ___.',
    'dazu',
    'Jan zeigt dir den Mietvertrag.',
  ],
  [
    'Übergabe',
    'Schreiben Sie alle Schäden ins Protokoll.',
    'Ich notiere den Riss im Fenster.',
    'Ich unterschreibe ohne Prüfung.',
    'Im Fenster ist ___ Riss.',
    'ein',
    'Der Schaden ist dokumentiert.',
  ],
  [
    'Reparatur',
    'Der Handwerker kann erst übermorgen kommen.',
    'Ich warte zwei Tage.',
    'Ich erwarte ihn morgen früh.',
    'Könnten Sie mir die Uhrzeit ___?',
    'nennen',
    'Der Termin ist bestätigt.',
  ],
  [
    'Einzug',
    'Stell bitte das Regal neben die Tür.',
    'Ich stelle es dort hin.',
    'Ich stelle es vor das Fenster.',
    'Das Regal steht neben ___ Tür.',
    'der',
    'Die Wohnung ist bezugsfertig.',
  ],
  [
    'Archiv',
    'Die Bilder dürfen nur mit schriftlicher Zustimmung gezeigt werden.',
    'Wir holen die Erlaubnis ein.',
    'Ein mündliches Ja genügt.',
    'Die Fotos dürfen erst danach gezeigt ___.',
    'werden',
    'Aylin bekommt die Freigabe.',
  ],
  [
    'Druckerei',
    'Der Druck verzögert sich, obwohl wir früh bestellt haben.',
    'Wir fragen nach einer Teillieferung.',
    'Dann haben wir wohl zu spät bestellt.',
    'Obwohl wir früh bestellt ___, warten wir noch.',
    'haben',
    'Die ersten Plakate sind unterwegs.',
  ],
  [
    'Presse',
    'Der Artikel soll sich auf die Menschen konzentrieren, deren Häuser abgerissen wurden.',
    'Wir interviewen frühere Bewohner.',
    'Wir beschreiben nur die Architektur.',
    'Wir treffen Menschen, ___ Häuser fehlen.',
    'deren',
    'Eine ehemalige Bewohnerin erzählt ihre Geschichte.',
  ],
  [
    'Vernissage',
    'Der Aufzug ist kaputt. Wie ermöglichen wir allen den Zugang?',
    'Wir verlegen die Schau ins Erdgeschoss.',
    'Wir öffnen nur die obere Etage.',
    'Wenn der Aufzug funktionieren würde, ___ wir oben bleiben.',
    'könnten',
    'Die Ausstellung öffnet barrierefrei.',
  ],
  [
    'Ausschuss',
    'Die Stichprobe umfasst ausschließlich Pendler mit Auto.',
    'Die Ergebnisse sind nur bedingt übertragbar.',
    'Die gesamte Bevölkerung ist vertreten.',
    'Die Aussagekraft ist aufgrund der Auswahl ___.',
    'eingeschränkt',
    'David ergänzt die fehlenden Perspektiven.',
  ],
  [
    'Haushalt',
    'Eine Förderung kommt nur infrage, sofern der Eigenanteil gesichert ist.',
    'Wir weisen zuerst die Kofinanzierung nach.',
    'Die Förderung ist bereits garantiert.',
    'Die Förderung hängt ___ ab, ob wir selbst investieren.',
    'davon',
    'Die Stadt sagt ihren Anteil zu.',
  ],
  [
    'Anhörung',
    'Ich bestreite nicht den Nutzen, sondern bezweifle die Umsetzbarkeit.',
    'Welche praktischen Hürden sehen Sie?',
    'Sie halten die Maßnahme also für nutzlos.',
    'Der Nutzen steht außer ___.',
    'Frage',
    'Der Ausschuss schlägt einen Testbetrieb vor.',
  ],
  [
    'Abstimmung',
    'Der Antrag wird unter dem Vorbehalt einer unabhängigen Evaluation angenommen.',
    'Wir beauftragen eine externe Prüfung.',
    'Damit entfällt jede Kontrolle.',
    'Die Zustimmung ist an eine Bedingung ___.',
    'geknüpft',
    'Der Pilotversuch beginnt. Du hast alle sechs Welten verbunden.',
  ],
];

const finales = [
  [
    'Wir / fahren / um neun / mit dem Bus',
    'Wir fahren um neun mit dem Bus',
    'Mit dem Bus fahren wir um neun',
    'Am Fenster',
    'Bei Lea',
    'Du siehst den Fernsehturm.',
    'Lea zeigt dir ihren Lieblingsmarkt.',
  ],
  [
    'Ich / lade / meine Nachbarn / zum Frühstück / ein',
    'Ich lade meine Nachbarn zum Frühstück ein',
    'Zum Frühstück lade ich meine Nachbarn ein',
    'Kaffee kochen',
    'Brot teilen',
    'Emre verrät dir sein Kaffeerezept.',
    'Eine Nachbarin schenkt dir Sauerteig.',
  ],
  [
    'Wir / spielen / im Saal / weil / es / regnet',
    'Wir spielen im Saal, weil es regnet',
    'Weil es regnet, spielen wir im Saal',
    'Zugabe spielen',
    'Instrumente einpacken',
    'Das Publikum singt mit.',
    'Nina bringt dich zum Nachtzug.',
  ],
  [
    'Ich / habe / das Regal / neben die Tür / gestellt',
    'Ich habe das Regal neben die Tür gestellt',
    'Neben die Tür habe ich das Regal gestellt',
    'Hof begrünen',
    'Nachbarn einladen',
    'Jan bringt einen Apfelbaum.',
    'Der Flur duftet nach Kuchen.',
  ],
  [
    'Wir / öffnen / die Ausstellung / obwohl / der Aufzug / kaputt / ist',
    'Wir öffnen die Ausstellung, obwohl der Aufzug kaputt ist',
    'Obwohl der Aufzug kaputt ist, öffnen wir die Ausstellung',
    'Stimmen aufnehmen',
    'Fotos sammeln',
    'Aylin startet ein Tonarchiv.',
    'Ein neues Album entsteht.',
  ],
  [
    'Wir / stimmen / dem Antrag / zu / sofern / die Finanzierung / gesichert / ist',
    'Wir stimmen dem Antrag zu, sofern die Finanzierung gesichert ist',
    'Sofern die Finanzierung gesichert ist, stimmen wir dem Antrag zu',
    'Bürgerforum gründen',
    'Daten veröffentlichen',
    'David lädt dich in den Stadtrat ein.',
    'Die Nachbarstadt übernimmt das Modell.',
  ],
];

class Skyline extends CustomPainter {
  final int city;
  final double t;
  final Color ink;
  Skyline(this.city, this.t, this.ink);
  @override
  void paint(Canvas c, Size s) {
    final w = s.width, h = s.height, p = Paint();
    c.drawCircle(
      Offset(w * (.73 - .07 * city), h * (.42 - .17 * t)),
      22,
      p..color = gold,
    );
    final rng = math.Random(471 + city);
    for (int i = 0; i < 16; i++) {
      final x = i * w / 16, top = h * (.32 + rng.nextDouble() * .34);
      c.drawRect(
        Rect.fromLTRB(x, top, x + w / 16 + 1, h),
        p
          ..color = Color.lerp(
            const Color(0xff112738),
            ink,
            .07 + rng.nextDouble() * .22,
          )!,
      );
      for (double y = top + 6; y < h - 32; y += 10) {
        c.drawRect(
          Rect.fromLTWH(x + 4, y, 4, 4),
          p..color = rng.nextBool() ? gold : Colors.white24,
        );
      }
    }
    final x = w * .62;
    c.save();
    c.translate(x, 95);
    p.color = const Color(0xff0c2032);
    void tower(double left, double height, double width) =>
        c.drawRect(Rect.fromLTWH(left, -height, width, height), p);
    if (city == 0) {
      tower(-2, 69, 4);
      c.drawCircle(const Offset(0, -48), 10, p);
      c.drawLine(
        const Offset(-8, -48),
        const Offset(8, -48),
        Paint()
          ..color = ink
          ..strokeWidth = 2,
      );
    } else if (city == 1) {
      for (int k = -1; k <= 1; k += 2) {
        tower(32.0 * k - 7, 43, 14);
        c.drawPath(
          Path()
            ..moveTo(32.0 * k - 12, -43)
            ..relativeLineTo(12, -17)
            ..relativeLineTo(12, 17)
            ..close(),
          p,
        );
      }
      tower(-48, 22, 96);
      c.drawArc(
        const Rect.fromLTWH(-22, -16, 44, 34),
        math.pi,
        math.pi,
        true,
        Paint()..color = ink,
      );
    } else if (city == 2) {
      tower(-1, 62, 2);
      c.drawPath(
        Path()
          ..moveTo(3, -58)
          ..lineTo(32, -14)
          ..lineTo(3, -14)
          ..close(),
        Paint()..color = Colors.white70,
      );
      c.drawPath(
        Path()
          ..moveTo(-32, -10)
          ..lineTo(40, -10)
          ..lineTo(30, 1)
          ..lineTo(-24, 1)
          ..close(),
        p,
      );
    } else if (city == 3) {
      for (int k = -2; k <= 2; k++) {
        tower(k * 19.0 - 9, 31, 18);
        c.drawPath(
          Path()
            ..moveTo(k * 19.0 - 9, -31)
            ..relativeLineTo(9, -17)
            ..relativeLineTo(9, 17)
            ..close(),
          p,
        );
        c.drawCircle(Offset(k * 19.0, -23), 3, Paint()..color = gold);
      }
    } else if (city == 4) {
      tower(-29, 25, 58);
      c.drawCircle(const Offset(0, -26), 21, p);
      tower(-3, 61, 6);
      for (int k = -2; k <= 2; k++)
        c.drawRect(
          Rect.fromLTWH(k * 10.0 - 2, -18, 4, 18),
          Paint()..color = ink,
        );
    } else {
      for (int k = 0; k < 4; k++) {
        final h = [36.0, 56.0, 70.0, 43.0][k];
        tower(k * 18.0 - 36, h, 16);
        for (double j = 8; j < h; j += 7)
          c.drawLine(
            Offset(k * 18.0 - 34, -j),
            Offset(k * 18.0 - 22, -j),
            Paint()..color = ink,
          );
      }
    }
    c.restore();
    final path = Path()
      ..moveTo(12, h - 16)
      ..cubicTo(w * .33, h - 64, w * .66, h + 12, w - 12, h - 30);
    final m = path.computeMetrics().first;
    c.drawPath(
      path,
      p
        ..color = Colors.white38
        ..style = PaintingStyle.stroke
        ..strokeWidth = 3,
    );
    c.drawPath(m.extractPath(0, m.length * t), p..color = ink);
    for (int i = 0; i <= 3; i++) {
      final pos = m.getTangentForOffset(m.length * i / 3)!.position;
      c.drawCircle(
        pos,
        5,
        p
          ..style = PaintingStyle.fill
          ..color = i / 3 <= t ? ink : Colors.white54,
      );
    }
    c.drawCircle(
      m.getTangentForOffset(m.length * t)!.position,
      8,
      p..color = Colors.white,
    );
  }

  @override
  bool shouldRepaint(Skyline old) =>
      old.city != city || old.t != t || old.ink != ink;
}

extension Adventure on _Quest {
  int get progress => db['story'] ?? 0;
  Widget panorama(int i) {
    final w = worlds[i], color = Color(w.$6);
    return ClipRRect(
      borderRadius: BorderRadius.circular(19),
      child: Container(
        height: 134,
        decoration: BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [const Color(0xff101b31), color],
          ),
        ),
        child: Stack(
          fit: StackFit.expand,
          children: [
            TweenAnimationBuilder<double>(
              key: ValueKey('$i/$progress'),
              tween: Tween(
                begin: 0,
                end: ((progress - i * 4) / 3).clamp(0, 1).toDouble(),
              ),
              duration: Duration(milliseconds: moving ? 1250 : 0),
              curve: Curves.easeOutCubic,
              builder: (_, t, _) => CustomPaint(painter: Skyline(i, t, color)),
            ),
            TweenAnimationBuilder<double>(
              key: ValueKey('flight-$scene-$phase'),
              duration: Duration(milliseconds: moving ? 2800 : 0),
              tween: Tween(begin: 0, end: 1),
              curve: Curves.easeOutCubic,
              builder: (_, v, _) => Align(
                alignment: Alignment(-1 + 1.7 * v, -.35 - .26 * v),
                child: const Icon(
                  Icons.flight_takeoff,
                  size: 20,
                  color: Colors.white70,
                ),
              ),
            ),
            Positioned(left: 12, top: 10, child: tag('${w.$3}   /   ${w.$2}')),
            Positioned(
              right: 4,
              top: 2,
              child: IconButton(
                tooltip: 'Find a souvenir',
                icon: Icon(
                  w.$5,
                  color: db['loot$i'] == true ? gold : Colors.white70,
                ),
                onPressed: () {
                  if (progress <= 4 * i) {
                    msg('Finish the opening scene first.');
                    return;
                  }
                  db['loot$i'] = true;
                  db['gear'] = i;
                  save();
                  refresh();
                  msg('Souvenir equipped · ${w.$1}');
                },
              ),
            ),
          ],
        ),
      ),
    );
  }

  List<Widget> hub() {
    final i = math.min(5, progress ~/ 4), w = worlds[i];
    return [
      glass([
        tag('Adventure   /   $progress of 24'),
        title(w.$1),
        panorama(i),
        button(
          progress == 24
              ? 'Replay worlds'
              : 'Continue · ${scenes[progress][0]}',
          () => progress == 24 ? go('Worlds') : startStory(progress),
          true,
        ),
        button('Explore all six worlds', () => go('Worlds')),
      ], bright: true),
      row(
        Icons.calendar_month,
        '60 days to A2',
        db['plan'] == null
            ? 'Build your schedule'
            : 'Day $planDay · ${planTheme(planDay)}',
        () => go('Plan'),
      ),
      row(
        Icons.emoji_events_outlined,
        'Season league',
        joined
            ? '$seasonPoints season points'
            : 'Compete with simulated rivals',
        () => go('League'),
      ),
    ];
  }

  List<Widget> worldView() => [
    title('Reise durch Deutschland'),
    text(
      'Each stop opens after the previous one. Look for souvenirs in the skyline. Replay to practise without earning duplicate XP.',
      15,
      sub,
    ),
    for (int i = 0; i < 6; i++)
      glass([
        title(worlds[i].$1),
        text(worlds[i].$4),
        panorama(i),
        for (int j = i * 4; j < i * 4 + 4; j++)
          row(
            j < progress
                ? Icons.check_circle
                : j == progress
                ? Icons.play_circle
                : Icons.lock,
            scenes[j][0],
            j % 4 == 3 ? 'Final encounter' : 'Scene ${j % 4 + 1}',
            () => startStory(j),
          ),
      ]),
  ];
  void startStory(int n) {
    if (n > progress) {
      msg('Finish ${scenes[progress][0]} first.');
      return;
    }
    scene = n;
    phase = 0;
    strikes = 0;
    flip = math.Random().nextBool();
    go('Scene');
  }

  List<Widget> episode() {
    final s = scenes[scene], i = scene ~/ 4, w = worlds[i];
    return [
      tag('${w.$1}   /   ${scene % 4 + 1} of 4'),
      title(s[0]),
      panorama(i),
      glass([
        text(w.$2, 15, gold),
        text(w.$4, 18),
        if (phase == 0) ...[
          button('Listen to the clue', () => tts.speak(s[1]), true),
          if (cover)
            text(s[1])
          else
            button('Reveal transcript', () {
              cover = true;
              refresh();
            }),
          for (final n in flip ? [3, 2] : [2, 3])
            button(s[n], () {
              if (n == 2) {
                phase = 1;
                hint = '';
              } else {
                strikes++;
                hint = 'That changes the meaning. Listen for the key detail.';
                cover = true;
              }
              refresh();
            }),
        ] else if (phase == 1) ...[
          text(s[1]),
          text(s[2], 16, mint),
          if (scene % 4 == 3) ...[
            tag('Final encounter · rebuild the sentence'),
            text(finales[i][0], 19),
          ] else
            text(s[4], 21),
          input(
            scene % 4 == 3 ? 'Full German sentence' : 'Missing German word',
          ),
          button('Submit', () {
            final targets = scene % 4 == 3 ? finales[i].sublist(1, 3) : [s[5]];
            if (!targets.map(norm).contains(norm(field.text.trim()))) {
              strikes++;
              hint = strikes >= 2
                  ? 'Hint · ${targets.first}'
                  : 'Check the form and try again.';
              refresh();
              return;
            }
            hint = '';
            field.clear();
            phase = 2;
            points = scene == progress ? (scene % 4 == 3 ? 90 : 35) : 0;
            if (points > 0) {
              db['story'] = progress + 1;
              db['xp'] = xp + points;
              db['count'] = count + 1;
              recordDay('Story', true, 2);
              history.insert(0, '${w.$3} · ${s[0]} · $strikes retries');
              save();
            }
            refresh();
          }, true),
        ] else ...[
          rewardView(),
          text(s[6], 18, mint),
          if (scene % 4 == 3) ...[
            if (db['ending$i'] == null)
              for (int k = 0; k < 2; k++)
                button(finales[i][3 + k], () {
                  db['ending$i'] = k;
                  save();
                  refresh();
                })
            else
              text(finales[i][5 + (db['ending$i'] as int)], 17, gold),
          ],
          button('Listen to the ending', () => tts.speak(s[6])),
          button(
            locked
                ? 'Required assessment'
                : scene % 4 == 3
                ? 'World complete · map'
                : 'Next scene',
            () {
              if (locked) {
                go('Checkpoint');
              } else if (scene % 4 == 3) {
                go('Worlds');
              } else {
                startStory(scene + 1);
              }
            },
            true,
          ),
        ],
        if (hint.isNotEmpty) text(hint, 16, gold),
      ]),
    ];
  }

  String get season => dayAt().substring(0, 7);
  Map get seasons => db['seasons'] ??= {};
  bool get joined => seasons[season] != null;
  int get seasonPoints => seasons[season]?['points'] ?? 0;
  void earnSeason(String type, bool ok, int n) {
    if (!joined || !ok || seasons[season]['paused'] == true) return;
    final entry = seasons[season], today = dayAt();
    final tasks = entry[today] ??= {};
    if (tasks[type] != null) return;
    tasks[type] = true;
    entry['points'] =
        seasonPoints + 10 + math.min(n, 10) * 2 + (tasks.length == 3 ? 30 : 0);
  }

  List<Widget> league() {
    final d = DateTime.now(), days = DateTime(d.year, d.month + 1, 0).day;
    final names = ['Mira', 'Tarek', 'Lotte', 'Theo', 'Lukas', 'Ines', 'Finn'];
    final board = [
      ('You', seasonPoints),
      for (int i = 0; i < 7; i++)
        (
          names[i],
          (d.day - 1) * (8 + i * 6) +
              math.Random(d.year * 10000 + d.month * 100 + d.day + i)
                  .nextInt(9 + i * 6),
        ),
    ]..sort((a, b) => b.$2.compareTo(a.$2));
    final place = board.indexWhere((v) => v.$1 == 'You') + 1;
    return [
      tag('Monthly league   /   $season'),
      title(
        ['Winterpokal', 'Frühlingscup', 'Sommerliga', 'Herbstpokal'][d.month %
            12 ~/
            3],
      ),
      text(
        'Optional solo competition with simulated rivals. Scores stay in your profile. A new board opens each month.',
      ),
      if (!joined)
        button('Join this season', () {
          seasons[season] = <String, dynamic>{'points': 0};
          save();
          refresh();
        }, true)
      else ...[
        glass([
          title('#$place   ·   $seasonPoints pts'),
          text(
            '${days - d.day} days after today · ${seasonPoints >= 900
                ? "Gold"
                : seasonPoints >= 450
                ? "Silver"
                : seasonPoints >= 150
                ? "Bronze"
                : "Rookie"}',
          ),
          meter(math.min(1, seasonPoints / 900), gold),
          text('Bronze 150   /   Silver 450   /   Gold 900', 14, gold),
          text(
            'First win per activity each day earns 10 points plus 2 per correct answer up to 10. Win three different activities for 30 bonus points.',
          ),
          text(
            'Today · ${(seasons[season][dayAt()] ?? {}).length} activities',
            16,
            mint,
          ),
        ]),
        for (final b in board)
          glass([
            Row(
              children: [
                Icon(
                  b.$1 == 'You' && db['gear'] != null
                      ? worlds[db['gear']].$5
                      : Icons.star_outline,
                  color: b.$1 == 'You' ? gold : sub,
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: text(
                    b.$1 == 'You' ? 'You' : '${b.$1} · simulated',
                    16,
                    b.$1 == 'You' ? mint : sub,
                  ),
                ),
                text('${b.$2} pts'),
              ],
            ),
            meter(
              b.$2 / math.max(1, board.first.$2),
              b.$1 == 'You' ? mint : sub,
            ),
          ]),
      ],
      if (joined)
        SwitchListTile(
          title: const Text('Earn season points'),
          value: seasons[season]['paused'] != true,
          onChanged: (on) {
            seasons[season]['paused'] = !on;
            save();
            refresh();
          },
        ),
      for (final k in seasons.keys.where((k) => k != season))
        text('$k   /   ${seasons[k]["points"]} points'),
    ];
  }

  Map get plan => db['plan'] ?? {};
  int get planDay {
    if (plan.isEmpty) return 1;
    final date = DateTime.parse('${plan["start"]}T00:00:00Z');
    return (DateTime.parse('${dayAt()}T00:00:00Z').difference(date).inDays + 1)
        .clamp(1, 60);
  }

  String planTheme(int day) => const [
    'Greetings & routines',
    'Shopping & daily life',
    'Directions & appointments',
    'A1 practice exams',
    'Travel & past events',
    'Descriptions & opinions',
    'A2 module training',
    'Exam simulations',
    'Rest & final review',
  ][(day - 1) ~/ 7];
  int topic(int day) {
    final order = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
    final week = (day - 1) ~/ 7;
    if (week == 3 || week >= 6 || day % 7 == 0) {
      final pool = List<int>.generate(8, (i) => i + (day > 28 ? 8 : 0))
        ..sort((a, b) => need(b).compareTo(need(a)));
      return pool.first;
    }
    return order[day <= 21 ? (day - 1) * 8 ~/ 21 : 8 + (day - 29) * 8 ~/ 14];
  }

  void planRecord(String type, bool ok) {
    if (plan.isEmpty) return;
    final log = plan['done'] ??= {};
    final d = planDay;
    if (L != (d <= 28 ? 'A1' : 'A2')) return;
    final completed = log['$d'] ??= [];
    final slot = switch (type) {
      'Mock' => 4,
      'Grammar' || 'Checkpoint' => 1,
      'Listening' || 'Listening escape' => 3,
      'Shadowing' => 2,
      'Sentence forge' || 'Exam sprint' => 4,
      'Café am Markt' => 5,
      'Word survivor' || 'Mistake repair' => 0,
      _ => -1,
    };
    if (slot >= 0 && (ok || type == 'Mock') && !completed.contains(slot))
      completed.add(slot);
  }

  List<Widget> planner() {
    final d = planDay,
        sel = preview == 0 ? d : preview,
        level = sel <= 28 ? 'A1' : 'A2',
        id = topic(sel);
    final int minutes = plan['minutes'] ?? budget;
    final Map done = plan['done'] ?? {};
    final missed = math.max(
      0,
      (d - 1) * 6 -
          done.entries
              .where((e) => int.parse(e.key) < d)
              .fold<int>(0, (a, v) => a + (v.value as List).length),
    );
    final focus = plan['focus'] ?? preference;
    final weights = [25, 45, 30, 30, 60, 30];
    weights[focus as int] += 25;
    final scores = [
      for (final skill in ['Lesen', 'Hören']) db[skill] ?? [0, 0],
    ];
    final deficit = scores[1][1] >= 3 && scores[1][0] / scores[1][1] < .7
        ? 3
        : scores[0][1] >= 3 && scores[0][0] / scores[0][1] < .7
        ? 4
        : missed > 0
        ? 0
        : 1;
    weights[deficit] += 20;
    final blocks = [for (int w in weights) (minutes * w / 265).round()];
    blocks[5] += minutes - blocks.reduce((a, b) => a + b);
    final review = sel % 7 == 0 || sel >= 57;
    final exam = (sel >= 22 && sel <= 28 || sel >= 43) && !review;
    final labels = [
      recall.isEmpty ? 'Word survivor' : 'Mistake repair',
      course['grammar'][id]['title'] as String,
      'Shadowing',
      'Listening escape',
      exam
          ? 'Mock exam · form ${(sel - 1) % 25 + 1}'
          : review
          ? 'Exam sprint'
          : 'Sentence forge',
      'Café am Markt',
    ];
    return [
      tag('Intensive   /   60 days'),
      title('Your route to A2'),
      if (plan.isEmpty || editing) ...[
        text(
          'Days 1–28 train A1, then A2 through day 60. Starting a block sets your training level. Review days target your weakest topics.',
        ),
        button('Check my current level · 8 tasks', () => begin(true)),
        glass([
          text('Daily budget · $budget min', 20, mint),
          Slider(
            min: 30,
            max: 300,
            divisions: 27,
            value: budget.toDouble(),
            onChanged: (v) {
              budget = v.round();
              refresh();
            },
          ),
          text('Give extra time to'),
          Wrap(
            spacing: 6,
            children: [
              for (int i = 0; i < 6; i++)
                ChoiceChip(
                  label: Text(
                    [
                      'Recall',
                      'Grammar',
                      'Speaking',
                      'Listening',
                      'Reading & writing',
                      'Conversation',
                    ][i],
                  ),
                  selected: preference == i,
                  onSelected: (_) {
                    preference = i;
                    refresh();
                  },
                ),
            ],
          ),
          text(
            '${(budget * 60 / 60).round()} planned hours. ${budget < 150 ? "Light schedule for an absolute beginner. Consider a longer runway." : "Plan breaks between blocks."} A2 is a target, not a guaranteed outcome.',
          ),
          button(plan.isEmpty ? 'Start today' : 'Save preferences', () {
            db['plan'] = {
              ...plan,
              'start': plan['start'] ?? dayAt(),
              'minutes': budget,
              'focus': preference,
            };
            editing = false;
            save();
            refresh();
          }, true),
        ]),
      ] else ...[
        glass([
          title('Day $sel · $level'),
          text(
            'Extra practice · ${{0: "catch-up recall", 1: "grammar foundation", 3: "listening below 70%", 4: "reading below 70%"}[deficit]}',
            15,
            gold,
          ),
          text(planTheme(sel), 18, mint),
          meter((done['$sel'] ?? []).length / 6, mint),
          text(
            '$minutes min planned · ${(done["$sel"] ?? []).length}/6 activities done',
          ),
          if (missed > 0)
            text(
              'Earlier unfinished blocks · $missed. Prioritize review before new material.',
              14,
              gold,
            ),
          text(
            'Pass the activity to check it off. Minutes are suggested study blocks. Exam timers take priority.',
            14,
            sub,
          ),
          if (sel != d)
            button('Back to today', () {
              preview = 0;
              refresh();
            }),
        ]),
        for (int i = 0; i < 6; i++)
          row(
            (done['$sel'] ?? []).contains(i)
                ? Icons.check_circle
                : Icons.play_circle,
            labels[i],
            '${blocks[i]} min · $level',
            () {
              if (sel != d) {
                msg('Preview only. Train on today’s schedule.');
                return;
              }
              if (locked) {
                go('Checkpoint');
                return;
              }
              db['level'] = level;
              chapter = id;
              save();
              if (i == 1) {
                go('Lesson');
              } else if (i == 4 && exam) {
                choose(papers[(sel - 1) % 25]);
              } else {
                launchGame(labels[i]);
              }
            },
          ),
        title('60-day calendar'),
        Wrap(
          spacing: 5,
          children: [
            for (int k = 1; k <= 60; k++)
              ChoiceChip(
                selected: k == sel,
                label: Text('$k${(done["$k"] ?? []).length == 6 ? " ✓" : ""}'),
                onSelected: (_) {
                  preview = k;
                  refresh();
                },
              ),
          ],
        ),
        button('Adjust study time & focus', () {
          editing = true;
          budget = minutes;
          preference = focus;
          refresh();
        }),
      ],
    ];
  }
}
