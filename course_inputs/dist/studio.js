const pages = {
  Today: ["House", home],
  Journey: ["Map", journey],
  Grammar: ["BookOpen", library],
  Arcade: ["Gamepad2", practice],
  Exams: ["GraduationCap", exams],
  Tutor: ["MessageCircle", tutor],
  Progress: ["Target", progress],
};
const levels = Object.keys(formats);
const norm = (x) =>
  x
    .trim()
    .toLowerCase()
    .replace(/[.!?,„“"–:]/g, "")
    .replace(/\s+/g, " ")
    .replaceAll("ä", "ae")
    .replaceAll("ö", "oe")
    .replaceAll("ü", "ue")
    .replaceAll("ß", "ss");
const chapters = () => grammar.filter((g) => g.level === level);
const prompts = () => chapters().flatMap((g) => g.questions);
const mem = (q) => user.memory[q.id] || { stage: 0, count: 0, hits: 0 };
const allForms = () => [
  ...prompts(),
  ...transfers.filter((q) => grammar[q.chapter].level === level),
];
const due = () =>
  allForms()
    .filter((q) => mem(q).count && mem(q).due <= Date.now())
    .sort((a, b) => mem(a).stage - mem(b).stage);
const solved = (g) => g.questions.filter((q) => mem(q).stage > 0).length;
const focus = () => chapters().find((g) => solved(g) < 6) || chapters()[0];
const route = () => lessons.filter((l) => l.level === level);
const worlds = [
  "Ankunft in Berlin",
  "Der erste Monat",
  "Stadtleben",
  "Das neue Zuhause",
  "Deutschland entdecken",
  "Die nächste Stufe",
];
const world = () =>
  level === "A1"
    ? +(next().i >= 12)
    : level === "A2"
      ? 2 + (next().i >= 42)
      : level === "B1"
        ? 4
        : 5;
const xpRank = () => Math.floor(Math.sqrt(total() / 100)) + 1;
const ranks = ["Reisender", "Entdecker", "Kenner", "Stratege", "Virtuose"];
let drill;
function track(name, ok, L = level) {
  let s = (user.skills[L] ??= {});
  let item = (s[name] ??= [0, 0]);
  item[1]++;
  if (ok) item[0]++;
  save();
}
function nav() {
  topbar.innerHTML = `<div class="nav">${btn('<i class="brand"></i>DeutschQuest', "go('Today')", "logo")}<nav>${Object.entries(
    pages,
  )
    .map(([key, [ico]]) =>
      btn(icon(ico) + key, `go('${key}')`, screen === key ? "on" : ""),
    )
    .join(
      "",
    )}</nav><div class="stats row">${btn(icon("Flame") + streak(), "go('Progress')", "fire")}${btn(icon("Zap") + total() + " XP", "go('Progress')", "gold")}<button aria-label="Settings" class="avatar" onclick="settings()"><i id="syncDot" class="${cloudState.active?'synced':cloudState.paused?'paused':'waiting'}" title="${html(cloudState.state)}"></i>${html(user.name[0].toUpperCase())}</button></div></div>`;
}
const section = (title, action = "", label = "") =>
  `<div class="section between flexwrap"><h2>${title}</h2>${label ? btn(label + icon("ChevronRight"), action, "link") : ""}</div>`;
const glyph = (name, color = 0) =>
  `<span class="glyph c${color}">${icon(name)}</span>`;
const heading = (title, desc) =>
  `<div class="between flexwrap"><h1>${title}</h1>${tabs()}</div><p class="sub">${desc}</p>`;
const rowBtn = (ico, title, description, action, color = 0, extra = "") =>
  btn(
    glyph(ico, color) +
      `<span class="grow">${title}<small>${description}</small></span>${extra}` +
      icon("ChevronRight"),
    action,
    "entry",
  );
function home() {
  let l = next(),
    g = focus(),
    d = today(),
    r = route(),
    n = r.filter((v) => user.done.includes(v.i)).length;
  let active = JSON.parse(localStorage.getItem("dq-mission") || "null");
  if (active && lessons[active.i]?.level === level) l = lessons[active.i];
  let h = new Date().getHours(),
    percent = Math.min(100, Math.floor((d.xp * 100) / user.goal));
  let tasks = [
    ["BookOpen", "Recall 5 grammar forms", d.forms || 0, 5, `train(${g.id})`],
    ["Headphones", "Identify 3 audio clips", d.ears, 3, `start(${l.i},0)`],
    ["Flag", "Complete a mission", d.missions, 1, `start(${l.i})`],
  ];
  if (due().length)
    tasks[0] = [
      "RefreshCw",
      "Recall due forms",
      d.repairs || 0,
      (d.repairs || 0) + Math.min(5, due().length),
      "repair()",
    ];
  if (d.missions && user.trophies[level])
    tasks[2] = ["Trophy", "Master trial", d.trial || 0, 1, "elite()"];
  app.innerHTML = `<div class="welcome between flexwrap"><h1>Guten ${h < 11 ? "Morgen" : h < 18 ? "Tag" : "Abend"}, ${html(user.name)}<span>.</span></h1>${tabs()}</div>
 <div class="dashboard"><div>
 <div class="hero"><div class="vista"></div><div class="cap">${icon("Map")} World 0${world() + 1} <em></em> ${level}</div><h1>${worlds[world()]}</h1><p>Mission ${String(r.indexOf(l) + 1).padStart(2, "0")} &nbsp; / &nbsp; ${l.title}</p>
 ${btn(icon("Play") + (active?.i === l.i ? "Resume mission" : "Start mission"), `start(${l.i})`, "primary")}
 <div class="rail"><div class="between"><span>Mission progress</span><b>${n} / ${r.length}</b></div><div class="steps">${r.map((v) => `<i class="${user.done.includes(v.i) ? "lit" : v === l ? "now" : ""}"></i>`).join("")}</div></div></div>
 ${section("Training ground", "go('Arcade')", "All activities")}
 <div class="tiles">${[
   ["BookOpen", "Grammar", g.title, `study(${g.id})`],
   ["AudioLines", "Dictation", "Write by ear", `start(${l.i},6)`],
   ["Timer", "Exam sprint", "3 minutes", "timed()"],
   ["Trophy", "Boss battle", "8 challenges", "boss()"],
 ]
   .map(([ic, name, desc, a], i) =>
     btn(
       `<span class="design">${icon(ic)}</span><strong>${name}</strong><small>${desc}</small>`,
       a,
       "tile c" + i,
     ),
   )
   .join("")}</div>
 ${section("Up next", "go('Journey')", "Full journey")}
 <div class="stack">${due().length ? rowBtn("RefreshCw", "Review queue", due().length + " due now", "repair()", 3) : ""}${rowBtn("NotebookPen", g.title, "Grammar · 6 written exercises", `study(${g.id})`)}${achievement()}${rowBtn("MessageCircle", "At the café", "Branching conversation · " + level, "scene(0)", 1)}</div></div>
 <aside class="stack">
 <section class="panel"><div class="between"><h2>Daily quests</h2>${btn(icon("Settings"), "settings()", "plain")}</div>
 <div class="daily row"><div class="ring" style="--fill:${percent}%">${icon("Zap")}</div><div><strong>${d.xp} <small>/ ${user.goal} XP</small></strong><small>${percent === 100 ? "Daily goal reached" : "Daily goal · " + percent + "%"}</small></div></div>
 ${tasks.map(([ic, name, a, b, act], i) => btn(glyph(a >= b ? "Check" : ic, i) + `<span class="grow"><span class="between">${name} <small>${Math.min(b, a)}/${b}</small></span>${bar(a, b)}</span>`, act, "quest")).join("")}</section>
 <section class="panel"><div class="between"><h2>This week</h2>${btn("Stats" + icon("ChevronRight"), "go('Progress')", "link")}</div><div class="week">${Array.from(
   { length: 7 },
   (_, i) => {
     let dt = new Date();
     dt.setDate(dt.getDate() + i - 6);
     let xp = user.days[dateKey(i - 6)]?.xp || 0;
     return `<div title="${xp} XP"><div><i style="height:${Math.min(100, (100 * xp) / user.goal)}%"></i></div>${dt.toLocaleDateString("en", { weekday: "narrow" })}</div>`;
   },
 ).join("")}</div>
 <div class="between"><span class="row fire">${icon("Flame")} ${streak()} day streak</span><small>Last 7 days</small></div></section>
 ${rowBtn("CalendarDays", "A2 in 60 days", (user.minutes || 220) + " min daily · View plan", "plan()", 2)}
 ${btn(icon("Shuffle") + "Switch it up", "surprise()", "soft")}</aside></div>`;
}
function journey() {
  app.innerHTML = `<div class="page">${heading("Journey", "Pass each mission with at least five correct answers, including the final dictation.")}<div class="route stack">${transit()}${route()
    .map(
      (l, i) =>
        (i === 0 || [12, 42].includes(l.i)
          ? `<div class="banner"><div class="cap">World 0${[0, 12, 24, 42, 60, 64].indexOf(l.i) + 1}</div><h2>${worlds[[0, 12, 24, 42, 60, 64].indexOf(l.i)]}</h2></div>`
          : "") + entry(l),
    )
    .join(
      "",
    )}${rowBtn("MessageCircle", "Café am Markt", "Choose a path through a conversation", "scene(0)", 1)}${rowBtn("Trophy", "Level boss", "Pass with 7 of 8 · 150 XP", "boss()", 3)}</div></div>`;
}
function table(g, blind = false) {
  return `<div class="scroll"><table class="${blind ? "blind" : ""}">${g.table.map((row, i) => "<tr>" + row.map((v, j) => (i && j ? `<td><button onclick="this.classList.toggle('shown')" aria-label="Reveal or hide"><span>${v}</span></button></td>` : `<th>${v}</th>`)).join("") + "</tr>").join("")}</table></div>`;
}
function library() {
  app.innerHTML = `<div class="page">${heading("Grammar", "Learn the rule, cover the table, then produce the missing forms from memory.")}
 <div class="row flexwrap">${btn(icon("BookMarked") + "Cheat sheets", "sheets()", "primary")}${btn(icon("RotateCcw") + "Review due · " + due().length, "repair()")}${btn(icon("Timer") + "Placement", "placement()")}</div>
 <div class='section stack'>${achievement()}${eliteRow()}</div>${section(level + " lessons")}<div class="stack">${chapters()
   .map((g) =>
     rowBtn(
       solved(g) === 6 ? "Check" : "BookOpen",
       g.title,
       g.table[0].join(" · "),
       `study(${g.id})`,
       0,
       `<b>${solved(g)}/6</b>`,
     ),
   )
   .join(
     "",
   )}${rowBtn("Trophy", "Boss battle", "8 questions without hints", "boss()", 3)}</div></div>`;
}
function sheets() {
  app.innerHTML = `<div class="page stack"><div class="between"><h1>${level} cheat sheets</h1>${btn("Grammar", "go('Grammar')")}</div><div class="row"><input placeholder="Search rules and forms" type="search" aria-label="Filter tables" oninput="filterSheets(this.value)">${btn("Cover answers", "mask(this)")}</div>${chapters()
    .map(
      (g) =>
        `<section class="panel sheet stack"><h2>${g.title}</h2><p>${g.rule}</p>${table(g)}${btn("Test recall", `train(${g.id})`)}</section>`,
    )
    .join("")}<p id="none" hidden>No matching forms at this level.</p></div>`;
  window.scrollTo(0, 0);
}
function filterSheets(v) {
  let found = 0;
  document.querySelectorAll(".sheet").forEach((e) => {
    e.hidden = !norm(e.textContent).includes(norm(v));
    found += !e.hidden;
  });
  $("none").hidden = found > 0;
}
function mask(el) {
  let covered = el.textContent === "Cover answers";
  document
    .querySelectorAll("table")
    .forEach((t) => t.classList.toggle("blind", covered));
  document
    .querySelectorAll("td .shown")
    .forEach((e) => e.classList.remove("shown"));
  el.textContent = covered ? "Show answers" : "Cover answers";
}
function study(id) {
  let g = grammar[id],
    q = g.questions[0],
    example = q.alternatives
      ? "<b>" + q.answer + "</b>"
      : q.text.replace("_____", `<b>${q.answer}</b>`);
  app.innerHTML = `<div class="page stack"><div class="between">${btn(icon("ChevronLeft") + "Grammar", "go('Grammar')", "plain")}<span>${g.level} · ${solved(g)}/6 recalled</span></div><section class="panel stack"><h1>${g.title}</h1><p>${g.rule}</p><div class="sample" lang="de">${example}</div><div class="between flexwrap"><h3>Memory table</h3>${btn("Cover answers", "mask(this)")}</div>${table(g)}<small>Cover the answers and tap any hidden cell to check it.</small>${btn("Test recall" + icon("ChevronRight"), `train(${id})`, "primary")}</section></div>`;
  window.scrollTo(0, 0);
}

function train(id) {
  launch(shuffle(grammar[id].questions), "lesson", 0, id);
}
function repair() {
  let qs = due();
  if (!qs.length)
    return toast("No forms due yet. Try a lesson or a boss battle.");
  launch(qs.slice(0, 12), "repair");
}
const randomForm = (g) => shuffle(g.questions)[0];
function boss() {
  popup(
    level + " · Boss battle",
    `<p>One question from each of the eight grammar lessons. Score at least 7/8 in ${level.startsWith("A") ? 3 : 4} minutes to earn a passport stamp and 150 XP. Check your answers after the clock stops.</p>${btn("Begin battle", "launch(shuffle(chapters().map(randomForm)),'boss',level.startsWith('A')?180:240)", "primary")}`,
  );
}
function placement() {
  popup(
    "Grammar placement",
    `<p>Write four forms at each level. Three correct answers clear a level. The first uncleared level becomes your recommended starting point. Take a four-skill mock before judging exam readiness.</p>${btn("Start placement", "launch(levels.flatMap(L=>shuffle(grammar.filter(g=>g.level===L)).slice(0,4).map(randomForm)),'placement')", "primary")}`,
  );
}
function launch(qs, kind, seconds = 0, id = null) {
  cleanup();
  run = null;
  drill = {
    qs,
    kind,
    id,
    seconds,
    i: 0,
    answers: [],
    xp: 0,
    combo: 0,
    best: 0,
    start: Date.now(),
    end: seconds ? Date.now() + seconds * 1000 : 0,
  };
  if (seconds) timer = setInterval(countdown, 200);
  askForm();
}
function countdown() {
  if (!drill || !drill.end) return;
  let n = Math.ceil((drill.end - Date.now()) / 1000);
  if (n <= 0) return summaryForms();
  if ($("clock")) {
    $("clock").textContent =
      Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
    $("clock").classList.toggle("fire", n < 20);
  }
}
const games = {
  elite: "Master trial",
  forge: "Sentence forge",
  lesson: "Written recall",
  boss: "Boss battle",
  repair: "Mistake repair",
  placement: "Grammar placement",
  survival: "Word survivor",
  article: "Artikel attack",
  cases: "Case detective",
  duel: "Local duel",
  escape: "Listening escape",
};
function askForm() {
  let d = drill,
    q = d.qs[d.i],
    g = grammar[q.chapter],
    blind = ["elite", "boss", "placement", "duel"].includes(d.kind);
  let turn = d.kind === "duel" ? "Player " + (1 + (d.i % 2)) : games[d.kind];
  let ask =
    q.sound != null
      ? speaker(bank[q.sound]) +
        "<p>Write the missing word from the recording.</p>"
      : "";
  app.innerHTML = `<div class="lesson"><div class="between">${btn(icon("X"), "go(screen)", "plain")}${bar(d.i, d.qs.length)}<b>${d.i + 1}/${d.qs.length}</b>${d.end ? '<strong id="clock"></strong>' : ""}</div>${["elite", "boss"].includes(d.kind) ? battleTrack(d) : ""}<div class="panel stack"><div class="between"><span class="cap">${turn}</span>${blind ? "" : `<b class="gold">${icon("Zap")} ${d.combo} combo</b>`}</div>
 <small>${g?.level || level} · ${g?.title || q.rule}</small>${ask}<h2 lang="de">${q.text}</h2>
 <form class="stack" id="response" onsubmit="event.preventDefault();markForm()"><input placeholder="${q.alternatives ? "Complete German sentence" : "Missing German text"}" aria-label="Missing German text" id="typed" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off"><div class="between"><div class="row">${["ä", "ö", "ü", "ß"].map((c) => `<button type="button" class="soft" onclick="insertChar('${c}')">${c}</button>`).join("")}</div><button class="primary">${blind ? "Submit" : "Check"}</button></div></form><div id="feedback" aria-live="polite"></div><small>Blank skips the item. Type the target form or use ae, oe, ue and ss.</small></div></div>`;
  if (q.sound != null) play(q.sound);
  if (d.end) countdown();
  if (innerWidth > 600) $("typed")?.focus();
  window.scrollTo(0, 0);
}
function insertChar(c) {
  let el = $("typed");
  el.setRangeText(c, el.selectionStart, el.selectionEnd, "end");
  el.focus();
}
function markForm() {
  let d = drill;
  if (!d || d.answers.length > d.i) return;
  if (d.end && Date.now() >= d.end) return summaryForms();
  let q = d.qs[d.i],
    g = grammar[q.chapter],
    value = $("typed").value,
    ok = [q.answer, ...(q.alternatives || [])].some(
      (a) => norm(value) === norm(a),
    );
  d.answers.push({ ok, value });
  d.combo = ok ? d.combo + 1 : 0;
  d.best = Math.max(d.best, d.combo);
  let points = 0;
  if (d.kind !== "duel") {
    if (g) {
      let m = mem(q),
        elapsed = m.due <= Date.now();
      m.count++;
      m.hits += +ok;
      m.last = value.slice(0, 80);
      m.lastOK = ok;
      if (!ok || !m.stage || elapsed) {
        m.stage = ok ? Math.min(5, m.stage + 1) : 0;
        m.due = Date.now() + [0, 1, 3, 7, 14, 30][m.stage] * 86400000;
      }
      m.changed=Date.now();user.memory[q.id] = m;
    }
    track(
      g ? "Grammatik" : q.sound != null ? "Hören" : "Wortschatz",
      ok,
      g?.level || level,
    );
    if (ok) {
      points = award("form" + dateKey() + "-" + q.id, g ? 10 : 5);
      d.xp += points;
      if (points && g && d.kind === "repair")
        today().repairs = (today().repairs || 0) + 1;
      if (points && g) today().forms = (today().forms || 0) + 1;
      if (points && q.sound != null) today().ears++;
    }
    user.best = Math.max(user.best, d.best);
    save();
  }
  if (["elite", "placement", "boss", "duel"].includes(d.kind))
    return nextForm();
  chime(ok);
  nav();
  $("response").hidden = true;
  $("feedback").innerHTML =
    `<div class="feedback ${ok ? "correct" : "wrong"}"><h3>${ok ? "Richtig! " + (points ? "+" + points + " XP" : "") : "Target · " + q.answer}</h3><p>${q.alternatives ? "<b>" + q.answer + "</b>" : q.text.replace("_____", `<b>${q.answer}</b>`)}</p>${ok ? "" : `<small>Your answer · ${html(value || "Skipped")}</small><p>${g?.rule || q.hint || ""}</p>`}${btn(d.i + 1 === d.qs.length ? "See results" : "Continue", "nextForm()", "primary")}</div>`;
  $("feedback").querySelector("button").focus();
}
function nextForm() {
  if (!drill) return;
  stopSound();
  if (++drill.i >= drill.qs.length) summaryForms();
  else askForm();
}
function summaryForms() {
  let d = drill;
  if (!d) return;
  drill = null;
  cleanup();
  let n = d.qs.length,
    hits = d.answers.filter((r) => r.ok).length,
    pct = Math.round((hits * 100) / n);
  let errors = d.qs.filter((q, i) => !d.answers[i]?.ok),
    passed = ["elite", "boss"].includes(d.kind) ? hits >= 7 : pct >= 80;
  let title = passed ? "Challenge cleared" : "Review your answers",
    note = "",
    action = "";
  if (d.kind === "placement") {
    let counts = levels.map(
      (l, i) => d.answers.slice(i * 4, i * 4 + 4).filter((r) => r.ok).length,
    );
    let pick = levels.find((l, i) => counts[i] < 3) || "B2";
    title = "Start with " + pick;
    note = levels.map((l, i) => l + " · " + counts[i] + "/4").join("  /  ");
    action = btn("Open " + pick, `level='${pick}';go('Grammar')`, "primary");
  } else if (d.kind === "duel") {
    let first = d.answers.filter((r, i) => i % 2 === 0 && r.ok).length;
    title =
      2 * first === hits
        ? "Draw"
        : "Player " + (2 * first > hits ? 1 : 2) + " wins";
    note = "Player 1 · " + first + " / Player 2 · " + (hits - first);
  } else {
    let prev = user.history.find(
      (x) => x.level === level && x.kind === d.kind && x.id === d.id,
    );
    user.history.unshift({
      level,
      kind: d.kind,
      id: d.id,
      hits,
      n,
      pct,
      at: Date.now(),
      seconds: Math.round((Date.now() - d.start) / 1000),
    });
    if (prev)
      note =
        (pct - prev.pct > 0 ? "+" : "") +
        (pct - prev.pct) +
        " pp vs last attempt · ";
    note += "Best combo " + d.best;
    if (passed && d.kind === "forge") d.xp += award("forge" + level, 100);
    if (passed && d.kind === "lesson") d.xp += award("lesson" + d.id, 25);
    if (passed && d.kind === "elite") {
      title = level + " gold seal earned";
      today().trial = 1;
      d.xp += award("elite" + level, 300);
    }
    if (passed && d.kind === "boss") {
      action = btn("Enter master trial", "elite()", "primary");
      title = level + " stamp earned";
      user.trophies[level] = true;
      d.xp += award("boss" + level, 150);
    }
    if (errors.length && !action)
      action = btn("Retry missed items", "retryMissed()", "primary");
    else if (d.kind === "lesson")
      action = btn("Next lesson", `study(${focus().id})`, "primary");
  }
  save();
  nav();
  if (passed) celebrate();
  app.innerHTML = `<div class="lesson panel stack">${passed && ["elite", "boss"].includes(d.kind) ? '<div class="seal">' + icon("Award") + level + "</div>" : ""}<div class="cap">${games[d.kind]}</div><h1>${title}</h1><div class="result">${hits} / ${n}</div><h3>${note} · +${d.xp} XP</h3><div class="spread">${btn("Done", "go(screen)")}${action}</div>${errors
    .map((q) => {
      let g = grammar[q.chapter];
      return `<div class="feedback wrong"><p>${q.alternatives ? "<b>" + q.answer + "</b>" : q.text.replace("_____", `<b>${q.answer}</b>`)}</p><small>Your answer · ${html(d.answers[d.qs.indexOf(q)]?.value || "Skipped")}</small><p>${g?.rule || q.hint || ""}</p>${g ? btn("Study " + g.title, `level='${g.level}';study(${g.id})`) : ""}</div>`;
    })
    .join("")}</div>`;
  lastMistakes = errors;
  window.scrollTo(0, 0);
}
let lastMistakes = [];
function retryMissed() {
  launch(shuffle(lastMistakes), "repair");
}
const nouns = [
  "der Tisch Tische|die Tür Türen|das Kind Kinder|der Zug Züge|die Frau Frauen|das Haus Häuser|der Apfel Äpfel|die Uhr Uhren|das Brot Brote|die Stadt Städte|der Tag Tage|das Buch Bücher",
  "die Wohnung Wohnungen|das Gespräch Gespräche|der Termin Termine|das Formular Formulare|die Miete Mieten|der Schlüssel Schlüssel|der Umzug Umzüge|die Rechnung Rechnungen|das Angebot Angebote|der Antrag Anträge|die Änderung Änderungen|das Gerät Geräte",
  "das Erlebnis Erlebnisse|die Bedingung Bedingungen|der Vertrag Verträge|die Erfahrung Erfahrungen|der Beitrag Beiträge|das Zeugnis Zeugnisse|der Eindruck Eindrücke|die Möglichkeit Möglichkeiten|das Verhalten —|das Verhältnis Verhältnisse|die Zusage Zusagen|der Vorschlag Vorschläge",
  "die Erkenntnis Erkenntnisse|das Ereignis Ereignisse|der Widerspruch Widersprüche|die Maßnahme Maßnahmen|das Hindernis Hindernisse|der Nachweis Nachweise|das Gutachten Gutachten|die Voraussetzung Voraussetzungen|der Zusammenhang Zusammenhänge|das Verfahren Verfahren|der Schwerpunkt Schwerpunkte|die Auswirkung Auswirkungen",
];
function articles() {
  launch(
    shuffle(nouns[levels.indexOf(level)].split("|")).map((x) => {
      let [answer, n, p] = x.split(" ");
      return {
        id: "art" + n,
        text: "_____ " + n,
        answer,
        rule: "Definite article · nominative singular",
        hint: "Plural · " + (p === "—" ? "usually singular" : "die " + p),
      };
    }),
    "article",
    90,
  );
}
function wordRun(escape = false) {
  let qs = shuffle(route().flatMap((l) => l.phrases))
    .slice(0, escape ? 6 : 12)
    .map((p) => {
      let words = p.de.split(" ").filter((w) => w.length > 3),
        key = shuffle(words)[0] || p.de.split(" ")[0];
      return {
        id: "word" + p.id + key,
        sound: escape ? p.id : null,
        rule: escape ? "Hören" : p.en,
        hint: p.en,
        text: p.de.replace(key, "_____"),
        answer: key,
      };
    });
  launch(qs, escape ? "escape" : "survival", escape ? 100 : 75);
}
function casesGame() {
  let ids = [
    [3, 4],
    [8, 9, 12],
    [16, 21, 23],
    [25, 28, 29],
  ][levels.indexOf(level)];
  launch(
    shuffle(ids.flatMap((i) => grammar[i].questions)).slice(0, 10),
    "cases",
    180,
  );
}
function duel() {
  popup(
    "Local duel",
    `<p>Pass the device after each answer. Each player gets five written prompts. The most correct answers win. Duel scores stay separate from your personal record.</p>${btn("Start duel", "launch(shuffle(prompts()).slice(0,10),'duel')", "primary")}`,
  );
}
function practice() {
  let l = next();
  app.innerHTML = `<div class="page">${heading("Arcade", "Choose a challenge at your level. Phrase activities use “" + l.title + "”.")}
 <div class="gamegrid">${[
   ["Zap", "Word survivor", "Fill 12 gaps in 75 seconds", "wordRun()"],
   [
     "BookMarked",
     "Artikel attack",
     "12 noun genders · 90 seconds",
     "articles()",
   ],
   ["Target", "Case detective", "10 forms in context · 3 min", "casesGame()"],
   [
     "Headphones",
     "Listening escape",
     "Recover six words · 100 seconds",
     "wordRun(true)",
   ],
   ["Gamepad2", "Local duel", "Two players · 5 turns each", "duel()"],
   ["MessageCircle", "Conversation", "Branching story · 50 XP", "scene(0)"],
   [
     "ListChecks",
     "Sentence puzzle",
     "Rebuild three sentences",
     `start(${l.i},4)`,
   ],
   ["Mic", "Shadowing", "Record, replay and compare", `start(${l.i},2)`],
   ["RefreshCw", "Memory", "Match the translations", `start(${l.i},3)`],
   ["Timer", "Exam sprint", "10 items in 3 minutes", "timed()"],
   ["AudioLines", "Sound quiz", "Recognize three phrases", `start(${l.i},0)`],
   ["Pencil", "Dictation", "Type from audio alone", `start(${l.i},6)`],
 ]
   .map(([ico, name, desc, a], i) => rowBtn(ico, name, desc, a, i % 4))
   .join("")}</div>
 ${section("Word bank", "review()", "Review phrases")}${rowBtn("BookOpen", "Learned phrases", Object.keys(user.reviews).length + " seen · " + Object.values(user.reviews).filter((r) => r.due <= Date.now()).length + " due", "wordBank()", 1)}
 ${section("Immersion breaks")}<div class="media">${resources.map(([tag, title, task, url], i) => `<section class="panel stack"><div class="between"><span class="cap">${tag}</span>${btn(user.favorites.includes(i) ? "Saved" : "Save", `favorite(${i},this)`, "link")}</div><a href="${url}" target="_blank" rel="noopener">${title} ↗</a><p>${task}</p></section>`).join("")}</div></div>`;
}
function favorite(i, el) {
  let on = user.favorites.includes(i);
  if (on) user.favorites = user.favorites.filter((n) => n !== i);
  else user.favorites.push(i);
  el.textContent = on ? "Save" : "Saved";
  save();
}
function wordBank() {
  popup(
    "Word bank",
    `<h3>${level} · Articles and plurals</h3>${table({
      table: [
        ["Singular", "Plural"],
        ...nouns[levels.indexOf(level)].split("|").map((x) => {
          let [a, n, p] = x.split(" ");
          return [a + " " + n, p === "—" ? p : "die " + p];
        }),
      ],
    })}${btn("Cover answers", "mask(this)")}<h3>Seen phrases · All levels</h3>${
      Object.keys(user.reviews)
        .map((k) => rowBtn("Volume2", bank[k].de, bank[k].en, `play(${k})`))
        .join("") || "<p>Play a mission to add phrases.</p>"
    }`,
  );
}

const cafe = [
  [
    [
      "Order tea",
      "Guten Tag! Was möchten Sie trinken?",
      "Einen Tee, bitte.",
      "Einen Kuchen, bitte.",
    ],
    ["Decline sugar", "Möchten Sie Zucker dazu?", "Nein, danke.", "Ja, gerne."],
    [
      "Correct your order",
      "Kuchen ist aus. Darf es ein Getränk sein?",
      "Ja, einen Tee bitte.",
      "Nein, kein Getränk.",
    ],
    [
      "Ask to pay",
      "Sonst noch etwas?",
      "Die Rechnung, bitte.",
      "Ich warte noch.",
    ],
  ],
  [
    [
      "Report the wrong order",
      "Hier ist Ihr Kaffee.",
      "Entschuldigung, ich hatte Tee bestellt.",
      "Danke, der Kaffee ist genau richtig.",
    ],
    [
      "Ask for a replacement",
      "Oh, das tut mir leid.",
      "Könnten Sie mir stattdessen einen Tee bringen?",
      "Ich möchte nichts mehr bestellen.",
    ],
    [
      "Correct the mistake",
      "Ein Kaffee und ein Tee für Sie?",
      "Nur den Tee, bitte.",
      "Ja, beides stimmt.",
    ],
    [
      "Check the bill",
      "Der Kaffee steht noch auf der Rechnung.",
      "Könnten Sie ihn bitte streichen?",
      "Das passt so.",
    ],
  ],
  [
    [
      "Ask for an alternative",
      "Leider ist der Nebenraum für Ihre Lesung schon vergeben.",
      "Gäbe es einen anderen Raum, den wir nutzen könnten?",
      "Wir werden auf die Lesung verzichten.",
    ],
    [
      "Make a conditional offer",
      "Die Terrasse wäre noch frei.",
      "Wenn das Wetter mitspielt, nehmen wir sie.",
      "Wir hatten schon einmal eine Terrasse.",
    ],
    [
      "Reschedule",
      "Möchten Sie die Reservierung wirklich absagen?",
      "Könnten wir den Termin um eine Woche verschieben?",
      "Ja, wir sagen endgültig ab.",
    ],
    [
      "Ask for written confirmation",
      "Ich trage es gleich ein.",
      "Würden Sie mir das per E-Mail bestätigen?",
      "Eine mündliche Zusage reicht uns.",
    ],
  ],
  [
    [
      "Concede a point and object",
      "Ein Laptopverbot würde mehr Tische für Gäste freihalten.",
      "Das mag zutreffen, allerdings würden wir Stammkunden verlieren.",
      "Genau aus diesem Grund bin ich uneingeschränkt dafür.",
    ],
    [
      "Suggest a compromise",
      "Wie ließe sich der Interessenkonflikt lösen?",
      "Wir könnten das Verbot auf die Stoßzeiten beschränken.",
      "Die Interessen sind eben unvereinbar.",
    ],
    [
      "Qualify your position",
      "Sie befürworten also ein ausnahmsloses Verbot?",
      "Nur insofern, als es während der Mittagszeit gilt.",
      "Ja, das gilt grundsätzlich und jederzeit.",
    ],
    [
      "Propose an evaluation",
      "Woran würden Sie den Erfolg messen?",
      "Anhand der Auslastung ließe sich die Wirkung beurteilen.",
      "Ich würde mich nicht auf Zahlen festlegen.",
    ],
  ],
];
let sceneScore = 0;
function scene(i) {
  if (!i) sceneScore = 0;
  if (i === 4) {
    let ok = sceneScore === 3,
      points = ok ? award("dialog" + level, 50) : 0;
    if (ok) celebrate();
    nav();
    app.innerHTML = `<div class="lesson panel stack"><h1>${ok ? "Geschafft!" : "One more take?"}</h1><p>${sceneScore}/3 intentions matched · +${points} XP</p>${btn(ok ? "Continue journey" : "Replay conversation", ok ? "go('Journey')" : "scene(0)", "primary")}</div>`;
    return;
  }
  let [task, line, a, b] = cafe[levels.indexOf(level)][i];
  app.innerHTML = `<div class="lesson stack"><div class="between"><h2>Café am Markt</h2>${btn("Exit", "go(screen)")}</div><div class="panel stack"><div class="cap">${level} · ${task}</div><div class="sample">${line}</div>${btn(icon("Volume2") + "Listen", `speakLine(cafe[levels.indexOf(level)][${i}][1])`)}${shuffle(
    [a, b],
  )
    .map((v) => btn(v, `reply(${i},${v === a})`, "choice"))
    .join("")}<div id="feedback"></div></div></div>`;
  window.scrollTo(0, 0);
}
function reply(i, ok) {
  sceneScore += +ok;
  track("Lesen", ok);
  chime(ok);
  document.querySelectorAll(".choice").forEach((e) => (e.disabled = true));
  $("feedback").innerHTML =
    `<div class="feedback ${ok ? "correct" : "wrong"}">${ok ? "Intent matched." : "Better fit · " + cafe[levels.indexOf(level)][i][2]}${btn("Continue", `scene(${!i ? (ok ? 1 : 2) : 3 + (i === 3)})`, "primary")}</div>`;
}
function progress() {
  let qs = prompts(),
    recalled = qs.filter((q) => mem(q).stage > 0).length,
    retained = qs.filter((q) => mem(q).stage >= 2).length;
  let history = user.history.filter((h) => h.level === level),
    rank = xpRank(),
    s = user.skills[level] || {};
  let mistakes = allForms().filter((q) => mem(q).count && !mem(q).lastOK);
  let reports = Object.values(user.papers)
    .filter((x) => x.L === level)
    .sort((a, b) => b.time - a.time);
  app.innerHTML = `<div class="page">${heading("Progress", "XP tracks practice. Retention requires another correct answer after the review interval.")}
 <div class="panel stack"><div class="between"><h2>Rank ${rank} · ${ranks[Math.min(4, Math.floor((rank - 1) / 3))]}</h2><b class="gold">${total()} XP</b></div>${bar(total() - (rank - 1) ** 2 * 100, (2 * rank - 1) * 100)}<small>${rank * rank * 100 - total()} XP to next rank · Longest combo ${user.best}</small>
 <div class="tiles">${levels.map((L) => btn(icon(user.trophies[L] ? "Award" : "Lock") + L, `level='${L}';go('Progress');boss()`, user.trophies[L] ? "stamp" : "soft")).join("")}</div><small>Beat a grammar boss to stamp your passport.</small></div>
 ${section("Independent recall", "repair()", due().length + " due")}
 <div class="panel stack"><h3>${recalled}/48 correct · ${retained} retained</h3>${chapters()
   .map((g) =>
     btn(
       `<span class="grow">${g.title}${bar(solved(g), 6)}</span>${solved(g)}/6`,
       `study(${g.id})`,
       "quest",
     ),
   )
   .join("")}</div>
 <div class='section stack'>${achievement()}${eliteRow()}</div>${section("Practice accuracy")}<div class="gamegrid">${[
   "Lesen",
   "Hören",
   "Schreiben",
   "Sprechen",
   "Wortschatz",
   "Grammatik",
 ]
   .map((k) => {
     let [hits, n] = s[k] || [0, 0];
     return `<div class="panel stack"><div class="between">${k}<b>${n ? Math.round((hits / n) * 100) + "%" : "—"}</b></div>${bar(hits, n || 1)}<small>${hits}/${n} ${k === "Sprechen" ? "self-rated" : "correct"}</small></div>`;
   })
   .join("")}</div>
 ${section("Mistake book")}<div class="stack">${mistakes.map((q) => rowBtn("Pencil", q.text, "Target · " + q.answer, `study(${q.chapter})`, 3)).join("") || "<p>No outstanding grammar errors.</p>"}</div>
 ${section("Achievements")}${milestones()}${section("Challenge history")}<div class="stack">${
   history
     .slice(0, 20)
     .map(
       (h) =>
         `<div class="entry"><span class="grow">${grammar[h.id]?.title || games[h.kind]}<small>${new Date(h.at).toLocaleDateString()} · ${h.seconds}s</small></span><b>${h.hits}/${h.n} · ${h.pct}%</b></div>`,
     )
     .join("") || "<p>Finish a challenge to see your score here.</p>"
 }</div>
 ${section("Mock history", "go('Exams')", "Exam center")}<div class="stack">${examTrend(reports)}${reports.map((x) => btn(paperId(x.L, x.n) + " · " + x.date + " · " + x.label, `report('${x.uid}')`, "entry")).join("") || "<p>No attempts yet.</p>"}</div></div>`;
}
async function generate(parts) {
  let active = key,
    res = await fetch(api + "/" + model + ":generateContent", {
      method: "POST",
      headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ role: "user", parts }] }),
      signal: AbortSignal.timeout(75000),
    });
  let result = (await res.json()).candidates?.[0]?.content?.parts
    ?.filter((p) => !p.thought)
    .map((p) => p.text)
    .join("");
  if (!result || active !== key) throw Error();
  return result;
}
function backup() {
  let link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([JSON.stringify(user)], { type: "application/json" }),
  );
  link.download = "DeutschQuest-" + dateKey() + ".json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 2000);
}
function erase() {
  if (
    confirm("Delete all progress, exam answers and recordings on this device?")
  ) {
    pauseCloud();for (let k of [storage, "dq-base","dq-owner","dq-timed", "dq-mission", attemptKey])
      localStorage.removeItem(k);
    indexedDB.deleteDatabase("dq-records");
    location.reload();
  }
}
setInterval(() => {
  let d = today();
  if (
    !user.remind ||
    attempt ||
    drill ||
    run ||
    modal.open ||
    d.reminded ||
    d.xp >= user.goal ||
    new Date().toTimeString().slice(0, 5) !== user.remind
  )
    return;
  d.reminded = true;
  save();
  popup(
    "Ready to practise?",
    `<p>${due().length ? due().length + " forms are ready to review." : "Continue with " + next().title + "."}</p>${btn("Start", due().length ? "repair()" : "start(next().i)", "primary")}`,
  );
}, 15000);
if ("serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js").catch(() => {});

