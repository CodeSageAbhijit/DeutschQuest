// The generator is deterministic so that attempts survive a refresh and reviews reproduce the same form.
const formats = {
  A1: {
    count: 25,
    order: [1, 0, 2, 3],
    minutes: [25, 20, 20, 15],
    read: [5, 5, 5],
    listen: [6, 4, 5],
    plays: [2, 1, 2],
    prep: 0,
  },
  A2: {
    count: 40,
    order: [0, 1, 2, 3],
    minutes: [30, 30, 30, 15],
    read: [5, 5, 5, 5],
    listen: [5, 5, 5, 5],
    plays: [2, 1, 1, 2],
    prep: 0,
  },
  B1: {
    count: 25,
    order: [0, 1, 2, 3],
    minutes: [65, 40, 60, 15],
    read: [6, 6, 7, 7, 4],
    listen: [10, 5, 7, 8],
    plays: [2, 1, 1, 2],
    prep: 15,
  },
  B2: {
    count: 25,
    order: [0, 1, 2, 3],
    minutes: [65, 40, 75, 15],
    read: [9, 6, 6, 6, 3],
    listen: [10, 6, 6, 8],
    plays: [1, 2, 1, 2],
    prep: 15,
  },
};
const modulesDE = ["Lesen", "Hören", "Schreiben", "Sprechen"];
const topics =
  `Fotografie|die Kamera|Fotos im Park machen|Bildrechte im Internet|Fotos teilen|die Privatsphäre schützen
Radfahren|der Helm|am Fluss entlangfahren|autofreie Innenstädte|Staus vermeiden|Lieferverkehr ermöglichen
Kochen|die Schürze|eine Suppe kochen|regionale Ernährung|Transportwege verkürzen|Preise niedrig halten
Wandern|die Karte|auf einen Berg steigen|Tourismus in den Alpen|Arbeitsplätze schaffen|die Natur schützen
Musik|die Gitarre|ein Lied aufnehmen|kostenlose Konzerte|Kultur zugänglich machen|Künstler fair bezahlen
Gartenarbeit|die Schaufel|Gemüse pflanzen|öffentliche Stadtgärten|Nachbarn zusammenbringen|Wohnraum schaffen
Schwimmen|die Badehose|im See schwimmen|kostenlose Schwimmbäder|Kindern Bewegung ermöglichen|Energiekosten decken
Theater|das Kostüm|eine Szene spielen|Kulturförderung|junge Talente fördern|öffentliche Ausgaben begrenzen
Lesen|das Buch|eine Geschichte lesen|digitale Bibliotheken|Wissen verbreiten|Urheberrechte beachten
Computer|der Laptop|eine Webseite gestalten|künstliche Intelligenz am Arbeitsplatz|Routineaufgaben vereinfachen|persönliche Daten schützen
Nähen|die Schere|eine Tasche nähen|nachhaltige Mode|Abfall reduzieren|Kleidung bezahlbar machen
Malen|der Pinsel|ein Bild malen|Kunst im öffentlichen Raum|Plätze verschönern|historische Gebäude erhalten
Sprachen|das Wörterbuch|deutsche Dialoge üben|Fremdsprachen im Kindergarten|Sprachgefühl entwickeln|Kinder vor Überforderung schützen
Reisen|der Rucksack|eine Reise planen|Billigflüge|Reisen ermöglichen|Emissionen senken
Tanzen|die Tanzschuhe|einen Walzer lernen|Sport in der Schule|die Gesundheit verbessern|Leistungsdruck abbauen
Presse|das Mikrofon|ein Interview führen|soziale Medien als Nachrichtenquelle|Meldungen schnell verbreiten|Informationen überprüfen
Handwerk|der Hammer|ein Regal bauen|Reparatur statt Neukauf|Rohstoffe sparen|Sicherheit gewährleisten
Sport|der Ball|ein Turnier organisieren|Leistungssport für Kinder|Disziplin fördern|Freizeit sichern
Film|das Stativ|einen Kurzfilm drehen|Streamingdienste|Filme flexibel anbieten|lokale Kinos erhalten
Backen|das Mehl|einen Kuchen backen|Lebensmittelverschwendung|Reste verwerten|Hygienevorschriften einhalten
Büroarbeit|der Kalender|einen Zeitplan erstellen|die Viertagewoche|Stress abbauen|Kunden zuverlässig betreuen
Mobilität|die Fahrkarte|den Fahrplan lesen|kostenloser Nahverkehr|Autofahrten reduzieren|den Betrieb finanzieren
Wohnen|der Schlüssel|eine Wohnung besichtigen|steigende Mieten|Mieter schützen|neue Wohnungen finanzieren
Einkaufen|der Einkaufszettel|Preise vergleichen|Onlinehandel|Zeit sparen|lokale Geschäfte unterstützen
Umwelt|die Trinkflasche|Müll sammeln|Plastikverpackungen|Verpackungsmüll reduzieren|Lebensmittel frisch halten
Studium|das Heft|eine Präsentation vorbereiten|Onlinevorlesungen|flexibel studieren|den persönlichen Austausch erhalten
Gesundheit|die Matte|Yoga machen|Gesundheitsprogramme im Betrieb|Krankheiten vorbeugen|Wahlfreiheit erhalten
Geschichte|der Reiseführer|das Museum besuchen|freier Eintritt in Museen|Bildung fördern|Ausstellungen finanzieren
Tierschutz|die Leine|Hunde ausführen|Haustiere im Büro|das Arbeitsklima verbessern|Allergiker schützen
Klettern|das Seil|in der Halle klettern|Risikosport|Selbstvertrauen entwickeln|Unfälle verhindern
Beruf|die Mappe|ein Gespräch üben|anonyme Bewerbungen|Vorurteile abbauen|Erfahrung sichtbar machen
Natur|das Fernglas|Vögel beobachten|Windkraftanlagen|saubere Energie gewinnen|Lebensräume bewahren
Schreiben|der Stift|einen Brief schreiben|digitale Schulbücher|Material aktualisieren|Bildschirmzeit begrenzen
Camping|das Zelt|am See übernachten|Wildcampen|Freiheit ermöglichen|Wälder schützen
Schach|die Schachuhr|eine Partie spielen|Wettbewerbe an Schulen|Talente entdecken|Chancengleichheit sichern
Zeichnen|der Bleistift|ein Haus zeichnen|moderne Architektur|Flächen effizient nutzen|das Stadtbild bewahren
Medien|das Handy|einen Podcast hören|Handys im Unterricht|Lernangebote nutzen|Ablenkung vermeiden
Sicherheit|die Warnweste|einen Notfall üben|Videoüberwachung|Straftaten aufklären|Freiheitsrechte wahren
Ehrenamt|die Liste|Spenden sammeln|ein soziales Pflichtjahr|Solidarität fördern|freie Berufswahl ermöglichen
Technik|das Ladegerät|ein Gerät testen|die Digitalisierung der Verwaltung|Wartezeiten verkürzen|ältere Menschen einbeziehen`
    .split("\n")
    .map((row) => row.split("|"));
