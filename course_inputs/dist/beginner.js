// Adult A1 and A2. Fixed seed, original scenarios. Images represented by captioned symbols.
function beginnerSections(L,n){
const basic=L==='A1', R=[],H=[], rows=s=>s.trim().split('\n').map(r=>r.split('|')), words=s=>s.split(' ')
let seed=n*83571+(basic?6181:25611)
function int(max){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return Math.floor(seed*max/4294967296)}
const mix=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=int(i+1);[b[i],b[j]]=[b[j],b[i]]}return b}
const pick=a=>a[int(a.length)],cap=s=>s[0].toUpperCase()+s.slice(1)
const choose=(ask,answer,...rest)=>({ask,answer,options:mix([answer,...rest])})
const binary=(right,wrong,yn=false)=>{let options=yn?['Ja','Nein']:['Richtig','Falsch'],j=int(2);return {ask:j?wrong:right,answer:options[j],options}}
const read=(part,label,text,...qs)=>R.push({part,label,text,qs,plays:0})
const hear=(part,label,text,...qs)=>H.push({part,label,text,qs,plays:(basic?[2,1,2]:[2,1,1,2])[part-1]})
const names=mix(words('Lars Sonia Lena Zoé Karin Mia Tarek Tom Paula Paul Julia Ana Markus Vera Dario Nina Ben Doris André Kira Robert Leo Kathi Nico Beate Britta Sven Omar Alina Anne Noah Theo Marc Julia Claudia Hannes Till Vera Nora Samir Lukas Petra Mehmet Sandra Simon Amelie Felix Rosa Elena Tobias Jonas').filter((v,i,a)=>a.indexOf(v)===i))
const towns=mix(words('Dresden Berlin München Köln Hamburg Nürnberg Trier Mainz Bremen Lübeck Stuttgart Augsburg Bonn Kiel Essen Dortmund Mannheim Aachen Potsdam Leipzig Frankfurt Rostock Ulm Erfurt Münster Wuppertal Düsseldorf Karlsruhe Wiesbaden Bochum Oldenburg Innsbruck Graz Linz Wien Basel Bern Zürich Luzern Freiburg Salzburg'))
const [a,b,c,d,e,f,g,h]=names,[town,city,away,home]=towns
const days=words('Montag Dienstag Mittwoch Donnerstag Freitag Samstag Sonntag')
const [day,day2,day3,day4,day5]=mix(days)
const [x,y,z,w]=mix(['am Bahnhof','vor der Kirche','im Park','am Markt','neben der Schule','am Hafen','vor der Post','hinter dem Hotel','vor dem Bahnhofskiosk','im Einkaufszentrum','beim Stadtmuseum','an der Hauptstraße','neben der Bank','am Fluss','an der Haltestelle','beim Rathaus','am See','am Schloss','vor dem Kino'])
const [bus,bus2,bus3]=mix([3,4,7,8,9,11,12,14,15,17,19,20,23,25,26,28,30,32,34,35,40,41,42,46])
const [at,at2,at3]=mix([10,11,12,13,14,15,16,17,18,19,20])
const euro=10+int(35),cost=euro+5
const projects=rows(`Radstation|alte Fahrräder reparieren|in einer Garage|Werkzeug|eine Tour am Fluss machen|Räder wieder fit machen|ein Rad mieten
Gartenfreunde|Gemüse für die Nachbarn anbauen|auf einem Schulhof|Pflanzen|einen neuen Garten am See anlegen|Lebensmittel selbst produzieren|Blumen bestellen
Sprachcafé|mit anderen Deutsch sprechen|in einem Café|Wörterbücher|ein Treffen mit Gästen aus Wien organisieren|die Sprache im Gespräch üben|eine Prüfung bezahlen
Kochrunde|für Familien günstig kochen|in einer Schulküche|Töpfe|ein Buch mit Rezepten schreiben|preiswerte Mahlzeiten vorbereiten|ein Restaurant suchen
Hundehilfe|mit Hunden spazieren gehen|in einem Tierheim|Hundeleinen|ein Fest für Tierfreunde feiern|Hunde nach draußen bringen|einen Hund kaufen
Lesepaten|Kindern aus Büchern vorlesen|in einer Bibliothek|Kinderbücher|eine bekannte Autorin einladen|Geschichten für Kinder lesen|eine Zeitung drucken
Spieleabend|zusammen neue Spiele ausprobieren|in einer Jugendherberge|Spielkarten|einen Wettbewerb planen|unbekannte Spiele kennenlernen|ein Sportstudio eröffnen
Musiktreff|zusammen Lieder singen|in einer Kirche|Noten|ein Konzert auf dem Markt geben|in einer Gruppe singen|Instrumente verkaufen
Tanzwerkstatt|alte Tänze lernen|in einer Sporthalle|Musik|bei einem Stadtfest tanzen|Tänze von früher üben|eine Band gründen
Stadtradio|Menschen aus der Stadt interviewen|in einem Büro|Mikrofone|eine eigene Sendung für Kinder machen|Leuten aus dem Ort Fragen stellen|einen Fernseher reparieren
Filmgruppe|kurze Filme drehen|in einer alten Fabrik|Kameras|die Filme im Kino zeigen|eigene Videos machen|Karten fürs Theater kaufen
Nähstube|aus alten Kleidern Taschen machen|in einer Wohnung|Nähmaschinen|die Taschen auf dem Markt anbieten|Stoff noch einmal benutzen|neue Kleider bestellen
Stadtkunst|graue Wände bunt machen|in einer Unterführung|Farben|eine Ausstellung organisieren|Farbe in die Stadt bringen|eine Wohnung vermieten
Lauftreff|für den ersten Marathon trainieren|in einem Stadtpark|Sportschuhe|bei einem großen Lauf starten|sich auf ein langes Rennen vorbereiten|ein Auto gewinnen
Wasserfreunde|Erwachsenen das Schwimmen zeigen|in einem Freibad|Handtücher|einen Kurs für Eltern anbieten|Schwimmunterricht geben|Boote bauen
Hofbäckerei|eigenes Brot backen|auf einem Bauernhof|Mehl|einen größeren Ofen kaufen|Brot selbst herstellen|Torten liefern
Naturteam|Müll im Wald sammeln|auf einem Waldweg|Handschuhe|auch den Strand sauber machen|den Wald sauber halten|einen Parkplatz bauen
Schachklub|Kindern Schach beibringen|in einer Grundschule|Schachspiele|gegen andere Schulen spielen|Schachunterricht für Kinder geben|Computerspiele testen
Nachbarschaftshilfe|für ältere Menschen einkaufen|in einem Wohnhaus|Einkaufstaschen|auch bei der Gartenarbeit helfen|Besorgungen für Senioren machen|ein Kaufhaus leiten
Möbelteam|gebrauchte Möbel verschenken|in einer Lagerhalle|Regale|einen zweiten Laden eröffnen|Tische und Stühle kostenlos abgeben|teure Küchen kaufen
Fotoclub|alte Häuser fotografieren|in einer Altstadt|Kameras|einen Kalender machen|Fotos von Gebäuden machen|Baupläne zeichnen
Schulweg|Kinder zu Fuß zur Schule begleiten|in einem Dorf|Warnwesten|weitere Eltern für die Gruppe finden|mit Kindern zur Schule gehen|einen Bus fahren
Technikhilfe|Senioren das Internet erklären|in einem Altenheim|Computer|auch Fragen zu Handys beantworten|älteren Leuten online helfen|Computer verkaufen
Bühne frei|ein eigenes Stück spielen|in einem Keller|Kostüme|im Sommer draußen auftreten|selbst Theater machen|ein Kino besuchen
Stadtgeschichte|Erinnerungen an früher sammeln|in einem Museum|alte Fotos|eine Internetseite bauen|Geschichten aus der Vergangenheit sammeln|neue Nachrichten schreiben
Kleiderbörse|Kleidung tauschen|in einer Schule|Kleiderbügel|einen Markt für Kindersachen organisieren|Sachen zum Anziehen wechseln und weitergeben|Kleidung teuer verkaufen
Holzwerkstatt|einfache Möbel bauen|in einer Werkstatt|Bretter|einen Tisch für die Schule bauen|Möbel selbst machen|eine Küche putzen
Bergfreunde|mit Anfängern wandern|in einem kleinen Tal|Wanderkarten|eine Woche in die Berge fahren|leichte Wanderungen für neue Mitglieder anbieten|im Winter Ski verkaufen
Mittagstisch|Essen an Menschen ohne Wohnung verteilen|in einem Gemeindehaus|Teller|im Winter jeden Tag Suppe anbieten|Menschen auf der Straße etwas zu essen geben|ein teures Hotel bauen
Reisegruppe|günstige Ausflüge mit dem Zug planen|in einer Bahnhofshalle|Fahrpläne|zusammen ans Meer fahren|billige Bahnreisen vorbereiten|Flugtickets buchen
Badmintonrunde|in kleinen Gruppen Badminton spielen|in einer Turnhalle|Schläger|ein Turnier für Familien veranstalten|gemeinsam Badminton üben|ein Stadion bauen
Tierschutz|kleine Häuser für Vögel bauen|in einer Scheune|Holz|die Häuser in Schulen verteilen|Vögeln einen Platz zum Wohnen geben|Katzen mitbringen
Fahrradschule|Erwachsenen das Radfahren beibringen|auf einem Parkplatz|Helme|einen Kurs für Eltern und Kinder starten|Radfahren mit Anfängern üben|Autos waschen
Bücherbus|Bücher in kleine Dörfer bringen|in einem Bus|Romane|auch Hörbücher verleihen|Menschen auf dem Land mit Büchern versorgen|ein Reisebüro eröffnen
Kinderkunst|mit Kindern Bilder malen|in einem Atelier|Pinsel|die Bilder im Rathaus zeigen|Kindern beim Malen helfen|Wände reinigen
Briefkontakt|Briefe an einsame Menschen schreiben|in einem Schreibwarengeschäft|Briefmarken|die Menschen persönlich besuchen|mit Menschen per Post Kontakt halten|Pakete abholen
Seefreunde|mit dem Boot fahren lernen|an einem See|Schwimmwesten|auf dem Meer segeln|erste Erfahrungen auf dem Wasser sammeln|einen Hafen bauen
Kulturteam|neuen Nachbarn die Stadt zeigen|in einem Jugendzentrum|Stadtpläne|einen Rundgang in drei Sprachen anbieten|Führungen für neue Einwohner machen|eine Wohnung suchen
Kaffeepause|Geld für eine Schule sammeln|in einer Bäckerei|Kaffeetassen|neue Bücher für die Schule bezahlen|eine Schule mit Geld unterstützen|Kaffee im Ausland kaufen
Fitness im Freien|draußen zusammen Sport machen|auf einer Wiese|Sportmatten|eine Gruppe für Senioren gründen|an der frischen Luft trainieren|ein Fitnessstudio mieten`)
const project=i=>projects[(n-1+i)%40]
const [title,goal,origin,item,future,aim,wrongAim]=project(0)
const [second,goal2,origin2,item2,future2,aim2,wrong2]=project(13)
const [third,goal3,origin3,item3,future3,aim3,wrong3]=project(26)
const [reason,r2,r3]=mix(['es stark regnet','der Bus nicht fährt','der Schlüssel fehlt','viele Leute krank sind','wir kein Auto haben','die Straße gesperrt ist','die Heizung kaputt ist','wir Besuch bekommen','wir heute arbeiten müssen','die Kinder Ferien haben'])
const [vehicle,v2,v3]=mix(['mit der Bahn','mit dem Rad','mit dem Bus','zu Fuß','mit dem Auto','mit der Straßenbahn','mit dem Taxi','mit der U-Bahn'])
const [task,t2,t3]=mix(['Kaffee kochen','Gäste begrüßen','Getränke kaufen','ein paar Fotos machen','Stühle holen','die Tische sauber machen','Plakate malen','Musik aussuchen','das Programm schreiben','die Tür öffnen','Blumen auf die Tische stellen','Brot mitbringen','Einladungen verschicken','die Adresse im Internet ändern'])
const [thing,obj2,obj3]=mix(['eine Tasche','eine Jacke','ein Buch','einen Koffer','einen Regenschirm','ein Handy','eine Uhr','eine Brille','ein Fahrrad','eine Gitarre','ein Radio','eine Kamera','einen Schlüssel','einen Kalender','ein Wörterbuch'])
const [color,color2,color3]=mix(words('rot grün gelb blau grau weiß schwarz braun rosa'))
const [place,p2,p3]=mix(['in der Küche','im Büro','im Bad','auf dem Balkon','in der Garage','im Garten','im Keller','im Wohnzimmer','im Kinderzimmer','im Schlafzimmer','im Flur'])
const [food,food2,food3]=mix(words('Suppe Pizza Salat Brot Reis Käse Fisch Fleisch Nudeln Kartoffeln Tomaten Brötchen Obst Eis Kuchen Äpfel Bananen Gemüse'))
const [drink,drink2,drink3]=mix(['Tee','Milch','Kaffee','Orangensaft','Wasser','Apfelsaft','Limonade','Kakao'])
const [job,j2,j3]=mix(['im Krankenhaus','im Hotel','in der Apotheke','im Restaurant','im Supermarkt','in der Schule','bei der Post','bei der Zeitung','bei der Polizei','am Flughafen','in der Bank','in der Bäckerei','im Kindergarten','in der Stadtbibliothek'])
const service=rows(`Blumen|einen Strauß für die Hochzeit bestellen|Rosen kaufen|Blumen für den Balkon suchen
Schlüsseldienst|einen zweiten Wohnungsschlüssel machen lassen|Ihre Tür öffnen lassen|ein neues Schloss für die Haustür kaufen
Schuhreparatur|Ihre Stiefel reparieren lassen|Ihre Sportschuhe in Ordnung bringen lassen|neue Sohlen für Ihre Schuhe bestellen
Reisebüro|einen Urlaub am Meer buchen|eine Fahrt nach Spanien planen|eine Flugreise für die Familie buchen
Spielzeug|eine Puppe für ein Kind kaufen|ein kleines Auto zum Spielen suchen|einen Ball für ein Baby kaufen
Buchhandlung|einen Roman kaufen|ein Wörterbuch bestellen|ein Buch über Tiere finden
Schmuck|einen Ring kaufen|eine Kette für Ihre Mutter finden|Ohrringe für eine Freundin suchen
Apotheke|Medikamente kaufen|Tabletten gegen Kopfschmerzen holen|einen Tee gegen Husten kaufen
Fotoservice|Bilder vom Handy drucken lassen|ein Passfoto machen lassen|ein Album mit Urlaubsfotos bestellen
Backwaren|Brötchen für das Frühstück holen|ein frisches Brot kaufen|eine Torte bestellen
Damenmode|ein Kleid kaufen|eine Bluse anprobieren|einen Rock für Ihre Schwester suchen
Herrenmode|einen Anzug kaufen|ein Hemd für Ihren Vater suchen|eine Hose für Ihren Mann finden
Kinderkleidung|eine Jacke für Ihren kleinen Sohn suchen|eine Mütze für ein Baby kaufen|einen Pullover für Ihre kleine Tochter finden
Elektronik|einen neuen Fernseher kaufen|einen Computer vergleichen|einen Drucker suchen
Möbel|ein Bett bestellen|einen Schreibtisch kaufen|einen Sessel für das Wohnzimmer suchen
Schreibwaren|Briefpapier kaufen|einen Kugelschreiber suchen|ein neues Heft kaufen
Café|sich bei einem Getränk ausruhen|mit Freunden Kaffee trinken|vor Ort Kuchen essen
Post|ein Paket nach Italien schicken|Briefmarken kaufen|einen Brief nach England schicken
Friseur|sich die Haare schneiden lassen|eine neue Frisur ausprobieren|sich die Haare färben lassen
Kartenverkauf|Karten für das Theater kaufen|ein Ticket für ein Konzert suchen|zwei Plätze für eine Oper reservieren
Fahrradladen|ein Rad für Ihr Kind kaufen|einen Fahrradhelm suchen|eine neue Klingel für Ihr Rad kaufen
Musikgeschäft|eine Gitarre kaufen|ein Klavier ausprobieren|Noten für ein Lied suchen
Taschen und Koffer|einen Rucksack für die Reise suchen|neues Gepäck kaufen|eine Handtasche finden
Sportartikel|einen Fußball kaufen|einen Schläger für Tennis suchen|eine Matte für Yoga kaufen
Haushalt|einen Topf kaufen|neue Teller suchen|Gläser für die Küche finden
Optik|eine neue Brille kaufen|Ihre Augen testen lassen|Kontaktlinsen bestellen
Supermarkt|Gemüse für eine Suppe holen|Milch kaufen|Reis für das Abendessen kaufen
Bank|Geld abheben|ein Konto eröffnen|Geld wechseln
Zeitungen|eine Zeitschrift kaufen|die Nachrichten von heute auf Papier lesen|ein Magazin über Autos finden
Heimtextilien|neue Handtücher kaufen|Vorhänge für ein Zimmer suchen|ein Kissen für Ihr Sofa finden
Parfümerie|einen Duft für Ihre Mutter suchen|Lippenstift kaufen|eine Creme für das Gesicht finden
Tierbedarf|Futter für Ihre Katze kaufen|ein Bett für Ihren Hund suchen|ein Aquarium kaufen
Wäscherei|einen Anzug reinigen lassen|die Hemden bügeln lassen|eine Jacke waschen lassen
Uhrengeschäft|eine Armbanduhr kaufen|eine Uhr reparieren lassen|einen Wecker suchen
Lampen|Licht für Ihren Schreibtisch suchen|eine Stehlampe kaufen|eine Lampe für die Decke finden
Autovermietung|einen Wagen für einen Tag buchen|ein Auto für das Wochenende mieten|einen Mietwagen für die Ferien suchen
Mobilfunk|ein neues Handy kaufen|einen Telefonvertrag ändern|eine SIM-Karte kaufen
Gartenbedarf|einen Sonnenschirm für den Garten suchen|eine Schaufel kaufen|einen großen Topf für Pflanzen suchen
Fundbüro|nach Ihrem verlorenen Handy fragen|eine gefundene Tasche abgeben|Ihren verlorenen Schlüssel suchen
Information|nach einem Weg fragen|einen Plan vom Kaufhaus holen|eine Frage zu den Öffnungszeiten stellen`)
const department=(j)=>service[(n-1+j)%40]


