// Independent practice material. Counts and task families follow the adult
// Goethe B1/B2 samples. All scenarios below are fictional and authored here.
function advancedSections(L,n){
 if (!['B1','B2'].includes(L)||!Number.isInteger(n)||n<1||n>25) throw RangeError('Ungültiger Prüfungssatz')
 const upper=L==='B2', slot=n-1
 let state=71981*n+(upper?40123:13)
 const rnd=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 function mix(a){let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(rnd()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
 const pick=a=>a[Math.floor(rnd()*a.length)]
 const split=s=>s.split('\n').map(line=>line.split('|'))
 // Project, venue, two pairs of action / learner intention, central obstacle, policy proposal.
 const files=split(`Essbare Stadt|Stadtgärtnerei|verlassene Höfe in Gemüsegärten verwandeln|zwischen Häusern eigenes Gemüse ziehen|Saatgut alter Sorten sammeln|seltene Pflanzen durch Samen erhalten|auf versiegelten Flächen kaum Wasser abläuft|öffentliche Grünflächen für den Anbau freigeben
Klangarchiv|Musikschule|alte Kassetten digitalisieren|private Tonaufnahmen am Computer sichern|Geräusche im Viertel aufnehmen|den Alltag mit dem Mikrofon festhalten|alte Tonbänder beim Abspielen reißen können|historische Aufnahmen kostenlos ins Netz stellen
Nachtbus|Verkehrszentrale|Fahrgäste nach Schichtende befragen|herausfinden, wie Beschäftigte nachts nach Hause kommen|unbeleuchtete Haltestellen kartieren|dunkle Wartebereiche in einen Plan eintragen|nach Mitternacht keine Anschlüsse mehr bestehen|den Nachtverkehr aus Parkgebühren finanzieren
Warme Wohnung|Energieberatung|undichte Fenster aufspüren|Zugluft in Wohnräumen auf den Grund gehen|Heizkostenabrechnungen prüfen|die jährliche Rechnung für Wärme kontrollieren|viele Mieter ihre Heizkosten nicht verstehen|Vermieter zu jährlichen Energieberatungen verpflichten
Offene Bühne|Kleinkunstbühne|Alltagsgeschichten als Theaterstücke inszenieren|persönliche Erlebnisse vor Publikum spielen|Kostüme aus Stoffresten nähen|aus übrig gebliebenem Material Bühnenkleidung machen|freie Proberäume zu teuer geworden sind|städtische Bühnen für Amateurgruppen reservieren
Mobile Bücher|Stadtbibliothek|Bücher an Menschen mit Gehproblemen ausliefern|Lesestoff direkt zu älteren Menschen bringen|Romane in einfacher Sprache besprechen|sich über leicht verständliche Literatur austauschen|auf dem Land viele Zweigstellen schließen|für die Ausleihe eine Jahrespauschale erheben
Flusswächter|Umweltstation|Wasserproben am Ufer untersuchen|die Qualität eines Gewässers bestimmen|Plastikmüll mit dem Kanu einsammeln|vom Boot aus Abfälle entfernen|Starkregen Abfälle in den Fluss spült|an Flussufern Einwegverpackungen verbieten
Werkstatt auf Rädern|Berufsschule|defekte Haushaltsgeräte reparieren|kleine Elektrogeräte wieder zum Laufen bringen|Ersatzteile am Computer entwerfen|fehlende Bauteile digital nachbilden|passende Bauteile kaum noch erhältlich sind|für Neugeräte eine Reparaturgarantie vorschreiben
Platz für alle|Wohnungsbörse|freie Zimmer an Auszubildende vermitteln|jungen Berufseinsteigern eine Unterkunft verschaffen|Mietverträge gemeinsam lesen|Klauseln in Wohnungsverträgen verstehen|kleine Wohnungen besonders schnell vergeben sind|leer stehende Büros zu Wohnraum umbauen
Stadtgesichter|Fotogalerie|Menschen bei der Arbeit fotografieren|Berufe in Bildern vorstellen|historische Fotos restaurieren|Schäden an alten Bildern beseitigen|bei vielen Bildern die Rechte ungeklärt sind|das Fotografieren in Ausstellungen erlauben
Rückenwind|Fahrradstation|Lastenräder für Familien umbauen|Kinder sicher auf großen Fahrrädern transportieren|sichere Schulwege testen|gefährliche Stellen auf dem Weg zum Unterricht erkennen|enge Kreuzungen für Radfahrer schwer einzusehen sind|in der Innenstadt eine Fahrspur für Fahrräder abtrennen
Sprachbrücke|Volkshochschule|Behördenbriefe verständlich umschreiben|komplizierte Amtssprache vereinfachen|Gespräche in mehreren Sprachen moderieren|eine internationale Gesprächsrunde leiten|viele Fachbegriffe nicht übersetzt werden können|amtliche Schreiben zusätzlich in einfacher Sprache anbieten
Zweite Chance|Schneiderei|aus alten Jeans Taschen herstellen|getragene Hosen zu praktischem Zubehör verarbeiten|Kleidung für Vorstellungsgespräche verleihen|ein passendes Outfit für Bewerbungen vermitteln|neue Kleidung oft billiger als eine Änderung ist|auf neue Kleidung einen Umweltbeitrag erheben
Sternstunden|Sternwarte|Planeten durch ein Teleskop beobachten|den Nachthimmel mit optischen Geräten erkunden|die Helligkeit von Straßenlaternen messen|die Stärke künstlicher Beleuchtung ermitteln|künstliches Licht die Sicht auf Sterne erschwert|nachts die Beleuchtung von Schaufenstern abschalten
Reste mit Geschmack|Lehrküche|aus übrig gebliebenem Brot Mahlzeiten kochen|altes Gebäck für warme Gerichte nutzen|Lebensmittel vor Ladenschluss abholen|nicht verkaufte Ware retten|viele Geschäfte kurz vor Feierabend Essen wegwerfen|Geschäfte zur Abgabe unverkäuflicher Lebensmittel verpflichten
Wilde Nachbarn|Wildtierstation|Nistkästen für heimische Vögel bauen|Brutplätze für Tiere schaffen|nächtliche Wege von Igeln dokumentieren|die Bewegungen kleiner Wildtiere aufzeichnen|bei der Sanierung von Dächern Brutplätze verschwinden|bei Neubauten Nisthilfen vorschreiben
Digitale Sprechstunde|Medienwerkstatt|Senioren beim Einrichten ihrer Handys begleiten|älteren Leuten die ersten Schritte am Smartphone erklären|gefälschte Nachrichten erkennen|zweifelhafte Meldungen überprüfen|Onlineformulare für Ungeübte schwer zu bedienen sind|alle öffentlichen Dienste auch ohne Internet anbieten
Erzähltes Leben|Geschichtswerkstatt|Zeitzeugen zu ihrem ersten Beruf interviewen|ältere Menschen zu ihrer Arbeitswelt befragen|alte Handschriften entziffern|historische Briefe lesen lernen|viele private Dokumente bei Umzügen verloren gehen|private Nachlässe aus öffentlichen Mitteln sichern
Weg zum Wasser|Schwimmschule|Erwachsenen das Schwimmen beibringen|Anfänger im Wasser anleiten|barrierefreie Badeplätze beschreiben|über zugängliche Badestellen informieren|Hallenbäder nur wenige freie Zeiten haben|Schwimmkurse für Erwachsene bezuschussen
Hand in Hand|Nachbarschaftshilfe|Einkäufe für erkrankte Nachbarn erledigen|bei Krankheit Besorgungen übernehmen|einen ehrenamtlichen Besuchsdienst organisieren|freiwillige Treffen mit einsamen Menschen koordinieren|viele Alleinlebende niemanden um Hilfe bitten wollen|ein soziales Jahr für alle einführen
Kurze Wege|Markthalle|Bauernhöfe mit Kantinen vernetzen|regionale Lieferanten für Großküchen finden|die Herkunft von Obst nachverfolgen|Lieferwege frischer Früchte untersuchen|kleine Betriebe selten große Mengen liefern können|in öffentlichen Kantinen regionale Produkte bevorzugen
Zeit für Bewegung|Sporthalle|Übungen für Büroangestellte entwickeln|Bewegung in den Arbeitsalltag bringen|Sportgruppen im Park anleiten|draußen ein gemeinsames Training leiten|viele Menschen fast den ganzen Tag sitzen|bezahlte Bewegungspausen am Arbeitsplatz einführen
Unser Lokalradio|Redaktion|einen Nachrichtenbeitrag schneiden|eine Meldung für die Sendung kürzen|eine Liveübertragung kommentieren|ein Ereignis direkt am Mikrofon beschreiben|lokale Themen in großen Sendern wenig Platz finden|örtliche Sender aus dem Stadthaushalt fördern
Wege im Wald|Forstschule|beschädigte Wanderwege ausbessern|Pfade für Spaziergänger instand setzen|Baumarten anhand der Rinde bestimmen|Bäume auch ohne Blätter unterscheiden|nach Unwettern viele Wege gesperrt bleiben|empfindliche Waldgebiete für Besucher sperren
Ein Kino für alle|Filmwerkstatt|Untertitel für Kurzfilme schreiben|Filme für Menschen mit Hörproblemen zugänglich machen|Stummfilme musikalisch begleiten|bei alten Filmen live musizieren|Vorführungen mit Untertiteln kaum angeboten werden|für geförderte Filme barrierefreie Fassungen verlangen`)
 const cities='Bonn Bremen Kiel Kassel Jena Potsdam Freiburg Magdeburg Mainz Leipzig Duisburg Rostock Weimar Linz Graz Luzern Bern Nürnberg Bochum Dresden Erfurt Zürich Augsburg Koblenz Osnabrück'.split(' ')
 const people=mix('Heike Ulrich Leonie Elias Bastian Martha Antje Denis Cora Robin Yasmin Julian Judith Harald Samira Anne Philipp Stefanie Simon Eva Lydia Nora Martin Nils Chiara'.split(' '))
 const names=(i)=>people[i%people.length]
 const marks='abcdefghijklm'.split('')
 const file=i=>files[(slot+i)%25]
 const town=i=>cities[(slot*7+i)%25]
 const choice=(ask,answer,...others)=>({ask,answer,options:mix([answer,...others])})
 const option=(ask,answer,options)=>({ask,answer,options:options.slice()})
 const truth=(ask,ok,yn=false)=>{let a=yn?['Ja','Nein']:['Richtig','Falsch'];return option(ask,a[ok?0:1],a)}
 const block=(part,label,text,qs,audio=false)=>({part,label,text,qs,plays:audio?(upper?[1,2,1,2]:[2,1,1,2])[part-1]:0})
 const work=(d,k)=>d[2+2*k]
 const aim=(d,k)=>d[3+2*k]
 const detail=(d,k)=>'„'+d[0]+'“'
 const ranges=(x,f)=>Array.from({length:x},(_,i)=>f(i))
 const textList=(v)=>v.map((x,i)=>marks[i]+') '+x).join('\n\n')


 const role=mix(['die Gruppenleitung','die örtliche Presse','das Organisationsteam','der Stadtrat','der Elternbeirat','die Förderstiftung','die Schulleitung','die örtliche Wirtschaft','der Jugendrat','ein Kulturverein','das Stadtteilbüro','ein privater Geldgeber','der Personalrat'])
 const drivers=split(`Meine Schwester hatte mir eine Karte geschickt. Ohne sie hätte ich nie davon erfahren.|Ein Familienmitglied gab den Anstoß.|Eine Anzeige weckte das Interesse.
Eigentlich war ich nur gekommen, um im Auftrag unserer Zeitung ein paar Fragen zu stellen.|Ursprünglich war ein Bericht geplant.|Geplant war ein Praktikum.
Bei der Suche nach einer zweiten Stelle bin ich im Internet über das Angebot gestolpert.|Die Entdeckung war ein Zufall bei der Arbeitssuche.|Ein Kollege hat den Kontakt hergestellt.
Ich hatte den Bus verpasst und las am schwarzen Brett, was am Wochenende los war.|Eine Wartezeit führte zu dem Besuch.|Der Ausflug war lange geplant.
Bei einem Klassentreffen hatte ich versprochen, einen Nachmittag lang auszuhelfen.|Es gab eine Zusage an ehemalige Mitschüler.|Der Besuch gehörte zum Unterricht.
Meinen ersten Versuch hatte ich nach einem Streit aufgegeben. Jetzt wollte ich es noch einmal wissen.|Es war ein neuer Anlauf.|Es war die erste Begegnung mit dem Thema.
Unser Betrieb gab uns für freiwillige Arbeit einen Tag frei. Den wollte ich nutzen.|Der Arbeitgeber stellte Zeit zur Verfügung.|Die Teilnahme war eine dienstliche Pflicht.
Ich war gerade erst hergezogen und kannte in der ganzen Stadt noch keinen Menschen. Das sollte sich ändern.|Es ging um neue Bekanntschaften.|Der bisherige Freundeskreis war auch dabei.
Ich hatte eine Wette verloren. Mein Einsatz war ein Tag freiwillige Arbeit.|Eine verlorene Wette war der Anlass.|Es ging um einen Geldgewinn.`)
 const turns=split(`Bei der Ankunft stand ich vor verschlossener Tür. Ich hatte zum Glück die Nummer der Leiterin gespeichert und sie rief mir den Türcode durch.|Der Zugang gelang dank eines Anrufs.|Jemand öffnete von innen.
Ich hatte ein bisschen Angst vor der Prüfung am Ende. Dabei hatte ich mich verlesen. Nur wer ein Zertifikat braucht, muss sie ablegen.|Eine Prüfung ist freiwillig.|Alle müssen einen Test bestehen.
Den Beitrag hatte ich schon überwiesen. Weil aber kurzfristig ein Sponsor eingesprungen war, bekam ich alles zurück.|Am Ende entstanden keine Kurskosten.|Die Kursgebühr stieg kurzfristig.
Ausgerechnet unser Experte war krank geworden. An seiner Stelle übernahm eine ehemalige Teilnehmerin, die inzwischen selbst Kurse gibt.|Die Vertretung hatte früher selbst mitgemacht.|Das Treffen fiel wegen Krankheit aus.
Nach einer Stunde musste ich meine Gruppe wechseln. In der anderen fehlte jemand, der sowohl Deutsch als auch Italienisch sprach.|Sprachkenntnisse waren der Grund für einen Wechsel.|Die erste Gruppe war zu groß.
Ein Fotograf war für die ganze Zeit angekündigt. Erst als wir alles zusammenpackten, tauchte er endlich auf.|Der Fotograf verpasste fast alles.|Es entstanden den ganzen Tag über Bilder.
Die ersten zwei Stunden verbrachten wir draußen. Bei dem Lärm im Haus hätte man das eigene Wort nicht verstanden.|Im Gebäude war es anfangs zu laut.|Die Gruppe blieb die ganze Zeit im Gebäude.
Statt der versprochenen Einführung gab es einen Film. Die Diskussion danach war mir selbst wichtiger als die Bilder.|Das Gespräch gefiel besser als der Film.|Auf den Film folgte eine schriftliche Prüfung.
Eine Teilnehmerin hatte mein Namensschild erwischt. Erst als jemand mich nach meinen Erfahrungen in der Schweiz fragte, fiel die Verwechslung auf. Dort war ich nie gewesen.|Die falsche Person trug das Namensschild.|Die Reise in die Schweiz war das Thema des Besuchs.`)
 const endings=split(`Die anderen sehe ich erst in drei Monaten wieder. Bis dahin schreibe ich jede Woche einen kurzen Beitrag für ihre Webseite.|Weitere Mitarbeit ist von zu Hause aus geplant.|Der nächste persönliche Termin ist in einer Woche.
Das Angebot, selbst eine Gruppe zu leiten, musste ich ablehnen. Als Gast komme ich aber ganz sicher wieder.|Eine Leitungsaufgabe wurde abgelehnt.|Beim nächsten Mal wird die Gruppe neu geleitet.
Am liebsten würde ich sofort weitermachen. Wegen meiner Abschlussarbeit habe ich mich aber von der Liste streichen lassen.|Das Studium hat zunächst Vorrang.|Die Anmeldung für das nächste Treffen steht fest.
Nächste Woche besuche ich die Leiterin, um ihr die Fotos zu bringen. Veröffentlichen darf ich sie erst, wenn alle zugestimmt haben.|Für die Veröffentlichung fehlt noch die Erlaubnis.|Die Fotos sind schon im Internet.
Als ich nach Hause kam, habe ich gleich zwei Plätze für den nächsten Termin gebucht. Diesmal will mein Vater mitkommen.|Der nächste Besuch ist zu zweit geplant.|Der Vater war schon diesmal dabei.
Ob ich wieder mitmache, hängt davon ab, ob es die Treffen auch abends gibt. Morgens muss ich ab jetzt arbeiten.|Die Uhrzeit entscheidet über eine weitere Teilnahme.|Der Termin spielt keine Rolle mehr.`)
 const actions=(d,k)=>[work(d,k),work(d,1-k),work(file(23),k)]
 function binaryFrom(row,title){let ok=rnd()<.5;return truth(title+' · '+row[ok?1:2],ok)}
 function narrative(audio){
  const d=file(audio?13:0),[title,place,a,aa,b,bb,problem]=d, who=names(7),partner=names(5),k=+(rnd()<.5), arrival=pick(drivers),obstacle=pick(turns),end=pick(endings),duration=2+Math.floor(rnd()*4),fee=pick([12,14,18,20,22,24]),city=town(audio?5:0),index=audio?1:0
  const parts=[
   `${arrival[0]} Ich hatte mir ja seit Jahren vorgenommen, endlich einmal etwas ganz anderes zu machen.`,
   `Die Gruppe nennt sich „${title}“. Als Treffpunkt hatte ich mir die ${place} in ${city} notiert. Das war aber nur die Adresse für die Anmeldung. Tatsächlich trafen wir uns im Hof der alten Post, fast am anderen Ende der Stadt.`,
   `Zuerst dachte ich, ich würde ${work(d,1-k)}. Das war allerdings die Aufgabe der Gruppe vom Vortag. Wir sollten ${work(d,k)}. Die Leiterin hat uns auch erklärt, warum das Thema in der Stadt so wichtig ist. Vor allem liegt es daran, dass ${problem}.`,
   obstacle[0],
   `Wir sollten eigentlich ${duration} Stunden zusammenbleiben. Aber niemand wollte nach der Pause aufhören, und so kamen noch neunzig Minuten dazu. Zum Glück hatte ich für den Abend nichts geplant.`,
   `Mein Lieblingsteil war übrigens die Arbeit zu zweit. Ich habe viel mehr von meinem Partner gelernt als aus dem Heft, das ich vorher zweimal durchgelesen hatte. Das Heft kann man sich meiner Meinung nach sparen.`,
   end[0]
  ]
  const qtitle=audio?who+' bei „'+title+'“':title
  const qs=[binaryFrom(arrival,qtitle),truth(`Die Gruppe „${title}“ kam an der Anmeldeadresse zusammen.`,false),truth(`Der praktische Auftrag in ${city} lautete, ${aim(d,k)}.`,true),binaryFrom(obstacle,qtitle),binaryFrom(['',`Der Einsatz in ${city} dauerte länger als vorgesehen.`,`Nach genau ${duration} Stunden war bei „${title}“ Schluss.`],qtitle),truth(`${who} fand bei „${title}“ das schriftliche Material hilfreicher als die Zusammenarbeit.`,false),binaryFrom(end,qtitle)]
  if(audio){
   const prompts=['Wie bist du denn eigentlich dazu gekommen?','Und wo fand das Ganze statt?','Ist das denn so gelaufen, wie du gedacht hattest?','Gab es noch eine Überraschung?','Ich wollte dich nachmittags anrufen, aber du warst nicht erreichbar.','Würdest du den anderen aus deinem Kurs etwas davon empfehlen?','Und jetzt? Seht ihr euch wieder?']
   return block(3,`Gespräch · ${who} und ${partner}`,parts.map((v,i)=>partner+': '+prompts[i]+'\n'+who+': '+v).join('\n'),qs,true)
  }
  const skip=pick([0,1,3,4,5]);qs.splice(skip,1)
  return block(1,`Blog · ${who} berichtet`,`${city}, Sonntagabend\n\nWisst ihr noch, dass ich euch von „${title}“ erzählen wollte? ${parts.slice(0,2).join(' ')}\n\n${parts.slice(2,5).join(' ')}\n\n${parts.slice(5).join(' ')}\n\nBis bald, ${who}`,qs)
 }
 function ads(){
  let rows=mix(ranges(12,i=>{let d=file((i*7+3)%25),k=(i+n)%2;return {d,k}})),chosen=mix(rows.slice(0,9)).slice(0,6)
  const plans=mix(['Auch ohne Vorkenntnisse, zwei Abende pro Woche.','Bei uns gibt es eine Einführung in Gebärdensprache.','Wir stellen das gesamte Material kostenlos zur Verfügung.','Ferienkurs für Jugendliche ab vierzehn Jahren.','Nur für Erwachsene. Teilnahmebeitrag nach Einkommen.','Wochenendseminar mit Übernachtung.','Mittwochvormittag, Kinderbetreuung nach Absprache.','Die ersten drei Stunden können Sie kostenlos ausprobieren.','Wer mitmachen möchte, kommt am Freitag zum Kennenlernen.'])
  const texts=rows.slice(0,9).map(({d,k},i)=>`${d[0]} · ${town(i)}\nSie wollen ${work(d,k)}? Die ${d[1]} sucht Unterstützung. ${plans[i]}`)
  const opts=marks.slice(0,9).concat('0')
  return block(3,'Anzeigen · Engagement',`Welche Anzeige passt? Verwenden Sie jeden Buchstaben höchstens einmal. Für einen Wunsch gibt es kein Angebot. Wählen Sie dann 0.\n\n${textList(texts)}`,mix(chosen.concat(rows[10])).map(({d,k},i)=>{let p=rows.findIndex(v=>v.d===d);return option(`${names(i)} möchte ${aim(d,k)}.`,p<9?marks[p]:'0',opts)}))
 }
 // Each policy draws independent constraints and distractions.
 const rules=split(`Zutritt|Auch bei gültiger Anmeldung ist beim ersten Besuch ein Lichtbildausweis vorzuzeigen. Ab dem zweiten Termin reicht die Mitgliedskarte.|Was muss man anfangs dabeihaben?|ein Dokument mit Foto|einen Zahlungsbeleg|nur die Mitgliedskarte
Ausleihe|Für mitgenommene Geräte hinterlegen Mitglieder einen Geldbetrag, der ihnen nach Rückgabe vollständig erstattet wird, wenn keine Schäden vorliegen.|Womit ist bei der Mitnahme zu rechnen?|mit einer Kaution|mit einer täglichen Gebühr|mit einem Kaufvertrag
Verspätungen|Nach Beginn der Veranstaltung ist der Zugang erst in der nächsten Pause möglich. Eine Erstattung wegen versäumter Inhalte ist ausgeschlossen.|Wer zu spät kommt, muss …|auf eine Unterbrechung warten.|einen Aufpreis zahlen.|einen neuen Termin buchen.
Stornierung|Erfolgt die Absage spätestens sieben Tage vor Beginn in Textform, entfällt die Zahlungspflicht. Der Zeitpunkt des Eingangs ist maßgeblich.|Wann ist ein kostenloser Rücktritt möglich?|bei rechtzeitiger schriftlicher Mitteilung|bei einem Anruf am Vortag|nur im Krankheitsfall
Gäste|Pro Mitglied darf eine weitere Person einmalig teilnehmen. Bei wiederholtem Besuch muss diese eine eigene Mitgliedschaft erwerben.|Was gilt für Begleitpersonen?|Ein Besuch ist ohne eigene Mitgliedschaft möglich.|Sie müssen immer einen Beitrag entrichten.|Ihre Anzahl ist unbegrenzt.
Fundsachen|Liegen gelassene Gegenstände werden sechs Wochen im Büro aufbewahrt. Danach werden sie dem städtischen Fundbüro übergeben.|Was passiert nach Ablauf der Frist?|Die Stadt übernimmt die Gegenstände.|Die Sachen werden versteigert.|Das Personal entsorgt sie.
Veröffentlichung|Tonaufnahmen sind zum privaten Gebrauch nach Rücksprache gestattet. Für eine Weitergabe an Dritte ist die schriftliche Zustimmung aller Beteiligten erforderlich.|Wofür braucht man die Unterschriften aller?|für das Teilen von Aufnahmen|für eigene Notizen|für das Hören einer Aufnahme zu Hause
Ermäßigung|Wer weniger als die Hälfte des regulären Einkommens nachweisen kann, darf einen Antrag auf Beitragssenkung stellen. Eine automatische Anpassung erfolgt nicht.|Wie erhält man einen niedrigeren Beitrag?|durch Nachweis und Antrag|allein durch Mitgliedschaft|nach zwei Kursen automatisch
Warteliste|Bei frei werdenden Plätzen werden Interessierte in der Reihenfolge ihrer Anmeldung berücksichtigt. Ohne Rückmeldung innerhalb eines Tages verfällt das Angebot.|Was entscheidet zunächst über das Nachrücken?|der Zeitpunkt der Anmeldung|die bisherige Mitarbeit|das Lebensalter
Schließzeiten|Die Räume sind eine Viertelstunde vor dem offiziellen Ende zu verlassen. Die verbleibende Zeit dient dem Personal zur Kontrolle der Ausstattung.|Wann müssen Besucher gehen?|15 Minuten vor der Schließung|erst nach der Kontrolle|bei Ankunft des Reinigungsteams
Vertretung|Kann eine angemeldete Person nicht teilnehmen, darf sie den Platz nach vorheriger Genehmigung einer Person mit vergleichbaren Vorkenntnissen überlassen.|Wann darf jemand anderes einspringen?|nach Zustimmung bei ähnlicher Erfahrung|jederzeit ohne Rücksprache|nur bei familiärer Beziehung
Beschwerden|Beanstandungen sind innerhalb von zehn Werktagen unter Angabe der Buchungsnummer an die Geschäftsstelle zu richten. Lehrkräfte sind nicht zur Bearbeitung befugt.|An wen muss man sich bei Problemen wenden?|an die Geschäftsstelle|an die Lehrkraft|an die Stadtverwaltung
Unterbrechung|Eine laufende Mitgliedschaft kann bei einem beruflich bedingten Auslandsaufenthalt von mindestens drei Monaten auf Antrag ruhen. Bereits bezahlte Beiträge werden angerechnet.|Wer kann eine Pause beantragen?|Personen auf längerer Dienstreise ins Ausland|alle neuen Mitglieder|Urlauber mit einer zweiwöchigen Reise`)
 function statutes(){
  const d=file(upper?22:9),t=town(17),title=d[1]+' '+t, r=mix(rules).slice(0,7),heading=mix(r.map(i=>i[0]))
  return block(5,`${title} · Nutzungsordnung`,`Für die Reihe „${d[0]}“ der Einrichtung ${title} gelten die nachstehenden Bestimmungen. ${upper?'Ordnen Sie den Abschnitten die passenden Überschriften zu. Vier bleiben übrig.':''}\n\n`+r.slice(0,upper?3:4).map(([h,s],i)=>`$ ${i+1} ${upper?'':h}\n${s}`).join('\n\n'),r.slice(0,upper?3:4).map(([h,s,...q],i)=>upper?option(`${title} · $ ${i+1}`,h,heading):choice(title+' · '+q[0],...q.slice(1))))
 }


 const research=split(`Vier Tage im Betrieb|Personalabteilung|die reguläre Arbeitszeit auf vier Tage verteilen|längere Tage gegen einen freien Tag tauschen|den Arbeitsumfang bei gleichem Lohn verringern|bei unverändertem Gehalt weniger Stunden arbeiten|sich die Belastung an den verbleibenden Tagen verdichten kann|einen zusätzlichen freien Tag gesetzlich garantieren
Das zweite Leben der Büros|Stadtplanung|unbenutzte Gewerberäume zu Wohnungen umbauen|ehemalige Arbeitsplätze zum Wohnen nutzen|Büroflächen stundenweise vermieten|zeitlich begrenzte Arbeitsplätze anbieten|Bauvorschriften die Umnutzung erschweren|die Umwandlung von Büroflächen steuerlich begünstigen
Die stille Stunde|Handelskammer|die Hintergrundmusik beim Einkauf abschalten|beim Einkauf auf musikalische Begleitung verzichten|die Beleuchtung in Geschäften dimmen|die Lichtstärke auf Verkaufsflächen reduzieren|sich viele Kunden von der Reizfülle überfordert fühlen|Geschäfte zu reizarmen Öffnungszeiten verpflichten
Gewinn für alle|Wirtschaftsförderung|Personal am Unternehmensgewinn beteiligen|Erträge mit Beschäftigten teilen|Beschäftigten ein Mitspracherecht einräumen|der Belegschaft Einfluss auf Entscheidungen verschaffen|Prämien selten transparent berechnet werden|eine Beteiligung der Belegschaft am Erfolg vorschreiben
Jenseits der Noten|Bildungsagentur|in Schulen schriftliche Rückmeldungen statt Ziffern einführen|Lernfortschritte in Worten beurteilen|Prüfungen durch langfristige Gruppenarbeiten ersetzen|gemeinsame Arbeiten anstelle von Tests bewerten|Noten individuelle Fortschritte kaum abbilden|Ziffernnoten bis zum Schulabschluss abschaffen
Der Preis der Nähe|Kulturbehörde|den Eintritt in Museen vom Einkommen abhängig machen|Besuchspreise nach finanziellen Möglichkeiten staffeln|Ausstellungen in Vororte verlegen|Kunst außerhalb der Innenstadt präsentieren|kulturelle Angebote vor allem Stammgäste erreichen|Eintrittspreise aus dem öffentlichen Haushalt finanzieren
Der letzte Kilometer|Verkehrsplanung|Pakete in zentralen Sammelstellen bündeln|Lieferungen an einem gemeinsamen Ort abgeben|die Zustellung auf Lastenräder verlagern|Lieferautos durch Transportfahrräder ersetzen|Lieferwagen Wohnstraßen blockieren|für einzelne Hauslieferungen einen Aufschlag verlangen
Entscheidung per Los|Landeszentrale|Mitglieder von Bürgerräten zufällig auswählen|die Besetzung von Bürgergremien dem Zufall überlassen|Beschlüsse online zur Abstimmung stellen|digital über Vorlagen abstimmen lassen|bestimmte Bevölkerungsgruppen politisch kaum vertreten sind|Bürgerräte an Gesetzesvorhaben beteiligen
Was der Boden speichert|Forschungsstelle|die Temperatur unter versiegelten Flächen erfassen|die Wärmeentwicklung unter Asphalt messen|überbaute Bachläufe freilegen|verschwundene Gewässer wieder sichtbar machen|sich Innenstädte nachts kaum abkühlen|entsiegelte Flächen bei der Planung bevorzugen
Kreativität auf Abruf|Designakademie|automatisch erstellte Entwürfe kennzeichnen|den Einsatz von Software bei der Gestaltung offenlegen|Künstler für Trainingsmaterial vergüten|Urheber für die Verwendung ihrer Werke beim maschinellen Lernen bezahlen|die Herkunft vieler Entwürfe unklar bleibt|eine Kennzeichnung künstlich erzeugter Bilder verlangen
Auf Umwegen zum Beruf|Hochschule|berufliche Erfahrung als Studienleistung anerkennen|Praxis auf ein Studium anrechnen lassen|Studienleistungen für die Ausbildung nutzen|den Wechsel von der Hochschule in die Lehre erleichtern|vergleichbare Leistungen oft erneut erbracht werden müssen|Ausbildungszeiten auf das Studium anrechnen
Lernen im Schlaf|Schlafambulanz|den Beginn des Unterrichts nach hinten verschieben|den Schultag später beginnen lassen|feste Ruhepausen im Schulalltag verankern|im Stundenplan Zeit zur Erholung vorsehen|sich der Schlafrhythmus im Jugendalter verändert|einen späteren Unterrichtsbeginn einführen
Daten gegen Rabatt|Verbraucherberatung|Einkaufsgewohnheiten für individuelle Preisnachlässe auswerten|nach bisherigen Einkäufen maßgeschneiderte Rabatte anbieten|Kaufprofile auf Wunsch löschen|gespeicherte Kundendaten entfernen lassen|Nutzer den Wert ihrer Daten schwer einschätzen können|Rabatte an die ausdrückliche Einwilligung zur Datennutzung binden
Kultur in der Pause|Konzertagentur|Kurzkonzerte am Arbeitsplatz anbieten|Liveauftritte in Betriebe bringen|Proben für Außenstehende öffnen|Gäste vor der Premiere zuschauen lassen|Berufstätige abends seltener ins Konzert gehen|Unternehmen zur Kulturförderung verpflichten
Sprachwechsel im Büro|Übersetzungsstelle|die Firmensprache auf Englisch umstellen|im Betrieb auf Englisch kommunizieren|interne Unterlagen mehrsprachig veröffentlichen|Dokumente im Unternehmen in mehreren Sprachen bereitstellen|sich Fachkräfte in einer Fremdsprache weniger beteiligen|mehrsprachige Arbeitsverträge vorschreiben
Das Recht auf Ruhe|Gewerkschaft|den Versand dienstlicher Nachrichten nachts unterbrechen|berufliche Nachrichten bis zum Morgen zurückhalten|Rufbereitschaft zusätzlich vergüten|für Erreichbarkeit nach Feierabend mehr zahlen|private und berufliche Zeit zunehmend ineinander übergehen|ein Recht auf Nichterreichbarkeit schaffen
Stadt ohne Werbung|Stadtverwaltung|Plakatwände durch Kunstwerke ersetzen|Bilder anstelle von Reklame aufstellen|Werbeflächen örtlichen Vereinen überlassen|lokalen Gruppen Raum für öffentliche Hinweise geben|Kommunen auf Werbeeinnahmen angewiesen sind|kommerzielle Werbung auf öffentlichen Plätzen einschränken
Offenes Wissen|Universitätsbibliothek|Fachartikel ohne Bezahlschranke zugänglich machen|kostenlosen Zugriff auf Forschungsergebnisse ermöglichen|wissenschaftliche Texte für Laien aufbereiten|Forschung einem breiteren Publikum erklären|kleine Einrichtungen teure Abonnements kündigen müssen|freien Zugang zu öffentlich finanzierter Forschung vorschreiben
Ferien vor der Haustür|Tourismusagentur|unbekannte Ausflugsziele im Umland bewerben|wenig besuchte Orte der Region bekannt machen|den Zugang zu überlasteten Sehenswürdigkeiten begrenzen|Besucherzahlen an beliebten Orten beschränken|die Anwohner unter den Besucherströmen leiden|die Bettenzahl in Ferienorten begrenzen
Alter in Bewegung|Rentenberatung|die Arbeitszeit vor dem Ruhestand schrittweise senken|den Beruf allmählich aufgeben|ältere Fachkräfte als Mentoren einsetzen|Erfahrene mit der Betreuung von Berufseinsteigern betrauen|mit dem Ausscheiden ganzer Jahrgänge Wissen verloren geht|den Übergang in den Ruhestand flexibler gestalten
Gemeinsam statt allein|Wohnungsgenossenschaft|Arbeitszimmer hausweise gemeinsam nutzen|sich im Haus ein Büro teilen|private Wohnflächen zugunsten von Gemeinschaftsräumen verkleinern|für gemeinsam nutzbare Räume auf eigene Fläche verzichten|der Wohnflächenbedarf pro Person wächst|gemeinschaftliche Wohnformen bei der Grundstücksvergabe bevorzugen
Klimakonto|Umweltbehörde|den Ausstoß einzelner Produkte ausweisen|Waren nach ihrer Klimawirkung kennzeichnen|die Kosten von Emissionen auf den Preis umlegen|Umweltbelastungen im Kaufpreis berücksichtigen|Verbraucher die Folgen ihres Konsums schlecht vergleichen können|eine einheitliche Klimakennzeichnung einführen
Im Takt der Stadt|Bahnverwaltung|die Abfahrtszeiten verschiedener Linien aufeinander abstimmen|Umsteigezeiten durch koordinierte Fahrpläne verkürzen|Fahrzeuge nach Bedarf einsetzen|die Zahl der Busse an die Nachfrage anpassen|Verspätungen auf benachbarte Linien übergreifen|die Taktung im Nahverkehr gesetzlich regeln
Ohne Verpackung|Verpackungsindustrie|Mehrwegbehälter verschiedener Anbieter vereinheitlichen|ein gemeinsames System für wiederverwendbare Behälter entwickeln|Rückgaben an beliebigen Verkaufsorten ermöglichen|leere Gefäße unabhängig vom Einkaufsort zurücknehmen|die Reinigung kleiner Mengen teuer ist|Einwegbecher mit einer Abgabe belegen
Wer pflegt morgen|Pflegeschule|Angehörige während der Pflegezeit finanziell absichern|die Einkommensverluste pflegender Familien ausgleichen|Pflegeaufgaben auf lokale Netzwerke verteilen|die Betreuung gemeinschaftlich organisieren|viele Familien berufliche Nachteile befürchten|bezahlte Auszeiten für die Pflege ermöglichen`)
 if(upper)files.splice(0,files.length,...research)
 function news(d,index){
  const [t,p,a,aa,b,bb,why]=d,city=town(index+1),k=(index+slot)%2,sponsors=mix(role),count=7+Math.floor(rnd()*12),limit=count+5,period=pick(['Herbst','Frühjahr','Sommer']),price=pick([16,18,20,24,32]),tag=`${t} in ${city}`,base=index===0?'Pilotversuch':'Zwischenbilanz'
  const scope=mix(['zunächst nur ein Stadtteil','ausschließlich die Innenstadt','mehrere umliegende Gemeinden']),duration=pick([3,4,5,6,8,9])
  const special=mix([
   [`Ausgerechnet ${sponsors[3]} hatte in einer öffentlichen Sitzung erhebliche Zweifel geäußert. Mittlerweile hat sich die Haltung geändert. Ausschlaggebend waren zahlreiche persönliche Briefe, die im Anschluss an den Bericht unserer Zeitung eingingen.`,`Wodurch änderte sich die Haltung im Fall „${t}“?`,'durch schriftliche Reaktionen aus der Bevölkerung','durch Berichte im Fernsehen','durch eine finanzielle Zusage'],
   [`Von einem Fragebogen hatte man sich zunächst einen Überblick versprochen. Nicht einmal ein Zehntel der Bögen kam zurück. Erst als Beschäftigte der ${p} Passanten ansprachen, ergab sich ein brauchbares Bild.`,`Wie gelang die Erhebung in ${city} letztlich?`,'in direkten Gesprächen','mit einer schriftlichen Befragung','durch Auswertung der Anmeldungen'],
   [`Die Unterlagen zum Projekt bleiben im Rathaus einsehbar. Einer Veröffentlichung im Internet steht noch im Wege, dass in zahlreichen Stellungnahmen Privatpersonen namentlich genannt werden. Bevor diese Stellen unkenntlich gemacht sind, bleibt es bei der bisherigen Lösung.`,`Weshalb fehlen die Unterlagen zu „${t}“ im Netz?`,'Die Privatsphäre muss geschützt werden.','Der Gemeinderat hält sie für inhaltlich falsch.','Die technischen Mittel fehlen.'],
   [`Früher hatte man den Erfolg daran gemessen, wie oft die lokale Presse berichtete. Das spielt inzwischen keine Rolle mehr. Stattdessen soll im Abstand von einem Jahr überprüft werden, wie viele der Beteiligten ihre Gewohnheiten dauerhaft verändert haben.`,`Welches Kriterium zählt jetzt bei „${t}“?`,'langfristige Auswirkungen auf den Alltag','die Zahl der Zeitungsberichte','die kurzfristige Nachfrage'],
   [`Statt wie ursprünglich vorgesehen sofort eine feste Geschäftsstelle einzurichten, nutzt man vorübergehend die Räume der ${p}. Damit bleiben Mittel für eine fachliche Begleitung frei, auf die das Team unter keinen Umständen verzichten wollte.`,`Warum wird in ${city} noch kein eigenes Büro eingerichtet?`,'Geld für Beratung soll übrig bleiben.','Der Mietvertrag wurde nicht verlängert.','Die Arbeit soll ausschließlich online erfolgen.'],
   [`In der Öffentlichkeit war der Eindruck entstanden, die Entscheidung über die künftige Ausrichtung sei bereits gefallen. Die ${p} betont dagegen, dass die Empfehlung der Fachleute keineswegs bindend sei. Das letzte Wort hat der Stadtrat.`,`Welchen Einfluss hat die Fachgruppe bei „${t}“?`,'Sie berät das zuständige Gremium.','Sie entscheidet abschließend.','Sie vergibt Aufträge an die Stadt.'],
   [`Die Förderung aus Landesmitteln ist an eine Bedingung geknüpft. Gelingt es nicht, bis zum Jahresende einen privaten Partner zu gewinnen, werden die bereits zugesagten Zuschüsse gestrichen. Mehrere Betriebe haben Interesse gezeigt, unterschrieben hat bisher keiner.`,`Was fehlt in ${city} für die Förderung?`,'eine verbindliche Zusage aus der Wirtschaft','ein Beschluss der Landesregierung','eine öffentliche Ausschreibung']
  ])
  const first=`${city}. Wer in der letzten Zeit die Debatte über „${t}“ verfolgt hat, dürfte sich über den jüngsten Beschluss wundern. Noch im ${period} wollte man ${work(d,1-k)}. Dafür fand sich allerdings keine Mehrheit. Auf Initiative der Einrichtung „${p}“ soll man nun ${work(d,k)}. Hintergrund ist die Beobachtung, dass ${why}.`
  const facts=[
   [first,`Was ist in ${city} jetzt vorgesehen?`,aim(d,k),aim(d,1-k),'die Arbeit an dem Vorhaben ganz beenden'],
   [`Ursprünglich hatten sich ${limit} Gruppen gemeldet. Fünf zogen ihre Bewerbung zurück. Von den übrigen Teams wurde keines abgewiesen. Die Hälfte der Ausgaben übernimmt die Stadt, den Rest trägt ${sponsors[0]}. ${duration} Monate bleiben nun bis zur ersten Auswertung.`,`Wie viele Gruppen nehmen an „${t}“ teil?`,String(count),String(limit),String(count-2)],
   ...special.slice(0,upper?4:1)
  ]
  return block(upper?3:2,`${base} · ${tag}`,facts.map(x=>x[0]).join('\n\n'),facts.map(([s,...q])=>choice(...q)))
 }

return upper? [news(file(0),0),statutes()] : [narrative(false),news(file(2),0),news(file(3),1),ads(),statutes(),narrative(true)]
}