const cities =
  "Berlin Hamburg Dresden Leipzig München Köln Freiburg Bonn Kiel Mainz Bremen Potsdam Erfurt Stuttgart Weimar Nürnberg Kassel Essen Trier Lübeck Rostock Augsburg Hannover Jena Dortmund Aachen Frankfurt Ulm Augsburg Münster Regensburg Mannheim Chemnitz Würzburg Heidelberg Düsseldorf Bochum Saarbrücken Magdeburg Osnabrück".split(
    " ",
  );
const names =
  "Mira Jonas Selma Leon Jana Nora Amir David Marie Clara Ben Paul Aylin Nils Sarah Anton Luca Hanna Emil Emma Felix Julia Anna Timo Lara Oskar Moritz Mia Sophie Karim Laura Jan Rosa Tom Nina Luis Ada Theo Kim Ida".split(
    " ",
  );
const places = [
  "am Bahnhof",
  "vor der Bibliothek",
  "im Rathaus",
  "neben dem Museum",
  "im Stadtpark",
  "an der Universität",
  "vor dem Kino",
  "im Café",
  "an der Brücke",
  "vor der Schule",
  "am Marktplatz",
  "im Jugendzentrum",
];
const daysDE =
  "Montag Dienstag Mittwoch Donnerstag Freitag Samstag Sonntag".split(" ");