if(basic){
 const messages=[
 [`Hallo ${a},\nendlich habe ich frei! Am ${day} komme ich ${vehicle} nach ${town}. Ich bin gegen ${at} Uhr da. Können wir uns ${x} treffen? Ich bleibe nur zwei Tage. Mein Bruder kommt am ${day2} und fährt dann mit mir nach ${away}.\nBis bald!\n${b}`,binary(`${b} fährt ${vehicle} nach ${town}.`,`${b} kommt ${v2} nach ${town}.`),binary(`${b} möchte ${a} ${x} sehen.`,`${b} wartet ${y} auf ${a}.`),binary(`${b} will mit dem Bruder weiterfahren.`,`${b} kommt zusammen mit dem Bruder an.`)],
 [`Liebe Leute,\nam ${day} feiere ich meinen Geburtstag ${x}. Wir fangen um ${at} Uhr an. Für ${food} und ${drink} sorge ich. Wer kann noch ${food2} mitbringen? Meine Schwester ${a} kommt auch. Sie macht die Musik. Bitte sagt mir heute noch, ob ihr kommt.\n${b}`,binary(`${b} feiert ${x}.`,`Die Feier ist ${y}.`),binary(`${b} bringt ${drink} mit.`,`Die Gäste sollen ${drink} mitbringen.`),binary(`${a} macht die Musik.`,`${b} braucht noch jemanden für die Musik.`)],
 [`Hallo ${a},\nheute bin ich schon um ${at} Uhr zu Hause. Morgen muss ich wieder ${job} arbeiten. Willst du heute mit mir ${food} essen? Es gibt auch ${drink}. Bring bitte ${food2} mit. Danach können wir noch zu ${c} gehen.\nLiebe Grüße aus ${town}\n${b}`,binary(`${b} arbeitet morgen ${job}.`,`${b} hat morgen frei.`),binary(`${a} soll ${food2} mitbringen.`,`${a} soll ${drink} mitbringen.`),binary(`Nach dem Essen möchte ${b} zu ${c}.`,`${b} möchte erst ${c} besuchen und dann essen.`)],
 [`Hi ${a},\nich wohne jetzt in ${town}, gleich ${x}. Die Wohnung ist klein, aber schön. Ich brauche nur noch ${thing}. Das kaufe ich am ${day} auf dem Markt. Am ${day2} habe ich Zeit. Kommst du dann mal vorbei? ${c} bringt Kuchen mit!\n${b}`,binary(`${b} hat eine neue Wohnung.`,`${b} sucht noch eine Wohnung in ${town}.`),binary(`${b} will ${thing} kaufen.`,`${b} möchte ${thing} verkaufen.`),binary(`${a} kann am ${day2} zu ${b} kommen.`,`${b} möchte am ${day2} zu ${a} kommen.`)],
 [`Hallo ${a},\nich bin ab ${day} eine Woche in ${city}. Du hast ja meinen Schlüssel. Kannst du bitte jeden Tag nach meiner Katze sehen? Das Essen steht ${place}. Die Blumen auf dem Balkon brauchen kein Wasser. Das macht schon ${c}.\nDanke!\n${b}`,binary(`${b} fährt für sieben Tage weg.`,`${b} bleibt einen Monat in ${city}.`),binary(`${a} soll der Katze helfen.`,`${a} soll die Katze mit nach ${city} nehmen.`),binary(`${c} kümmert sich um die Blumen.`,`${a} soll den Blumen Wasser geben.`)]]
 read(1,'Private Nachricht',...messages[(n-1)%5])
 const mails=[
 [`Guten Tag,\nvielen Dank für Ihre Anmeldung bei „${title}“. Wir wollen zusammen ${goal}. Die Gruppe trifft sich jeden ${day3} ${z}. Bitte bringen Sie ${item} mit. Die Teilnahme kostet nichts.\nIhr Team aus ${city}`,binary(`Das Treffen ist ${z}.`,`Die Gruppe trifft sich immer am ${day4}.`),binary('Man muss nichts bezahlen.',`Die Teilnahme kostet ${euro} Euro.`)],
 [`Guten Tag,\nSie haben bei uns ${obj2} bestellt. Leider ist der Artikel in der Farbe ${color} nicht mehr da. Wir haben nur noch die Farbe ${color2}. Ist das für Sie in Ordnung? Bitte schreiben Sie uns bis ${day3}.\nKundenservice ${city}`,binary(`Die Farbe ${color} ist ausverkauft.`,`Der Artikel ist nur in der Farbe ${color3} da.`),binary(`Man soll bis ${day3} antworten.`,`Man soll den Artikel am ${day3} abholen.`)],
 [`Guten Tag,\nSie können am ${day3} in unser Hotel kommen. Ihr Zimmer ist ab ${at3} Uhr frei. Der Preis von ${cost} Euro ist mit Frühstück. Hunde dürfen leider nicht ins Hotel. Vom Bahnhof nehmen Sie den Bus Nummer ${bus}.\nHotel ${city}`,binary(`Das Zimmer ist ab ${at3} Uhr fertig.`,`Die Gäste dürfen ihren Hund mitbringen.`),binary(`Das Frühstück kostet nichts extra.`,`Der Bus zum Hotel hat die Nummer ${bus2}.`)],
 [`Guten Tag,\nwir suchen noch Hilfe für unser Fest in ${away}. Können Sie am ${day3} ${task}? ${d} kann ${t2}. Wir treffen uns um ${at3} Uhr ${z}. Sie bekommen später eine E-Mail mit dem Programm.\nViele Grüße\n${e}`,binary(`${d} kann ${t2}.`,`${d} übernimmt alle Aufgaben allein.`),binary(`Das Programm kommt per E-Mail.`,`Das Programm kommt mit der Post.`)],
 [`Guten Tag,\nunser Büro ${z} bleibt am ${day3} geschlossen. Sie können Ihre Fahrkarte nach ${city} am ${day4} abholen. Sie kostet für Erwachsene ${cost} Euro, für Kinder ${euro} Euro. Bitte bringen Sie Ihren Pass mit.\nIhr Reiseteam`,binary(`Am ${day3} ist das Büro zu.`,`Man kann die Karte schon am ${day3} abholen.`),binary(`Kinder zahlen weniger als Erwachsene.`,`Ein Erwachsener bezahlt ${euro} Euro.`)]]
 read(1,'E-Mail',...mails[(n-1+Math.floor((n-1)/5))%5])
 const webJobs=[
  [0,1,`${town} · Bestellen Sie bequem von zu Hause aus. Lieferung in die ganze Stadt.`,`${city} · Wir sind auch samstags für Sie da.`,`in ${town}`,`in ${city}`],
  [7,2,`Montag bis Freitag von 8 bis 18 Uhr. Jetzt auch am Samstag bis 16 Uhr geöffnet.`,`Unser Team ist von Montag bis Freitag für Sie da. Am Wochenende geschlossen.`,`am Samstag`,`am Wochenende`],
  [14,3,`Unser Geschäft finden Sie ${x}. Beratung vor Ort und am Telefon.`,`Besuchen Sie uns ${y}. Große Auswahl und günstige Preise.`,x,y],
  [21,1,`Jetzt neu. Am ${day3} von 10 bis 20 Uhr ohne Pause geöffnet.`,`Am ${day3} müssen wir leider schon um 12 Uhr schließen.`,`am ${day3} um 17 Uhr`,`am ${day3} um 18 Uhr`],
  [28,2,`Bei uns können Sie mit Karte oder bar bezahlen. Fragen Sie an der Kasse.`,`Leider ist unser Gerät kaputt. Heute ist nur Barzahlung möglich.`,`heute mit Karte zahlen und`,`mit Bargeld zahlen und`]
 ]
 // Two adverts with a specific service and one decisive constraint.
 for(let [j,k,right,bad,when] of mix(webJobs)){
  let dep=department(j),other=department(j+3)
  let prompt=`Sie möchten ${when} ${dep[k]}.`
  if(j===28)prompt=`Sie möchten ${dep[k]} und haben nur Ihre Bankkarte dabei.`
  let choice=int(2), ads=[dep[0]+' · '+right,(int(2)?dep[0]:other[0])+' · '+bad]
  if(choice)ads.reverse()
  read(2,'Internet · Welche Seite passt?',`a) ${ads[0]}\n\nb) ${ads[1]}`,{ask:prompt,answer:['a','b'][choice],options:['a','b']})
 }
 let signs=[
 [`${department(5)[0]} · Heute Mittagspause von 12 bis 14 Uhr. Ab 14 Uhr sind wir wieder für Sie da.`, 'Um 13 Uhr ist hier geschlossen.','Sie können hier heute um 13 Uhr einkaufen.'],
 [`${department(17)[0]} ${city} · Wir ziehen um. Ab ${day2} finden Sie uns ${y}, nicht mehr ${x}.`,`Ab ${day2} ist die neue Adresse ${y}.`,`Am ${day2} finden Sie uns noch ${x}.`],
 [`Bus ${bus} nach ${home} · Sonntags nur alle 30 Minuten. Montag bis Samstag alle 15 Minuten.`,`Am Samstag fährt der Bus viermal in der Stunde.`,`Am Sonntag fährt der Bus viermal in der Stunde.`],
 [`Eingang ${department(32)[0]} · Bitte benutzen Sie die Tür ${z}. Dieser Eingang ist heute geschlossen.`,`Sie müssen heute den Eingang ${z} nehmen.`,`Sie können heute durch diese Tür gehen.`],
 [`Zimmer in ${away} frei · Für zwei Personen. ${cost} Euro pro Nacht. Haustiere willkommen!`,`Hier können Sie mit einem Hund übernachten.`,`Das Zimmer ist nur für eine Person.`],
 [`Stadtfest ${town} · Kinder bis 12 Jahre frei. Alle anderen zahlen ${euro} Euro.`,`Ein Kind von zehn Jahren kommt kostenlos hinein.`,`Eltern mit Kindern zahlen nichts.`],
 [`${department(23)[0]} · Sonderangebot am ${day}. Zwei Artikel zum Preis von einem.`,`Am ${day} bezahlt man für zwei Artikel nur einen.`,`Man muss am ${day} drei Artikel kaufen, um zu sparen.`],
 [`U-Bahn ${bus3} · Ab ${day} fährt hier für eine Woche nur der Bus. Haltestelle ${w}.`,`Am ${day} müssen Sie den Bus nehmen.`,`Am ${day} können Sie hier mit der U-Bahn fahren.`],
 [`Praxis ${names[8]} · Bitte rufen Sie vor Ihrem Besuch an. Termine nur am Telefon.`,`Sie müssen vorher anrufen.`,`Hier bekommt man einen Termin im Internet.`],
 [`${city} liest · Bücher für Kinder im ersten Stock. Im Erdgeschoss finden Sie Zeitungen und Zeitschriften.`,`Für ein Kinderbuch müssen Sie nach oben gehen.`,`Die Zeitungen finden Sie im ersten Stock.`]
 ]
 signs[(n-1)%2?0:9][0]+=' '+town+'.'
 for(let i=0;i<5;i++){let [s,r,t]=signs[i*2+((n-1)>>i&1)]
 read(3,'Hinweis · Richtig oder falsch?',s,binary(r,t))}
}else{
 const years=2+int(6),meet=int(3),fees=int(3),start=int(3),source=int(3),next=int(3)
 const sourceInfos=[
  [`Angefangen hat alles ${origin}. Damals hatten ${a} und drei Freunde einfach Lust, etwas gemeinsam zu machen. Niemand dachte an einen großen Verein.`, 'eine Gruppe von Freunden','die Stadtverwaltung','eine Firma'],
  [`Eigentlich war es eine Idee der Stadt. In einem Brief fragte sie, wer mitmachen möchte. ${a} war sofort dabei. Die ersten Treffen fanden ${origin} statt.`, 'die Stadtverwaltung','ein Sportverein','eine Familie'],
  [`Die Idee dazu kam von Schülern. Im Unterricht suchten sie nach einem Projekt für den Sommer. ${a} half ihnen, das erste Treffen ${origin} zu organisieren.`, 'eine Schulklasse','die Eltern','eine Gruppe von Lehrern']]
 const schedule=[
  [`Früher trafen sich alle nur einmal im Monat. Jetzt ist es jede Woche so weit, immer am ${day} ${x}.`, 'einmal pro Woche','einmal im Monat','jeden Tag'],
  [`Bei den ersten Treffen ${x} waren nur zehn Leute dabei. Jetzt kommen so viele, dass der Platz dort nicht mehr reicht. Deshalb trifft man sich jetzt zweimal im Monat ${y}.`, 'zweimal im Monat','zweimal pro Woche','jeden Abend'],
  [`Im Winter ist Pause, aber im Sommer trifft man sich ${x} an jedem Wochenende zweimal, am Samstag und am Sonntag. So finden auch Leute mit wenig Zeit einen Termin.`, 'zweimal in der Woche','einmal im Monat','nur sonntags']]
 const prices=[
  [`Anfangs zahlte jeder ${euro} Euro. Heute macht ein Geschäft aus ${town} das für die ganze Gruppe. Für die Teilnehmer ist das Angebot also kostenlos.`, 'niemand aus der Gruppe','nur Erwachsene','alle Teilnehmer'],
  [`Bis zum letzten Jahr war alles kostenlos. Nun müssen alle Erwachsenen für das ganze Jahr ${cost} Euro bezahlen. Für Kinder bleibt es gratis.`, 'nur Erwachsene','niemand aus der Gruppe','nur Kinder'],
  [`Bisher hat die Stadt alle Kosten übernommen. Leider gibt es diese Hilfe nicht mehr. Jedes Mitglied, auch jedes Kind, bezahlt jetzt ${euro} Euro im Jahr.`, 'jedes Mitglied','nur Erwachsene','nur neue Mitglieder']]
 const [src,...q1]=sourceInfos[source],[tim,...q2]=schedule[meet],[fee,...q3]=prices[fees]
 const requirement=pick([['Schreiben Sie uns vor dem ersten Besuch eine kurze E-Mail.','vorher eine Nachricht schicken','erst ein Formular im Rathaus abgeben','einfach ohne Anmeldung kommen'],['Eine Anmeldung ist nicht nötig. Kommen Sie einfach vorbei!','direkt zum Treffen kommen','vorher anrufen','eine Mail an die Stadt schreiben'],['Melden Sie sich bitte telefonisch im Büro an. Mails können wir zurzeit nicht lesen.','vorher anrufen','sich per E-Mail anmelden','ohne Anmeldung vorbeikommen']])
 read(1,'Lokalzeitung · Was ist richtig?',`${town} · ${title} wird ${years} Jahre alt\n\nWer in ${town} wohnt, kennt den Namen „${title}“ vielleicht schon. Seit ${years} Jahren gibt es die Gruppe. „Wir wollen ${goal}“, erklärt ${a} im Gespräch mit unserer Zeitung.\n\n${src} ${tim} Die Teilnehmer kommen heute sogar aus ${city}. Manche fahren über eine Stunde, um dabei zu sein. „Das ist für mich immer noch eine Überraschung“, sagt ${a}.\n\n${fee} Für das nächste Jahr hat die Gruppe schon konkrete Pläne. Sie möchte ${future}. Doch dafür braucht sie noch mehr Hilfe. Wer mitmachen möchte, kann sich direkt an das Team wenden. „${requirement[0]}“`,
 choose(`Was wollen die Leute von „${title}“?`,aim,wrongAim,aim2),
 choose('Von wem kam die Idee für das Projekt?',...q1),
 choose('Wie oft trifft sich die Gruppe jetzt im Sommer?',...q2),
 choose('Wer muss zurzeit selbst etwas bezahlen?',...q3),
 choose(`Was sollen Interessierte in ${town} zuerst tun?`,...requirement.slice(1)))
 const floors=['UG','EG','1. Stock','2. Stock','3. Stock','4. Stock']
 let chosen=[0,7,14,21,28].map(j=>department(j)),contents=mix([...chosen,...mix(service.filter(row=>!chosen.includes(row))).slice(0,25)])
 let text=floors.map((floor,i)=>floor+' · '+contents.slice(5*i,5*i+5).map(x=>x[0]).join(', ')).reverse().join('\n\n')
 let tasks=mix(chosen).map(row=>{
 let k=Math.floor(contents.indexOf(row)/5), others=mix(floors.filter(v=>v!==floors[k])),omit=int(3)===0
 let options=[...mix([omit?others[1]:floors[k],others[0]]),'anderer Stock']
 return {ask:`Sie möchten ${pick(row.slice(1))}.`,options,answer:omit?options[2]:floors[k]}
 })
 read(2,'Kaufhaus · In welchen Stock gehen Sie?',`Einkaufszentrum ${town} · Wegweiser\n\n${text}`,...tasks)
 const [where,one,two]=mix([['bei meiner Tante','bei Verwandten'],['in einer Jugendherberge','in einer Unterkunft für junge Leute'],['in einem Zimmer bei einer Familie','bei einer Gastfamilie'],['bei alten Schulfreunden','bei Freunden aus der Schulzeit']])
 const [problem,pb,wr1,wr2]=pick([
 [`Auf der Reise habe ich leider ${thing} im Zug liegen lassen. Zum Glück hat jemand die Sache gefunden und am Schalter abgegeben. Ich konnte sie heute abholen.`,'Etwas ging unterwegs verloren.','Der Zug kam viel zu spät.','Der Fahrpreis war zu hoch.'],
 [`Am ersten Abend fand ich den Weg zur Unterkunft nicht. Mein Handy war leer. Ein Taxifahrer erklärte mir dann, wo ich hinmusste. Dabei war es kaum fünf Minuten zu Fuß!`,'Die Adresse war schwer zu finden.','Es gab kein freies Zimmer.','Ein Taxi war zu teuer.'],
 [`Leider kam ich erst spät in der Nacht an. Mein Zug hatte zwei Stunden Verspätung. Dabei hatte ich extra einen frühen Zug gebucht!`,'Die Ankunft war später als geplant.','Die Fahrkarte war falsch.','Im Zug war kein Platz frei.'],
 [`Am zweiten Tag hatte ich starke Kopfschmerzen und musste im Bett bleiben. Zum Glück war am nächsten Morgen wieder alles in Ordnung.`,'Ein Tag fiel wegen Krankheit aus.','Das Bett war kaputt.','Ein Freund musste zum Arzt.']])
 const [wish,request,not1,not2]=pick([
 [`Kannst du bitte ${obj3} für mich besorgen? Ich gebe dir das Geld, sobald ich wieder da bin.`,'etwas kaufen','ein Zimmer buchen','einen Arzt anrufen'],
 [`Kennst du jemanden, der mir ${obj3} für ein paar Tage leihen kann? Frag bitte im Büro nach. Kaufen will ich erst mal nichts.`,'nach etwas zum Ausleihen fragen','eine Bestellung aufgeben','ein Hotelzimmer suchen'],
 [`Könntest du mich am ${day2} vom Bahnhof abholen? Mein Koffer ist wirklich schwer. Die Uhrzeit schicke ich dir noch.`,'zum Bahnhof kommen','den Koffer mit der Post schicken','eine Fahrkarte kaufen'],
 [`Schau doch mal in meinen Briefkasten und sag mir, ob schon Post von der Schule da ist. Den Schlüssel hast du ja noch.`,'nach der Post sehen','einen Brief schreiben','zur Schule fahren']])
 read(3,'E-Mail · Was ist richtig?',`Hallo ${c},\n\nvielen Dank für die Karte aus ${home}! Seit einer Woche bin ich nun in ${away}. Ich hatte zuerst ein Hotel gesucht, aber das war mir zu teuer. Jetzt schlafe ich ${where[0]}. Von dort kann ich ${vehicle} zum Projekt „${second}“ kommen. ${problem}\n\nIch bin hier, weil ich mit anderen ${goal2} möchte. Am ersten Tag musste ich erst einmal ${task}. Das hatte ich nicht erwartet, aber es hat Spaß gemacht. Für morgen steht etwas anderes auf dem Programm. Ich soll mit ${d} zusammen ${t2}. Die Gruppe hat noch viele Ideen. Zum Beispiel will sie später ${future2}.\n\nÜbrigens habe ich eine Bitte. ${wish} Ich hoffe, wir sehen uns bald wieder. Schreib doch mal, wie es dir geht!\n\nViele Grüße\n${b}`,
 choose(`Wo wohnt ${b} in ${away}?`,where[1],one[1],two[1]),
 choose(`Was hat für ${b} nicht gut geklappt?`,pb,wr1,wr2),
 choose(`Warum ist ${b} nach ${away} gefahren?`,aim2,wrong2,aim3),
 choose(`Was ist für morgen geplant?`,t2,task,t3),
 choose(`Was soll ${c} für ${b} tun?`,request,not1,not2))
 const ads=mix([0,5,12,23,29,34,38].map(j=>project(j)))
 let missing=ads.pop(),shown=mix(ads.slice(0,4).concat([missing]))
 const letters=words('a b c d e f'),opts=letters.concat('X')
 read(4,'Anzeigen · Welche Anzeige passt?',`Freizeit in ${city}. Wählen Sie für jede Person eine Anzeige. Jede Anzeige passt höchstens einmal. Für eine Person gibt es kein Angebot. Wählen Sie dann X.\n\n`+ads.map(([name,activity,location,materials],i)=>`${letters[i]}) ${name} · ${names[i+10]}\n${pick(['Wir wollen gemeinsam','Wer hat Lust? Wir möchten','Schon am nächsten Wochenende wollen wir','Am Abend können Sie bei uns','Hier können alle','Wir möchten in kleinen Gruppen'])} ${activity}. Wir treffen uns ${location}. ${cap(materials)} gibt es vor Ort. Anmeldung bis ${days[i]}.`).join('\n\n'),...shown.map((r,i)=>({ask:`${names[i+12]} möchte ${r[5]}.`,answer:r===missing?'X':letters[ads.indexOf(r)],options:opts})))
}