// Each task constrains the wording and first constituent so exact matching is useful.
const transfers =
  `Ich bin Student. → wir, plural|Wir sind Studenten|Wir sind Studierende
Du hast einen Termin. → Sie, formal|Sie haben einen Termin
Ich fahre heute nach Bonn. → du|Du fährst heute nach Bonn
Wir lesen das Buch. → er|Er liest das Buch
Du kommst aus Wien. → Ask where, start Woher|Woher kommst du
Ich gehe am Montag ins Kino. → Start Am Montag|Am Montag gehe ich ins Kino
Ich sehe ein Kind. → replace Kind with Mann|Ich sehe einen Mann
Hier ist der Schlüssel. → Start Ich suche|Ich suche den Schlüssel
Ich habe einen Hund. → negate with kein|Ich habe keinen Hund
Das ist teuer. → negate with nicht|Das ist nicht teuer
Er lernt Deutsch. → add müssen|Er muss Deutsch lernen
Wir gehen jetzt. → add können|Wir können jetzt gehen
Ich rufe dich an. → add wollen|Ich will dich anrufen
Er muss früh aufstehen. → remove müssen|Er steht früh auf
Der Film beginnt. → add 20 Uhr after the verb|Der Film beginnt um 20 Uhr
Wir treffen uns. → add Dienstag at the end|Wir treffen uns am Dienstag
Ich helfe der Frau. → replace der Frau with a pronoun|Ich helfe ihr
Sie gibt dem Kind den Ball. → replace dem Kind with a pronoun|Sie gibt ihm den Ball
Das Buch liegt auf dem Tisch. → Start Ich lege das Buch|Ich lege das Buch auf den Tisch
Wir gehen in den Park. → Start Wir sind|Wir sind im Park|Wir sind in dem Park
Sie fährt mit dem Zug. → Perfekt|Sie ist mit dem Zug gefahren
Er kauft im Supermarkt ein. → Perfekt|Er hat im Supermarkt eingekauft
Ich bleibe zu Hause. Ich bin krank. → join with weil|Ich bleibe zu Hause weil ich krank bin
Er kommt heute. → Start Ich hoffe, dass|Ich hoffe dass er heute kommt
Ich trage einen Mantel. → add schwarz before Mantel|Ich trage einen schwarzen Mantel
Wir fahren mit dem Bus. → add neu before Bus|Wir fahren mit dem neuen Bus
Bonn ist klein. Berlin ist groß. → Start Berlin ist, compare with größer|Berlin ist größer als Bonn
Ich fahre gern Bus. → prefer the train, use lieber and Zug|Ich fahre lieber Zug
Ich freue mich auf morgen. → wir|Wir freuen uns auf morgen
Du wäschst dir die Hände. → ich|Ich wasche mir die Hände
Öffnen Sie das Fenster. → Start Könnten Sie bitte|Könnten Sie bitte das Fenster öffnen
Ich will einen Tee. → replace wollen with hätte gern|Ich hätte gern einen Tee|Ich hätte gerne einen Tee
Das ist die Frau. Ich habe ihr geholfen. → relative clause|Das ist die Frau der ich geholfen habe
Ich kenne den Mann. Du hast ihn gesehen. → relative clause|Ich kenne den Mann den du gesehen hast
Ich habe Zeit. Ich reise nach Rom. → hypothetical, Wenn + hätte … würde|Wenn ich Zeit hätte würde ich nach Rom reisen
Ich bin reich. Ich kaufe ein Haus. → hypothetical, Wenn + wäre … würde|Wenn ich reich wäre würde ich ein Haus kaufen
Man repariert die Straße. → passive, present|Die Straße wird repariert
Man hat das Paket geliefert. → passive, Perfekt|Das Paket ist geliefert worden
Ich lerne Deutsch. Ich möchte in Köln arbeiten. → um … zu|Ich lerne Deutsch um in Köln zu arbeiten
Er versucht es. Er steht früher auf. → Er versucht, … zu|Er versucht früher aufzustehen
Ich war jung. Ich wohnte in Wien. → start Als|Als ich jung war wohnte ich in Wien
Ich aß. Dann ging ich los. → start Nachdem, use Plusquamperfekt|Nachdem ich gegessen hatte ging ich los
Ich warte auf den Zug. → ask for the object with Wo- |Worauf wartest du|Worauf warte ich
Er denkt an den Termin. → replace an den Termin with a da-compound|Er denkt daran
Es regnet. Wir gehen spazieren. → start Obwohl|Obwohl es regnet gehen wir spazieren
Der Bus fällt aus. Ich laufe. → join with deshalb|Der Bus fällt aus deshalb laufe ich
Das ist das Auto von meinem Bruder. → genitive|Das ist das Auto meines Bruders
Der Zug fällt aus, weil es einen Streik gibt. → start Wegen + definite genitive|Wegen des Streiks fällt der Zug aus
Mia sagt „Ich habe keine Zeit.“ → Mia sagt, sie … Konjunktiv I|Mia sagt sie habe keine Zeit
Tom erklärt „Ich bin gestern abgereist.“ → Tom erklärt, er … Konjunktiv I|Tom erklärt er sei gestern abgereist
Weil die Preise steigen, sinkt die Nachfrage. → start Aufgrund + definite genitive with Anstieg|Aufgrund des Anstiegs der Preise sinkt die Nachfrage|Aufgrund des Preisanstiegs sinkt die Nachfrage
Nachdem der Antrag geprüft worden war, begann die Sitzung. → start Nach der Prüfung|Nach der Prüfung des Antrags begann die Sitzung
Die Aufgabe kann gelöst werden. → sich lassen|Die Aufgabe lässt sich lösen
Die Frist muss beachtet werden. → sein + zu|Die Frist ist zu beachten
Die Miete steigt. Die Nachfrage sinkt. → Je höher … desto geringer, use sein|Je höher die Miete ist desto geringer ist die Nachfrage
Er kennt den Ort nicht. Er kennt die Zeit nicht. → weder … noch, one verb|Er kennt weder den Ort noch die Zeit
Die Kosten, die ständig steigen, belasten uns. → replace relative clause with participle|Die ständig steigenden Kosten belasten uns
Der Vertrag, der gestern unterzeichnet wurde, gilt ab Mai. → use a participle|Der gestern unterzeichnete Vertrag gilt ab Mai
Bitte schicken Sie mir die Unterlagen. → Start Ich wäre Ihnen dankbar, wenn, use würden|Ich wäre Ihnen dankbar wenn Sie mir die Unterlagen schicken würden|Ich wäre Ihnen dankbar wenn Sie mir die Unterlagen zuschicken würden
Ich antworte auf Ihr Schreiben. → use Bezug nehmen, start Ich|Ich nehme Bezug auf Ihr Schreiben
Sie musste den Fehler melden. → past unreal obligation with hätte|Sie hätte den Fehler melden müssen
Er konnte nicht kommen. Wir waren enttäuscht. → positive conditional, start Wenn er hätte, main clause with nicht|Wenn er hätte kommen können wären wir nicht enttäuscht gewesen
Die Daten belegen die These nicht. → start Anhand der Daten, use sich lassen|Anhand der Daten lässt sich die These nicht belegen
Die Studie ist klein. Dennoch ist sie aussagekräftig. → start Trotz + ihrer geringen Größe, retain die Studie|Trotz ihrer geringen Größe ist die Studie aussagekräftig`
    .split("\n")
    .map((line, i) => {
      const [text, answer, ...alternatives] = line.split("|");
      return {
        id: "rewrite" + i,
        chapter: Math.floor(i / 2),
        text,
        answer,
        alternatives,
      };
    });