const reasons = [
  "der Raum ist zu klein",
  "die Heizung ist kaputt",
  "das Team ist krank",
  "es gibt einen Streik",
  "der Bus fällt aus",
  "die Technik funktioniert nicht",
  "das Dach ist undicht",
  "die Straße ist gesperrt",
];
const via = [
  "per E-Mail",
  "telefonisch",
  "persönlich im Büro",
  "über die Webseite",
  "per Post",
];
function randomEngine(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
function paper(L, n) {
  const spec = formats[L],
    rank = Object.keys(formats).indexOf(L),
    rnd = randomEngine(1298741 + n * 493 + rank * 1193);
  const pick = (a) => a[Math.floor(rnd() * a.length)],
    mix = (a) =>
      a
        .map((v) => [rnd(), v])
        .sort((a, b) => a[0] - b[0])
        .map((v) => v[1]);
  const topic = topics[n - 1],
    city = cities[n - 1],
    speaker = names[n - 1],
    advanced = rank > 1;
  let usedOpinions = new Set(),
    usedInterviews = new Set(),
    usedAds = new Set();
  function scene(k) {
    const [theme, item, action, issue, pro, con] =
      topics[(n - 1 + k * 7 + rank * 3) % 40];
    const [person, other, third] = mix(names),
      [day, oldDay, deadline] = mix(daysDE),
      [site, oldSite, office] = mix(places),
      [method, wrongMethod, otherMethod] = mix(via),
      [reason, wrongReason, anotherReason] = mix(reasons);
    const hour = 9 + Math.floor(rnd() * 9),
      cost = 7 + Math.floor(rnd() * 27),
      capacity = 10 + Math.floor(rnd() * 17),
      town = cities[(n + k * 3 + rank) % 40];
    const rate = cost - 4,
      tag = theme + " in " + town,
      clock = hour + " Uhr";
    const facts = [
      ["Wann beginnt der Kurs?", clock, hour - 1 + " Uhr", hour + 2 + " Uhr"],
      ["Wo ist der neue Treffpunkt?", site, oldSite, office],
      ["An welchem Tag findet der Kurs statt?", day, oldDay, deadline],
      [
        "Was zahlen Erwachsene ohne Rabatt?",
        cost + " Euro",
        rate + " Euro",
        cost + 5 + " Euro",
      ],
      ["Wie meldet man sich an?", method, wrongMethod, otherMethod],
      ["Wer leitet den Kurs?", person, other, third],
      [
        "Was steht auf dem Programm?",
        action,
        ...mix(topics.filter((t) => t[0] !== theme))
          .slice(0, 2)
          .map((t) => t[2]),
      ],
      ["Warum gibt es eine Änderung?", reason, wrongReason, anotherReason],
      [
        "Was muss man mitbringen?",
        item,
        ...mix(topics.filter((t) => t[0] !== theme))
          .slice(0, 2)
          .map((t) => t[1]),
      ],
      [
        "Wie viele Plätze gibt es?",
        String(capacity),
        String(capacity + 4),
        String(capacity - 2),
      ],
      [
        "Was zahlen Studierende?",
        rate + " Euro",
        cost + " Euro",
        rate + 4 + 5 + " Euro",
      ],
      [
        "Bis zu welchem Wochentag ist die Anmeldung möglich?",
        deadline,
        day,
        oldDay,
      ],
    ];
    const info = [
      `Wir starten um ${clock}. Kommt gern eine Stunde früher zum Frühstück.`,
      `Wir treffen uns ${site}. Auf dem alten Flyer steht noch „${oldSite}“.`,
      `Der neue Termin ist am ${day}. Am ${oldDay} haben wir frei.`,
      `Der normale Preis liegt bei ${cost} Euro. Früher waren es ${cost + 5} Euro.`,
      `Bitte melden Sie sich ausschließlich ${method} an. Eine Anfrage ${wrongMethod} reicht nicht.`,
      `${other} organisiert alles. Die Leitung übernimmt diesmal ${person}.`,
      `Wir wollen zusammen ${action}.`,
      `Wir ändern den Plan. Der Grund dafür ist einfach: ${reason}.`,
      `Bitte nicht vergessen: ${item}. Alles andere ist schon da.`,
      `Für die Gruppe gibt es ${capacity} Plätze. Auf der Warteliste stehen vier Personen.`,
      `Studierende zahlen nur ${rate} Euro.`,
      `Die Anmeldefrist endet am ${deadline} um 18 Uhr.`,
    ];
    function choice([ask, answer, ...wrong], binary = false) {
      if (binary) {
        let test = rnd() > 0.5 ? answer : pick(wrong);
        return {
          ask: ask + " – " + test + ".",
          answer: test === answer ? "Richtig" : "Falsch",
          options: ["Richtig", "Falsch"],
        };
      }
      return { ask, answer, options: mix([answer, ...wrong]) };
    }
    function factsBlock(ids, kind, binary = false) {
      let lead =
        kind === "Mail"
          ? `Hallo ${third}, hier sind die Neuigkeiten zum Thema „${tag}“. `
          : `Willkommen zum Thema „${tag}“. `;
      let adapted = [
        `Im Unterschied zum bisherigen Beginn um ${hour - 1} Uhr geht es diesmal eine Stunde später los.`,
        `Falls Sie noch die Wegbeschreibung aus der ersten Nachricht haben, ignorieren Sie diese bitte. Wir erwarten Sie ${site}, nicht ${oldSite}.`,
        `Am ${oldDay} steht der Raum nicht zur Verfügung. Als Ersatztermin haben wir uns auf ${day} geeinigt.`,
        `Der ursprüngliche Beitrag von ${cost + 5} Euro für Erwachsene konnte dank eines Zuschusses um fünf Euro gesenkt werden.`,
        `Wer sich ${wrongMethod} erkundigt, erhält zwar eine Auskunft. Verbindlich anmelden kann man sich dagegen ausschließlich ${method}.`,
        `Obwohl ${other} das Programm zusammengestellt hat, liegt die fachliche Leitung bei ${person}.`,
        info[6],
        info[7],
        info[8],
        `Von den ursprünglich vorgesehenen ${capacity + 4} Plätzen mussten wir aus Sicherheitsgründen vier streichen.`,
        `Wer an einer Hochschule eingeschrieben ist, kann vom regulären Beitrag in Höhe von ${cost} Euro vier Euro abziehen.`,
        `Entscheidend ist, dass die Anmeldung spätestens am ${deadline} eingeht.`,
      ];
      let body = ids.map((i) => (advanced ? adapted[i] : info[i])).join(" ");
      if (advanced)
        body = `Nachdem unser erster Versuch auf wenig Interesse gestoßen war, haben wir uns etwas Neues überlegt. ${body} Sollte es noch Fragen geben, wenden Sie sich bitte direkt an das Team in ${town}. Wir stellen nach der Veranstaltung außerdem die Unterlagen online zur Verfügung.`;
      return {
        label: kind + " · " + tag,
        text: lead + body,
        qs: ids.map((i) => choice(facts[i], binary)),
      };
    }
    function short(i, binary) {
      let alt = (i + 3) % 12;
      let text = info[i] + " " + info[alt];
      if (rank >= 1)
        text = `Hallo, hier ist ${person} aus ${town}. ${text} ${info[(i + 5) % 12]}`;
      return { label: tag, text, qs: [choice(facts[i], binary)] };
    }
    function interview(size) {
      const statements = [
        [
          `Am Anfang wollte ich nur selbst ${action}. Später habe ich gemerkt, dass andere dabei Unterstützung brauchen.`,
          "Was war der ursprüngliche Antrieb?",
          "ein eigenes Interesse",
          "ein Auftrag der Stadt",
          "ein Nebenverdienst",
        ],
        [
          `Von der Idee, Gebühren zu erhöhen, haben wir Abstand genommen. Um die Ausgaben zu decken, arbeiten wir jetzt mit einem Verein zusammen.`,
          "Wie wurde das Finanzierungsproblem gelöst?",
          "durch eine Kooperation",
          "durch höhere Beiträge",
          "durch eine neue Steuer",
        ],
        [
          `Die vielen Anmeldungen waren erfreulich. Womit ich allerdings nicht gerechnet hatte, war der Aufwand für die Betreuung nach Ende des Kurses.`,
          "Was hat die Leitung überrascht?",
          "die Arbeit im Anschluss",
          "die fehlende Nachfrage",
          "die hohen Reisekosten",
        ],
        [
          `Wir hätten problemlos Werbung schalten können. Entscheidend waren letztlich die Empfehlungen ehemaliger Teilnehmer.`,
          "Wie wurden die meisten Interessierten erreicht?",
          "durch persönliche Kontakte",
          "durch bezahlte Anzeigen",
          "durch Radiointerviews",
        ],
        [
          `Die Zahl der Anmeldungen allein sagt wenig aus. Für uns zählt, ob das Gelernte nach Monaten noch angewandt wird.`,
          "Woran misst das Team den Erfolg?",
          "am langfristigen Nutzen",
          "am Umsatz",
          "an der Gruppengröße",
        ],
        [
          `Wir haben den Vorschlag, nur online zu arbeiten, verworfen. Die Übungen finden vor Ort statt, während die Einführung künftig als Video verfügbar sein wird.`,
          "Was ist für die Zukunft geplant?",
          "eine Kombination beider Formate",
          "ausschließlich Präsenzunterricht",
          "reiner Fernunterricht",
        ],
        [
          `Kritik kam ausgerechnet von denjenigen, die seit Jahren mitmachen. Die Neulinge kamen mit dem geänderten Ablauf sofort zurecht.`,
          "Wer äußerte Bedenken?",
          "die erfahrene Gruppe",
          "die neuen Mitglieder",
          "die Geldgeber",
        ],
        [
          `Das Team wollte sofort expandieren. Ich habe darauf bestanden, zunächst zu prüfen, was hier in ${town} überhaupt funktioniert.`,
          "Was hat vorerst Vorrang?",
          "die Auswertung vor Ort",
          "ein zweiter Standort",
          "die Suche nach Investoren",
        ],
        [
          `Ehrenamtliche haben die Räume renoviert. Eine Firma wäre günstiger gewesen, doch so entstand schon vor Beginn ein Gemeinschaftsgefühl.`,
          "Welchen Vorteil hatte der Umbau?",
          "Er stärkte den Zusammenhalt.",
          "Er sparte Geld.",
          "Er verkürzte die Bauzeit.",
        ],
        [
          `Unsere Broschüre gibt es weiterhin gedruckt, weil wir auch Menschen erreichen möchten, die keinen Internetzugang haben.`,
          "Warum wird weiter gedruckt?",
          "um niemanden auszuschließen",
          "wegen eines Vertrags",
          "auf Wunsch der Presse",
        ],
        [
          `Vorher haben wir alle in derselben Gruppe unterrichtet. Mittlerweile entscheidet ein Gespräch über die passende Einstiegsstufe.`,
          "Was ist heute anders?",
          "Die Vorkenntnisse werden berücksichtigt.",
          "Alle starten gemeinsam.",
          "Es gibt eine schriftliche Prüfung.",
        ],
        [
          `Ich kann mir vorstellen, auch am Sonntag zu öffnen, vorausgesetzt, es melden sich genug Freiwillige.`,
          "Wovon hängt die Öffnung am Sonntag ab?",
          "von der Unterstützung durch Helfer",
          "von der Jahreszeit",
          "von der Höhe des Eintritts",
        ],
      ];
      statements.push(
        [
          "Wir erhielten zahlreiche Zuschriften. Statt einer umfangreichen Umfrage führten wir schließlich einige ausführliche Gespräche mit den Verfassern.",
          "Wie holte das Team Rückmeldungen ein?",
          "in Einzelgesprächen",
          "durch einen Fragebogen",
          "über soziale Medien",
        ],
        [
          "Seit der Umstellung müssen sich die Teilnehmer nicht mehr für das ganze Halbjahr festlegen. Gerade Berufstätige nehmen diese Möglichkeit gerne wahr.",
          "Was hat den Zugang erleichtert?",
          "die kürzere Bindung",
          "die Gebührenbefreiung",
          "die Verlegung auf den Abend",
        ],
        [
          "Die Renovierung verzögerte sich. Dass wir trotzdem pünktlich beginnen konnten, verdanken wir einer Schule, die uns kurzfristig ihren Saal überließ.",
          "Was rettete den Zeitplan?",
          "ein Ersatzraum",
          "eine zusätzliche Finanzhilfe",
          "schnellere Bauarbeiten",
        ],
        [
          "Mit einer größeren Gruppe hätten wir zwar mehr eingenommen, aber kaum noch individuell auf Fragen eingehen können. Daher haben wir die Zahl der Plätze begrenzt.",
          "Warum wurde die Gruppe verkleinert?",
          "für eine intensivere Betreuung",
          "wegen geringer Anmeldezahlen",
          "auf Anweisung der Stadt",
        ],
        [
          "Was die Verwaltung als überflüssig bezeichnete, war für die Eltern entscheidend. Ohne Kinderbetreuung wären viele von ihnen zu Hause geblieben.",
          "Was ermöglichte vielen Eltern die Teilnahme?",
          "ein Angebot für Kinder",
          "ein kostenloser Fahrdienst",
          "ein Zuschuss der Verwaltung",
        ],
        [
          "Die Zertifikate sind nach wie vor gefragt. Dass man hier Menschen aus der Branche kennenlernt, ist laut unserer Befragung aber noch wichtiger.",
          "Was schätzen die Befragten besonders?",
          "berufliche Kontakte",
          "den schriftlichen Nachweis",
          "das hohe Gehalt",
        ],
        [
          "Früher mussten wir Interessierte abweisen, sobald ein Kurs voll war. Jetzt rücken sie automatisch nach, falls jemand absagt.",
          "Welche Neuerung gibt es?",
          "eine Warteliste",
          "eine zweite Gruppe",
          "zusätzliche Kursorte",
        ],
        [
          "Für einen eigenen Bus reicht das Geld nicht. Inzwischen gibt es eine Liste, über die sich die Teilnehmer gegenseitig mitnehmen können.",
          "Was wurde für die Anfahrt eingerichtet?",
          "eine Vermittlung von Fahrgemeinschaften",
          "ein eigener Busdienst",
          "eine Erstattung der Bahnkosten",
        ],
        [
          "Im Nachhinein würde ich den ersten Termin anders gestalten. Damals haben wir so viel erklärt, dass kaum Zeit zum Ausprobieren blieb.",
          "Was würde die Leitung heute ändern?",
          "mehr Praxis ermöglichen",
          "die Einführung verlängern",
          "auf den ersten Termin verzichten",
        ],
        [
          "Die Stadt wollte uns das Material schenken. Wir haben uns stattdessen dafür entschieden, die nötigen Geräte nur bei Bedarf auszuleihen.",
          "Wie beschafft sich das Team die Ausstattung?",
          "durch zeitlich begrenzte Nutzung",
          "durch einen Kauf",
          "durch eine städtische Spende",
        ],
        [
          "Es hieß, die Zusammenarbeit sei beendet. Dabei haben wir lediglich vereinbart, dass die beiden Vereine künftig getrennt abrechnen.",
          "Was ändert sich bei der Zusammenarbeit?",
          "die finanzielle Abwicklung",
          "die Zahl der Partner",
          "der gemeinsame Standort",
        ],
      );
      const selected = mix(
        statements.filter((a) => !usedInterviews.has(a[1])),
      ).slice(0, size);
      selected.forEach((a) => usedInterviews.add(a[1]));
      return {
        label: "Interview · " + tag,
        text:
          `Wir sprechen heute mit ${person} über das Projekt „${theme}“ in ${town}. Wie ist es gelaufen? ` +
          selected.map((a) => a[0]).join(" "),
        qs: selected.map(([, ...fact]) => choice(fact)),
      };
    }
    function views(size, who = false) {
      const authors = mix(names).slice(0, who ? 3 : 4);
      const opinions = [
        [
          "Das Vorhaben überzeugt mich nur, wenn wir gleichzeitig die Kosten im Blick behalten.",
          "Eine finanzielle Bedingung wird genannt.",
        ],
        [
          "Mich stört, dass die Betroffenen erst informiert wurden, als die Entscheidung längst gefallen war.",
          "Die Beteiligung kam zu spät.",
        ],
        [
          "Ein Versuch in zwei Bezirken wäre mir lieber als eine sofortige Einführung im ganzen Land.",
          "Ein begrenzter Test wird vorgeschlagen.",
        ],
        [
          "Über die Vorteile wird viel gesprochen, aber verlässliche Zahlen dazu fehlen bislang.",
          "Die Beweislage wird bezweifelt.",
        ],
        [
          "Ich war zunächst dagegen. Ein Gespräch mit meinen Nachbarn hat mich umgestimmt.",
          "Ein Austausch führte zum Meinungswechsel.",
        ],
        [
          "Wer auf dem Land lebt, hat hier ganz andere Voraussetzungen als in der Großstadt.",
          "Regionale Unterschiede sind wichtig.",
        ],
        [
          "Die jüngere Generation wird die Folgen tragen und sollte daher mitentscheiden.",
          "Junge Menschen sollen Einfluss nehmen.",
        ],
        [
          "Die Ziele teile ich durchaus. Nur der vorgesehene Zeitplan erscheint mir unrealistisch.",
          "Die Frist wird kritisiert.",
        ],
        [
          "Warum sollte jede Gemeinde das Rad neu erfinden? Im Ausland gibt es bereits gute Lösungen.",
          "Erfahrungen anderer Länder könnten helfen.",
        ],
        [
          "Ich bezweifle, dass freiwillige Absprachen ausreichen. Wir brauchen verbindliche Regeln.",
          "Eine gesetzliche Regelung wird befürwortet.",
        ],
        [
          "Eine einmalige Förderung bringt wenig, wenn im nächsten Jahr die Mittel ganz wegfallen.",
          "Eine dauerhafte Finanzierung ist nötig.",
        ],
        [
          "Die Ziele sind klar, doch wer für die Umsetzung verantwortlich ist, bleibt offen.",
          "Die Zuständigkeit ist ungeklärt.",
        ],
        [
          "Würde man die Mittel anders verteilen, kämen auch kleinere Einrichtungen zum Zug.",
          "Kleinere Organisationen sollten mehr profitieren.",
        ],
        [
          "Ich befürchte, dass aus einer Übergangslösung unbemerkt ein Dauerzustand wird.",
          "Eine vorläufige Regelung könnte bleiben.",
        ],
        [
          "Ehe wir das Geld ausgeben, sollten wir uns überlegen, was mit den bisherigen Angeboten geschieht.",
          "Die Folgen für bestehende Projekte sind zu prüfen.",
        ],
        [
          "Was nützt uns das beste Konzept, solange es an Fachkräften mangelt?",
          "Es fehlt qualifiziertes Personal.",
        ],
        [
          "Ein unabhängiger Beirat könnte beurteilen, ob wir auf dem richtigen Weg sind.",
          "Eine externe Bewertung wird angeregt.",
        ],
        [
          "Die Regelung würde ausgerechnet diejenigen zusätzlich belasten, die ohnehin kaum über die Runden kommen.",
          "Menschen mit wenig Geld wären besonders betroffen.",
        ],
        [
          "Bei der ersten Hürde gleich aufzugeben, halte ich für verfrüht.",
          "Trotz Problemen sollte man weitermachen.",
        ],
        [
          "Wir sollten die Ergebnisse jedes Jahr veröffentlichen, auch wenn sie uns unangenehm sind.",
          "Regelmäßige öffentliche Berichte sind erwünscht.",
        ],
        [
          "Mir fehlt eine Erklärung, die auch Menschen ohne Fachkenntnisse verstehen können.",
          "Die Informationen sollten verständlicher sein.",
        ],
      ];
      let selection = mix(
        opinions.filter((o) => !usedOpinions.has(o[0])),
      ).slice(0, size);
      selection.forEach((o) => usedOpinions.add(o[0]));
      let lines = selection.map(([text, ask], i) => ({
        text,
        ask,
        author: authors[i % authors.length],
      }));
      return {
        label: "Standpunkte · " + issue,
        text:
          `Diskussion zum Thema „${issue}“. Wie können wir ${pro} und zugleich ${con}?\n\n` +
          authors
            .map(
              (a) =>
                a +
                ": " +
                lines
                  .filter((l) => l.author === a)
                  .map((l) => l.text)
                  .join(" "),
            )
            .join("\n\n"),
        qs: mix(lines).map((l) => ({
          ask: "Wer meint das? " + l.ask,
          answer: l.author,
          options: authors,
        })),
      };
    }
    function match(count) {
      const entries = mix(
        topics.filter((row) => row[0] !== theme && !usedAds.has(row[0])),
      ).slice(0, count + 2);
      entries.forEach((row) => usedAds.add(row[0]));
      return {
        label: "Anzeigen · " + town,
        text: entries
          .map(
            ([name, item, action], i) =>
              String.fromCharCode(65 + i) +
              " · " +
              name +
              " – Gemeinsam in " +
              town +
              ": Wir möchten " +
              action +
              ". Bitte mitbringen: " +
              item +
              ".",
          )
          .join("\n\n"),
        qs: mix(entries)
          .slice(0, count)
          .map(([name, item, action]) => ({
            ask:
              (L === "A1"
                ? "Sie möchten " + action + "."
                : interests[topics.findIndex((row) => row[0] === name)]) +
              " Welche Anzeige passt?",
            answer: String.fromCharCode(
              65 + entries.findIndex((e) => e[0] === name),
            ),
            options: entries.map((_, i) => String.fromCharCode(65 + i)),
          })),
      };
    }
    function gaps() {
      const rows = [
        [
          "Die Stadt möchte das Angebot erweitern,",
          "obwohl die Finanzierung noch unklar ist.",
          "deshalb die Finanzierung noch unklar ist.",
          "trotz die Finanzierung noch unklar ist.",
        ],
        [
          "Viele sind bereit,",
          "sich ehrenamtlich zu engagieren.",
          "dass sie sich ehrenamtlich engagieren zu.",
          "sich engagieren ehrenamtlich.",
        ],
        [
          "Die Leitung weiß noch nicht,",
          "ob der Plan aufgeht.",
          "ob geht der Plan auf.",
          "denn der Plan aufgeht.",
        ],
        [
          "Die Räume,",
          "in denen der Kurs stattfindet, sind barrierefrei.",
          "in die der Kurs stattfindet, sind barrierefrei.",
          "in deren der Kurs stattfindet, sind barrierefrei.",
        ],
        [
          "Je länger die Debatte dauert,",
          "desto schwerer wird die Entscheidung.",
          "desto die Entscheidung schwerer wird.",
          "um die Entscheidung schwerer zu werden.",
        ],
        [
          "Ein Kompromiss wäre möglich,",
          "wenn alle Beteiligten nachgeben würden.",
          "wenn würden alle Beteiligten nachgeben.",
          "wegen alle Beteiligten nachgeben würden.",
        ],
        [
          "Die neuen Angebote sollen",
          "bis Ende Mai veröffentlicht werden.",
          "bis Ende Mai veröffentlichen worden.",
          "bis Ende Mai veröffentlicht geworden.",
        ],
        [
          "Das Team besteht darauf,",
          "dass alle eine Stimme haben.",
          "zu alle eine Stimme haben.",
          "dass haben alle eine Stimme.",
        ],
        [
          "Es wurden Räume angemietet,",
          "damit mehr Menschen teilnehmen können.",
          "um mehr Menschen teilnehmen können.",
          "damit können mehr Menschen teilnehmen.",
        ],
      ];
      const list = mix(rows).slice(0, 6);
      return {
        label: "Text ergänzen · " + issue,
        text:
          `In ${town} wird über das Projekt „${theme}“ diskutiert. ` +
          list.map(([s], i) => s + " [" + (i + 1) + "] …").join(" "),
        qs: list.map(([s, ...options], i) =>
          choice(["Lücke " + (i + 1) + " · " + s, ...options]),
        ),
      };
    }
    return {
      factsBlock,
      short,
      interview,
      views,
      match,
      gaps,
      info,
      facts,
      choice,
      tag,
      person,
      day,
      site,
      clock,
      theme,
      action,
      issue,
      pro,
      con,
      town,
    };
  }
  function group(part, count, listening) {
    let k = part + 1 + (listening ? 13 : 0),
      a = scene(k),
      one = (b) => [b],
      ids = mix([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]).slice(0, count);
    if (!listening) {
      if (L === "A1" && part === 0)
        return [
          a.factsBlock(ids.slice(0, 3), "Mail", true),
          scene(k + 5).factsBlock(ids.slice(3), "Mail", true),
        ];
      if (
        (L === "A1" && part === 1) ||
        (L === "A2" && [1, 3].includes(part)) ||
        (L === "B1" && part === 2)
      )
        return one(a.match(count));
      if (L === "A1") return ids.map((id, i) => scene(k + i).short(id, true));
      if (L === "B2" && part === 1) return one(a.gaps());
      if ((L === "B2" && [0, 3].includes(part)) || (L === "B1" && part === 3))
        return one(a.views(count));
      if (advanced && part === 1)
        return [a.interview(3), scene(k + 8).interview(3)];
      if (advanced && part === 2) return one(a.interview(count));
      return one(
        a.factsBlock(
          ids,
          part === 0 ? "Bericht" : "Mail",
          L === "B1" && part === 0,
        ),
      );
    }
    if (L === "A1" || (L === "A2" && [0, 2].includes(part)))
      return ids.map((id, i) =>
        scene(k + i + part * 4).short(id, L === "A1" && part === 1),
      );
    if (L === "A2")
      return one(
        a.factsBlock(ids, part === 1 ? "Gespräch" : "Interview", part === 3),
      );
    if (part === 0)
      return Array.from({ length: 5 }, (_, i) => {
        let b = scene(21 + i),
          pair = ids.slice(i * 2, i * 2 + 2),
          block = b.factsBlock(pair, "Ansage");
        block.qs[0] = b.choice(b.facts[pair[0]], true);
        return block;
      });
    if ((L === "B1" && part === 3) || (L === "B2" && part === 2))
      return one(a.views(count, true));
    if (L === "B1" && part === 2)
      return one(a.factsBlock(ids, "Gespräch", true));
    return one(a.interview(count));
  }
  function sections(isAudio) {
    return (isAudio ? spec.listen : spec.read).flatMap((count, part) =>
      group(part, count, isAudio).map((b) => ({
        ...b,
        part: part + 1,
        plays: isAudio ? spec.plays[part] : 0,
      })),
    );
  }
  const [theme, item, activity, issue, pro, con] = topic,
    meet = scene(31);
  const prompt = (label, text, words = "") => ({ label, text, words, qs: [] });
  const plan = `Planen Sie gemeinsam einen Tag zum Thema „${theme}“ in ${city}. Einigen Sie sich auf Zeit, Ort, Aufgaben und Kosten. Ihr Gegenüber kann erst ab 14 Uhr. Machen Sie einen Gegenvorschlag.`;
  const talk = `Halten Sie einen kurzen Vortrag über „${issue}“. Beschreiben Sie eigene Erfahrungen, die Situation in Ihrem Land und verschiedene Möglichkeiten. Bewerten Sie Vor- und Nachteile und begründen Sie Ihre Position.`;
  const write = [
    [
      prompt(
        "Formular",
        `Melden Sie ${speaker} Fischer aus ${city} für den Kurs „${theme}“ an. Der Termin ist am ${meet.day} um ${meet.clock}. Tragen Sie die fünf Angaben ein.`,
      ),
      prompt(
        "Nachricht",
        `Sie möchten mit ${speaker} in ${city} ${activity}. Schreiben Sie warum, wann und wo Sie sich treffen möchten. Denken Sie an Anrede und Gruß.`,
        "ca. 30",
      ),
    ],
    [
      prompt(
        "SMS",
        `Sie haben mit ${speaker} einen Termin zum Thema „${theme}“. Sie kommen zu spät. Entschuldigen Sie sich, erklären Sie den Grund und schlagen Sie eine neue Uhrzeit vor.`,
        "20–30",
      ),
      prompt(
        "E-Mail",
        `Sie möchten beim Verein in ${city} ${activity}. Schreiben Sie Frau Berger. Fragen Sie nach Terminen und Kosten und erklären Sie, welche Erfahrung Sie haben.`,
        "30–40",
      ),
    ],
    [
      prompt(
        "Persönliche E-Mail",
        `Sie waren in ${city} beim Workshop „${theme}“. Berichten Sie ${speaker} davon. Was war besonders gelungen? Begründen Sie Ihre Meinung und schlagen Sie ein Treffen vor.`,
        "ca. 80",
      ),
      prompt(
        "Diskussionsbeitrag",
        `„${issue}“: Im Forum schreibt jemand, man müsse vor allem ${pro}. Nehmen Sie Stellung und geben Sie ein Beispiel.`,
        "ca. 80",
      ),
      prompt(
        "Formelle E-Mail",
        `Sie können am ${meet.day} nicht zum Gespräch über „${theme}“ kommen. Entschuldigen Sie sich bei Herrn Klein und erklären Sie den Grund.`,
        "ca. 40",
      ),
    ],
    [
      prompt(
        "Forumsbeitrag",
        `Diskutieren Sie „${issue}“. Äußern Sie Ihre Meinung, begründen Sie die aktuelle Entwicklung, nennen Sie Alternativen und erläutern Sie deren Vorteile. Wie lassen sich beide Ziele vereinbaren: ${pro} und ${con}?`,
        "ca. 150",
      ),
      prompt(
        "Berufliche Nachricht",
        `Ihre Abteilung in ${city} betreut ein Projekt zum Thema „${theme}“. Eine Frist ist gefährdet. Schreiben Sie Ihrer Vorgesetzten Frau Klein. Beschreiben Sie das Problem, bitten Sie um Verständnis, schlagen Sie eine Lösung vor und erklären Sie, welchen Beitrag Sie leisten können.`,
        "ca. 100",
      ),
    ],
  ][rank];
  const speak = [
    [
      prompt(
        "Sich vorstellen",
        "Stellen Sie sich vor. Name, Alter, Land, Wohnort, Sprachen, Beruf und Hobby. Buchstabieren Sie Ihren Namen und nennen Sie eine fiktive Telefonnummer.",
      ),
      prompt(
        "Informationen erfragen",
        `Thema „${theme}“. Fragen Sie nach dem Termin und dem Ort. Antworten Sie dann auf die Frage: Was brauchen Sie dafür?`,
      ),
      prompt(
        "Bitten formulieren",
        `Karte: ${item}. Bitten Sie um diesen Gegenstand. Reagieren Sie auf die Bitte: Können Sie mir bitte helfen?`,
      ),
    ],
    [
      prompt(
        "Fragen stellen",
        `Fragen Sie nach Wohnort, Freizeit, ${theme} und Beruf. Antworten Sie auch selbst.`,
      ),
      prompt(
        "Von sich erzählen",
        `Was machen Sie in Ihrer Freizeit? Sprechen Sie über ${activity}, Freunde, Kosten und Wochenenden.`,
      ),
      prompt("Gemeinsam planen", plan),
    ],
    [
      prompt("Gemeinsam planen", plan),
      prompt("Präsentation", talk),
      prompt(
        "Rückmeldung",
        `Was hat Sie überrascht? Fragen Sie nach einem Beispiel. Antworten Sie anschließend: Wie könnten wir ${con}?`,
      ),
    ],
    [
      prompt(
        "Vortrag",
        talk +
          " Beantworten Sie danach die Frage: Welche Alternative ließe sich am schnellsten umsetzen?",
      ),
      prompt(
        "Diskussion",
        `Sollte die Stadt ${city} mehr Geld für „${theme}“ ausgeben? Ihr Gegenüber hält andere Ausgaben für wichtiger. Reagieren Sie auf diesen Einwand, begründen Sie Ihre Ansicht und fassen Sie das Ergebnis zusammen.`,
      ),
    ],
  ][rank];
  return {
    L,
    n,
    spec,
    theme,
    sections: [sections(false), sections(true), write, speak],
    form: [speaker + " Fischer", city, theme, meet.day, meet.clock],
  };
}

const interests =
  `Ich will lernen, wie ich beim Spaziergang bessere Bilder aufnehme.
Ich suche eine gemeinsame Tour auf zwei Rädern am Wasser.
Ich möchte aus frischem Gemüse etwas Warmes für den Mittag zubereiten.
Ich bin trittsicher und möchte einen Gipfel erreichen.
Ich singe gern und würde mich zum ersten Mal im Studio hören.
Ich suche ein Beet für meine eigenen Tomaten.
Ich möchte im Freien ins Wasser gehen und ein paar Bahnen ziehen.
Ich möchte auf einer Bühne in eine andere Rolle schlüpfen.
Ich suche eine Erzählung für einen ruhigen Nachmittag.
Ich will mein eigenes Angebot im Internet präsentieren.
Ich möchte aus einem alten Stoff etwas herstellen, in dem ich Einkäufe tragen kann.
Ich experimentiere gern mit Farben auf einer Leinwand.
Ich möchte Alltagssituationen mündlich auf Deutsch trainieren.
Ich brauche Hilfe dabei, eine Route für meinen Urlaub zusammenzustellen.
Ich suche einen Kurs für Paare mit Musik im Dreivierteltakt.
Ich würde gern einer bekannten Person Fragen für die Zeitung stellen.
Ich möchte meine Bücher endlich auf selbst gebauten Brettern unterbringen.
Ich will einen sportlichen Wettbewerb für mehrere Mannschaften auf die Beine stellen.
Ich möchte eine kurze Geschichte mit bewegten Bildern erzählen.
Ich will eine süße Überraschung für einen Geburtstag aus dem Ofen holen.
Ich muss die Aufgaben der nächsten Wochen sinnvoll einteilen.
Ich verstehe die Abfahrtszeiten der Busse noch nicht.
Ich möchte vor dem Umzug mehrere Zimmer aus der Nähe sehen.
Ich will herausfinden, in welchem Laden ich am wenigsten bezahle.
Ich möchte helfen, Abfälle aus dem Park zu entfernen.
Ich muss bald vor meiner Seminargruppe sprechen und möchte mich darauf vorbereiten.
Ich möchte mich mit Atemübungen und ruhigen Bewegungen entspannen.
Ich würde gern erfahren, wie die Menschen hier früher gelebt haben.
Ich möchte regelmäßig mit Vierbeinern aus dem Tierheim spazieren gehen.
Ich will an einer künstlichen Wand gesichert nach oben steigen.
Für meine Bewerbung möchte ich typische Fragen und Antworten durchspielen.
Ich interessiere mich für die Tiere, die im Frühling hier nisten.
Ich will eine persönliche Nachricht auf Papier formulieren und mit der Post schicken.
Ich möchte die Nacht draußen am Wasser verbringen.
Ich suche einen Gegner für ein Brettspiel mit König und Dame.
Ich möchte lernen, die Fassade eines Gebäudes mit Linien darzustellen.
Auf dem Weg zur Arbeit würde ich gern eine Folge einer Audioserie ausprobieren.
Ich möchte trainieren, wie man sich bei einem Unfall verhält.
Ich würde gern Geld für eine gemeinnützige Organisation einwerben.
Ich möchte prüfen, ob ein neues elektronisches Produkt richtig funktioniert.`.split(
    "\n",
  );