const [trainA,trainB,trainC]=mix([4,6,7,8,9,11,12,13,15,16,18,21,24,28])
const [trans,trans2,trans3]=mix([['🚲 Fahrrad','mit dem Rad'],['🚕 Taxi','mit einem Taxi'],['🚎 Bus','mit dem Bus'],['🚆 Zug','mit der Bahn'],['🚗 Auto','mit dem Auto'],['🚇 U-Bahn','mit der U-Bahn'],['🚶 Zu Fuß','zu Fuß']])
const [meal,meal2,meal3]=mix([['🍔 Hamburger','einen Hamburger'],['🍕 Pizza','eine Pizza'],['🍓 Erdbeeren','Erdbeeren'],['🥗 Salat','einen Salat'],['🍟 Pommes','Pommes'],['🍝 Nudeln','Nudeln'],['🍞 Brot','ein Brot'],['🥨 Brezel','eine Brezel'],['🍲 Suppe','eine Suppe']])
const [cl,cl2,cl3]=mix([['🧥 Mantel','den Mantel'],['👗 Kleid','das Kleid'],['🧢 Mütze','die Mütze'],['🥾 Stiefel','die Stiefel'],['👖 Hose','die Hose'],['👟 Schuhe','die Schuhe'],['👕 T-Shirt','das T-Shirt'],['🧣 Schal','den Schal'],['🧤 Handschuhe','die Handschuhe']])
const [lost,lost2,lost3]=mix([['🎒 Rucksack','meinen Rucksack'],['🧳 Koffer','meinen Koffer'],['🔑 Schlüssel','meinen Schlüssel'],['📷 Kamera','meine Kamera'],['👓 Brille','meine Brille'],['📱 Handy','mein Handy'],['⌚ Uhr','meine Uhr'],['☂️ Schirm','meinen Schirm'],['💻 Laptop','meinen Laptop']])
const acts=rows(`🎬 Kino|uns einen Film auf der großen Leinwand ansehen
🎂 Geburtstagsfeier|einen Geburtstag feiern
📚 Bibliothek|Bücher ausleihen
🎾 Tennis|auf dem Tennisplatz trainieren
⚽ Fußball|beim Fußballspiel zuschauen
🎶 Konzert|eine Band auf der Bühne hören
🏊 Schwimmbad|im Hallenbad schwimmen
🛒 Einkauf|im Supermarkt einkaufen
🚲 Radtour|mit dem Rad eine Tour machen
🎨 Malen|mit Wasserfarben Bilder malen
🏔️ Wandern|durch die Berge wandern
🐕 Hund|mit dem Hund spazieren gehen
🌳 Park|im Park einen Spaziergang machen
🧳 Reise|mit dem Zug in Urlaub fahren
🍳 Kochen|zusammen das Abendessen vorbereiten
📸 Fotografieren|Fotos von der alten Kirche machen
💃 Tanzen|einen neuen Tanz lernen
🚗 Autowerkstatt|das Auto zur Reparatur bringen
🩺 Arzttermin|zur Untersuchung in die Praxis gehen
✂️ Friseur|uns die Haare schneiden lassen
🏺 Museum|eine Ausstellung über das alte Rom besuchen
📝 Sprachkurs|in der Sprachschule Deutsch lernen
☕ Café|in einem Café Kaffee trinken
🌻 Garten|Blumen pflanzen
✉️ Post|Briefe zur Post bringen
🍽️ Restaurant|in einem Restaurant essen gehen
🛶 Bootsfahrt|auf dem See Boot fahren
🎹 Klavier|Klavier üben
🏠 Umzug|in die neue Wohnung ziehen
🐘 Zoo|im Zoo die Elefanten besuchen`)
const [act,act2,act3]=mix(acts)
const [price,price2,price3]=mix([euro,cost,cost+7])
const dialogues=[
 [`Fahren wir am ${day} ${trans2[1]} nach ${town}? Das ist doch billig! — Lieber nicht, ich möchte ${trans[1]} fahren. — Und was ist mit der Rückfahrt? — Da können wir ${trans3[1]} zurückkommen. — Gut, so machen wir das.`,`Wie kommen die beiden nach ${town}?`,trans[0],trans2[0],trans3[0]],
 [`Entschuldigung, fährt der Zug nach ${city} an Gleis ${trainA} ab? — Moment, hier steht Gleis ${trainB}. Auf Gleis ${trainA} fährt der Zug nach ${away}. — Und wo ist Gleis ${trainB}? — Gleich neben Gleis ${trainC}, links hinten.`,`Auf welchem Gleis fährt der Zug nach ${city}?`,`Gleis ${trainB}`,`Gleis ${trainA}`,`Gleis ${trainC}`],
 [`${a}, du wolltest doch ${meal2[1]} kaufen. Hast du das gemacht? — Nein, es gab nur ${meal[1]} und ${meal3[1]}. — Und was hast du genommen? — ${cap(meal[1])}. Ich hoffe, du hast Hunger!`,`Was hat ${a} gekauft?`,meal[0],meal2[0],meal3[0]],
 [`Guten Tag, Frau Berg. Ihr Termin ist am ${day2}, stimmt das? — Nein, da arbeite ich ${job}. Geht es auch am ${day4}? — Leider nicht. Wie wäre es mit ${day}? — Prima, das geht. Vielen Dank!`,`Wann kommt Frau Berg?`,day,day4,day2],
 [`Sollen wir nach der Arbeit ${act2[1]}? — Heute nicht. Ich möchte viel lieber ${act[1]}. — Aber ${f} will mit uns ${act3[1]}. — Das machen wir doch erst morgen. — Ach ja, richtig. Dann machen wir heute, was du willst.`,`Was machen die beiden heute?`,act[0],act2[0],act3[0]],
 [`Was kostet ${cl[1].replace(/^den /,'der ')} hier? Steht da ${price3} Euro? — Nein, das ist der alte Preis. Heute zahlen Sie nur ${price} Euro. — Gut, ich nehme ${cl[1]}. Und ich habe hier einen Gutschein über fünf Euro.`,`Was kostet der Artikel heute vor dem Gutschein?`,price+' Euro',price3+' Euro','5 Euro'],
 [`Hallo ${b}, ich bin jetzt ${x}. Wo bist du? — Ich warte ${y} auf dich. — Ich dachte, wir treffen uns ${z}! — Erst später, komm bitte zu mir. — Gut, ich bin gleich da.`,`Wo wartet ${b}?`,y,x,z],
 [`Ich suche ${lost[1]}. Ich glaube, ich habe das gestern hier im Bus vergessen. — Welche Linie? — Die ${bus2}. — Da hat der Fahrer nur einen Hut gefunden. Aber sehen Sie doch im Fundbüro nach.`,`Was sucht die Person?`,lost[0],lost2[0],lost3[0]],
 [`Hallo ${c}, arbeitest du noch ${j2}? — Nein, seit einem Monat bin ich ${job}. Dort fange ich erst um zehn Uhr an. — Und deine Schwester? — Die arbeitet jetzt ${j3}.`,`Wo arbeitet ${c} heute?`,job,j2,j3],
 [`Wie spät ist es jetzt, ${d}? Ich muss in einer halben Stunde ${z} sein. — Es ist genau ${at} Uhr. — Dann muss ich gleich los. Mein Bus fährt in zehn Minuten!`,`Wann muss die Person ${z} sein?`,at+':30 Uhr',at+':00 Uhr',at+':10 Uhr'],
 [`Was möchtest du trinken, ${e}? Wir haben ${drink2} und ${drink3}. — Habt ihr auch ${drink}? — Ja, natürlich! — Dann bitte ${drink}. — Gerne. Und ich nehme ${drink3}.`,`Was möchte ${e} trinken?`,drink,drink2,drink3],
 [`Welche Farbe soll das Fahrrad haben, ${g}? Vielleicht ${color2}? — Nein, das ist schon mein altes Rad. Ich möchte diesmal lieber ein Rad in ${color}. — Und das hier in ${color3}? — Nein, ich bleibe dabei.`,`Welche Farbe möchte ${g} für das neue Rad?`,color,color2,color3]]