function hardMode() {
  popup(
    level + " · Sentence forge",
    `<p>Rewrite eight full sentences. Each task samples one grammar lesson. Keep the original words unless the instruction changes them. We compare against stored answers, ignoring punctuation and capitalization. Other valid phrasings may be missed.</p>${btn("Start without hints", "forge()", "primary")}`,
  );
}
function forge() {
  let qs = chapters().map(
    (g) =>
      shuffle(transfers.filter((q) => q.chapter === g.id)).sort(
        (a, b) => mem(a).stage - mem(b).stage,
      )[0],
  );
  launch(shuffle(qs), "forge");
}
function achievement() {
  let all = transfers.filter((q) => grammar[q.chapter].level === level);
  let n = all.filter((q) => mem(q).stage).length;
  return rowBtn(
    "Dumbbell",
    "Sentence forge",
    `${n}/16 rewritten · No word bank`,
    "hardMode()",
    2,
  );
}

function elite() {
  if (!user.trophies[level]) return boss();
  popup(
    level + " · Master trial",
    `<p>Eight full rewrites in ${level.startsWith("A") ? 5 : 7} minutes. Seven target sentences unlock the gold seal and a one-time 300 XP reward. Your mistakes stay hidden until submission.</p>${btn("Accept challenge", "launch(shuffle(chapters().map(g=>shuffle(transfers.filter(q=>q.chapter===g.id))[0])),'elite',level.startsWith('A')?300:420)", "primary")}`,
  );
}
function eliteRow() {
  let unlocked = user.trophies[level],
    complete = user.rewards["elite" + level];
  return rowBtn(
    complete ? "Award" : unlocked ? "Trophy" : "Lock",
    "Master trial",
    complete
      ? "Gold seal earned · Play again"
      : unlocked
        ? "8 full rewrites · 300 XP"
        : "Clear the grammar boss to unlock",
    "elite()",
    3,
  );
}
function battleTrack(d) {
  let elite = d.kind === "elite";
  return `<div class="battle ${elite ? "elite" : ""}"><span>${icon(elite ? "Award" : "Trophy")}</span><div class="grow"><div class="between"><b>${level} / ${elite ? "Master trial" : "Boss battle"}</b><small>${d.i} of 8 submitted</small></div><div class="steps">${d.qs.map((q, i) => `<i class="${i < d.i ? "lit" : i === d.i ? "now" : ""}"></i>`).join("")}</div></div></div>`;
}
function transit() {
  let stations = chapters(),
    passed = stations.map((g) => solved(g) >= 5);
  let places = [
    "Hauptbahnhof",
    "Friedrichstraße",
    "Hackescher Markt",
    "Alexanderplatz",
    "Jannowitzbrücke",
    "Ostbahnhof",
    "Warschauer Straße",
    "Ostkreuz",
  ];
  return `<div class="panel"><div class="between flexwrap"><h2>Berlin · S-Bahn</h2><span class="cap">${passed.filter(Boolean).length} / 8 stations</span></div><p class="sub">Get five forms right at each stop. Choose a station to study its rule.</p><div class="transit">${stations.map((g, i) => btn(`<i>${passed[i] ? icon("Check") : i + 1}</i><span>${places[i]}<small>${g.title}</small></span>`, `study(${g.id})`, passed[i] ? "station cleared" : i === passed.indexOf(false) ? "station next" : "station")).join("")}</div></div>`;
}
function examTrend(reports) {
  let seen = new Set(),
    fresh = reports
      .slice()
      .reverse()
      .filter((x) => {
        if (x.coached || x.order.length !== 4 || seen.has(x.n)) return false;
        seen.add(x.n);
        return true;
      })
      .slice(-5);
  if (!fresh.length)
    return "<p>Finish a timed full test to start your reading and listening trend.</p>";
  let rows = fresh.map((x) => {
    let marks = evaluatePaper(x, paper(x.L, x.n)).scores;
    return [
      paperId(x.L, x.n),
      marks[x.order.indexOf(0)],
      marks[x.order.indexOf(1)],
    ];
  });
  return `<section class="panel stack"><h3>First timed attempts</h3><small>Up to five different forms, oldest first. Repeats and coached attempts are excluded. These estimates cover reading and listening only.</small>${rows.map(([id, r, l]) => `<div class="trend"><b>${id}</b><div>Reading · ${r}%${bar(r, 100)}</div><div>Listening · ${l}%${bar(l, 100)}</div></div>`).join("")}</section>`;
}
function milestones() {
  let items = [
    ["Check", "First mission", user.done.length, 1],
    ["Zap", "Perfect run", user.best, 8],
    ["Flame", "Week streak", streak(), 7],
    [
      "BookMarked",
      "Delayed recall",
      grammar.flatMap((g) => g.questions).filter((q) => mem(q).stage >= 2)
        .length,
      20,
    ],
    ["Award", "Passports", Object.keys(user.trophies).length, 4],
    [
      "Trophy",
      "Gold seals",
      levels.filter((l) => user.rewards["elite" + l]).length,
      4,
    ],
  ];
  return `<div class="gamegrid">${items.map(([ico, t, n, target]) => `<div class="entry row">${glyph(n >= target ? ico : "Lock", n >= target ? 3 : 1)}<div class="grow">${t}<small>${n >= target ? "Unlocked" : n + " / " + target}</small></div></div>`).join("")}</div>`;
}

let roleIndex = 0,
  recognizer;
const roles = [
  [
    "Conversation",
    "Hold a practical conversation in German. Correct one important error with a short English explanation. End with one question.",
    "Was hast du heute vor?",
  ],
  [
    "Grammar coach",
    "Teach the selected rule with examples and counterexamples. Ask one new production question at a time and grade the previous one.",
    "Welche Grammatikregel möchtest du üben?",
  ],
  [
    "Writing review",
    "Correct the provided text sentence by sentence. Show the original, the issue and rule, corrected wording, one natural alternative, and a short retrieval task. Accept valid alternatives.",
    "Schick mir deinen Text.",
  ],
  [
    "Exam partner",
    "Play a German oral exam partner. Give a realistic situation suited to the level and take turns in German, without hints. Give a brief English debrief only when asked. Do not present official marks.",
    "Wir planen zusammen eine Veranstaltung. Was schlagen Sie vor?",
  ],
  [
    "Study planner",
    "Use the study budget, weak areas and goals to recommend specific drills and an achievable schedule. Avoid making predictions of certification.",
    "Wann ist deine Prüfung?",
  ],
];
function roleOptions() {
  return `<div class="row flexwrap">${roles.map(([title], i) => btn(title, `changeRole(${i})`, i === roleIndex ? "stamp" : "soft")).join("")}</div>`;
}
function changeRole(i) {
  if (pending) return toast("Wait for this reply first.");
  if (messages.length && !confirm("Start a new conversation?")) return;
  roleIndex = i;
  messages = [];
  tutor();
}
function tutorInstructions() {
  return `You are Fino, a German tutor for an English speaker working toward Goethe ${level}. ${roles[roleIndex][1]} Current topic: ${next().title}. Current grammar: ${focus().title}. Rule: ${focus().rule}. Daily study time: ${user.minutes || 220} minutes. Areas with review due: ${[...new Set(due().map((q) => grammar[q.chapter].title))].join(", ") || "none recorded"}. Your opening line was: ${roles[roleIndex][2]}. Keep conversations under 90 words, detailed reviews under 350.`;
}
function dictateTutor() {
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Speech)
    return toast(
      "Speech input is unavailable here. Type or use the device keyboard microphone.",
    );
  if (recognizer) {
    recognizer.stop();
    return;
  }
  if (
    !confirm(
      "Start German dictation? Your browser may send speech to its recognition service. Review the text before sending.",
    )
  )
    return;
  let el = $("message"),
    button = $("voiceBtn"),
    rec = new Speech();
  recognizer = rec;
  rec.lang = "de-DE";
  rec.maxAlternatives = 1;
  rec.onresult = (e) => {
    if (el.isConnected)
      el.value = (el.value + " " + e.results[0][0].transcript)
        .trim()
        .slice(0, 1500);
  };
  rec.onerror = () =>
    toast(
      "Speech input failed. Check browser support and microphone permissions.",
    );
  rec.onend = () => {
    recognizer = null;
    button.textContent = "Dictate";
  };
  try {
    rec.start();
    button.textContent = "Stop listening";
  } catch {
    recognizer = null;
    toast("Speech input could not start.");
  }
}

go("Today");