const variants=rows(`🎸 Gitarre|die Gitarre|spielen
🎻 Geige|die Geige|spielen
🎺 Trompete|die Trompete|spielen
🎹 Klavier|das Klavier|spielen
🥁 Trommel|die Trommel|spielen
🪈 Flöte|die Flöte|spielen`)
const [ins,ins2,ins3]=mix(variants)
const [room,room2,room3]=mix([['🍳 Küche','in der Küche'],['🛁 Bad','im Badezimmer'],['🛋️ Wohnzimmer','im Wohnzimmer'],['🛏️ Schlafzimmer','im Schlafzimmer'],['🪴 Balkon','auf dem Balkon'],['🌳 Garten','im Garten'],['🚙 Garage','in der Garage']])
const [animal,animal2,animal3]=mix([['🐈 Katze','eine Katze'],['🐕 Hund','einen Hund'],['🐇 Kaninchen','ein Kaninchen'],['🐟 Fisch','einen Fisch'],['🐦 Vogel','einen Vogel'],['🐢 Schildkröte','eine Schildkröte']])
const advancedTalk=[
 [`Na ${c}, wie war die Fahrt ins Zentrum? Wolltest du nicht ${trans2[1]} kommen? — So war es geplant. Kurz vorher hat aber mein Nachbar angerufen und gesagt, ich sollte doch lieber ${trans3[1]} kommen. — Hast du das gemacht? — Nein, am Ende bin ich doch ${trans[1]} gekommen. Das hat viel weniger Zeit gekostet!`,`Wie ist ${c} ins Zentrum gekommen?`,trans[0],trans2[0],trans3[0]],
 [`Wollen wir noch ${meal2[1]} für unsere Gäste besorgen? — Das hat ${f} schon gemacht. — Und ${meal3[1]}? — Das bringen die Gäste selbst mit. Wir müssen nur noch ${meal[1]} kaufen. — In Ordnung, ich schreibe es gleich auf die Liste.`,`Was müssen die beiden noch einkaufen?`,meal[0],meal2[0],meal3[0]],
 [`Was willst du denn hier umtauschen, ${a}? ${cap(cl2[1])}? — Nein, damit bin ich zufrieden. — Dann bestimmt ${cl3[1]}. — Auch nicht. Ich möchte ${cl[1]} zurückgeben. Die Farbe hat mir im Geschäft gefallen, zu Hause aber überhaupt nicht mehr.`,`Was will ${a} zurückbringen?`,cl[0],cl2[0],cl3[0]],
 [`Was ist los? — Ich finde ${lost2[1]} nicht mehr. Dabei habe ich schon überall im Hotel gesucht. — Schau doch mal unter dem Bett nach. Da war auch ${lost3[1]}. — Guter Tipp! Da liegt tatsächlich etwas. Aber das ist nur ${lost[1]}. Ich gehe noch einmal zur Rezeption.`,`Was hat die zweite Person gerade unter dem Bett gefunden?`,lost[0],lost2[0],lost3[0]],
 [`Schaffen wir es noch vor dem Abendessen? Wir müssen doch ${act[1]}. — Das können wir auch morgen früh machen. Ich dachte, wir könnten heute lieber ${act2[1]}. — Einverstanden. Und übermorgen? — ${b} möchte mit uns ${act3[1]}. — Klingt gut, ich trage alles in den Kalender ein.`,`Was steht erst übermorgen auf dem Programm?`,act3[0],act[0],act2[0]],
 [`Deine Eltern machen doch beide Musik, ${h}. Spielst du auch ein Instrument? — Meine Eltern wollten immer, dass ich ${ins2[1]} spielen lerne, genau wie meine Mutter. Ich fand aber ${ins[1]} viel besser. Dafür nehme ich seit einem Monat Unterricht. — Toll! Dann kannst du im Sommer mit uns auftreten.`,`Welches Instrument lernt ${h} gerade?`,ins[0],ins2[0],ins3[0]],
 [`Die Nachbarn haben vorhin angerufen. Bei uns brennt noch Licht. — Wahrscheinlich ${room2[1]}. — Das dachte ich auch zuerst. Aber das Fenster geht zur Straße. — Dann kann es nur ${room[1]} sein. Ich weiß noch genau, dass ich das Licht ${room3[1]} ausgemacht habe. — Richtig, dort ist es dunkel.`,`Wo ist das Licht noch an?`,room[0],room2[0],room3[0]],
 [`Wirklich, ihr habt jetzt ${animal2[1]}? — Nein, das stimmt nicht. Die Kinder wollten unbedingt ${animal3[1]}, aber unser Vermieter war dagegen. Jetzt haben wir seit ${day} ${animal[1]}. Damit war er einverstanden. — Darf ich nachher mal vorbeikommen? — Klar, wenn du willst.`,`Welches Tier hat die Familie jetzt?`,animal[0],animal2[0],animal3[0]]]
const select=(items,k)=>mix(items).slice(0,k)
if(basic){
 for(let [txt,q,...opts] of select(dialogues,6))hear(1,'Gespräch · Wählen Sie eine Lösung.',txt,choose(q,...opts))
 const notices=[
 [`Achtung am Gleis ${trainA}. Der Zug nach ${town} fährt heute nicht von hier. Bitte gehen Sie zu Gleis ${trainC}. Der Zug fährt in fünf Minuten.`,`Sie fahren nach ${town} und müssen zu Gleis ${trainC}.`,`Der Zug nach ${town} fährt heute auf Gleis ${trainA} ab.`],
 [`Liebe Gäste, wir schließen das Museum in zehn Minuten. Bitte geben Sie die Kopfhörer am Ausgang ab. Unser Museum in ${city} öffnet morgen wieder um ${at} Uhr.`,`Man muss die Kopfhörer zurückgeben.`,`Morgen ist das Museum den ganzen Tag geschlossen.`],
 [`Liebe Kunden! Heute ist der letzte Tag für unser Angebot. Im ersten Stock kosten alle Jacken nur ${cost} Euro. Morgen bezahlen Sie wieder den normalen Preis.`,`Heute gibt es billige Jacken.`,`Auch morgen kosten die Jacken nur ${cost} Euro.`],
 [`Liebe Fahrgäste, der Bus ${bus} hält heute nicht ${x}. Wenn Sie dort aussteigen möchten, nehmen Sie bitte ab hier die Linie ${bus2}. Vielen Dank.`,`Für die Haltestelle ${x} muss man den Bus wechseln.`,`Die Linie ${bus} hält heute auch ${x}.`],
 [`Achtung, eine wichtige Information für alle Gäste beim Fest in ${away}. Es regnet jetzt sehr stark. Das Konzert findet deshalb in der Schule statt und nicht draußen ${w}.`,`Das Konzert ist heute in der Schule.`,`Das Konzert fällt wegen des Wetters aus.`],
 [`Liebe Eltern, ${a} ist sieben Jahre alt und sucht die Eltern. ${a} wartet an der Kasse im Erdgeschoss. Bitte kommen Sie zur Kasse, nicht zur Information.`,`Die Eltern von ${a} sollen zur Kasse gehen.`,`Die Eltern von ${a} sollen zur Information kommen.`],
 [`Guten Abend im Kino ${home}. Es gibt noch Plätze für den Film um ${at} Uhr. Die Vorstellung um ${at2} Uhr ist leider ausverkauft. Karten gibt es vorne am Eingang.`,`Für ${at} Uhr kann man noch Karten kaufen.`,`Für den Film um ${at2} Uhr gibt es noch Karten.`],
 [`Eine Durchsage für die Gruppe „${title}“. Ihr Raum ist heute im zweiten Stock. Der Aufzug geht leider nicht. Bitte gehen Sie die Treppe neben dem Café hoch.`,`Die Gruppe muss die Treppe nehmen.`,`Die Gruppe trifft sich unten im Café.`]]
 for(let [text,t,u] of select(notices,4))hear(2,'Durchsage · Richtig oder falsch?',text,binary(t,u))
 const messages=[
 [`Hallo ${a}, hier ist ${c}. Dein Brief ist da. Ich lege ihn ${place} auf den Tisch. Die andere Post liegt noch ${p2}. Bis heute Abend!`,`Wo ist der Brief für ${a}?`,place,p2,p3],
 [`Guten Tag, hier ist die Praxis König aus ${city}. Sie haben am ${day} einen Termin bei uns. Bitte kommen Sie nicht schon um ${at} Uhr, sondern erst um ${at} Uhr dreißig. Bringen Sie Ihre Karte mit.`,`Wann soll man in die Praxis kommen?`,at+':30 Uhr',at+':00 Uhr',at+':15 Uhr'],
 [`Hallo ${b}, das hier ist meine neue Nummer. Sie beginnt mit null drei null. Dann kommt ${bus}, ${bus2} und am Ende ${bus3}. Ruf mich doch bitte an! Hier ist ${d}.`,`Wie ist die neue Nummer von ${d}?`,`030 ${bus} ${bus2} ${bus3}`,`030 ${bus2} ${bus} ${bus3}`,`030 ${bus} ${bus3} ${bus2}`],
 [`Hi ${e}, ich kann leider nicht zum Fest kommen. Ich muss den ganzen Tag ${job} arbeiten. Kannst du bitte für mich ${task}? ${c} kann dann ${t2}. Danke!`,`Was soll ${e} machen?`,task,t2,t3],
 [`Guten Morgen. Hier ist der Fahrdienst aus ${town}. Wir können Sie morgen nicht zu Hause abholen. Kommen Sie bitte ${at2} Uhr zum Bahnhof. Auf dem Rückweg halten wir beim Hotel.`,`Wo ist der Treffpunkt?`,'am Bahnhof','am Hotel','zu Hause'],
 [`Hier ist ${g}. Du, ich brauche noch ${obj2} für den Urlaub. Kann ich das von dir haben? ${cap(obj3)} habe ich schon gekauft. Melde dich bitte heute noch!`,`Was braucht ${g} noch?`,obj2,obj3,thing],
 [`Hier ist das Sportzentrum in ${home}. Am ${day3} bleibt die Halle zu. Der nächste Kurs ist erst am ${day4}, wie immer um ${at3} Uhr. Ab ${day5} sind auch die Duschen wieder offen.`,`An welchem Tag ist der nächste Kurs?`,day4,day3,day5],
 [`Hallo ${b}, ich bin's, ${a}. Ich habe noch ${food} und ${drink} zu Hause, aber für heute Abend fehlt mir ${food2}. Bring das bitte noch mit. Danke!`,`Was soll ${b} mitbringen?`,food2,food,drink]]
 for(let [text,q,...opts] of select(messages,5))hear(3,'Nachricht · Was ist richtig?',text,choose(q,...opts))
}
return [R,H]
}
