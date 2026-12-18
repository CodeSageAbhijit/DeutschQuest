// Each row contains a mission and paired German and English prompts.
const lessons =
  `First introductions|Ich heiße Mia.|My name is Mia.|Wie heißt du?|What is your name?|Freut mich!|Nice to meet you!
Where are you from?|Ich komme aus Indien.|I come from India.|Woher kommst du?|Where are you from?|Ich wohne in Berlin.|I live in Berlin.
Morning greetings|Guten Morgen!|Good morning!|Wie geht es dir?|How are you?|Mir geht es gut.|I am well.
At the airport|Hier ist mein Pass.|Here is my passport.|Wo ist mein Koffer?|Where is my suitcase?|Der Ausgang ist dort.|The exit is over there.
Numbers & prices|Das kostet fünf Euro.|That costs five euros.|Ich nehme zwei.|I will take two.|Wie viel kostet das?|How much does that cost?
At the café|Einen Kaffee, bitte.|A coffee, please.|Ich möchte einen Tee.|I would like a tea.|Die Rechnung, bitte.|The bill, please.
Family album|Das ist meine Schwester.|This is my sister.|Mein Bruder heißt Max.|My brother is called Max.|Hast du Kinder?|Do you have children?
Asking the time|Wie spät ist es?|What time is it?|Es ist halb acht.|It is half past seven.|Es ist Viertel nach neun.|It is a quarter past nine.
Days & dates|Heute ist Montag.|Today is Monday.|Morgen habe ich Zeit.|I have time tomorrow.|Am Freitag arbeite ich.|I work on Friday.
Train tickets|Wann fährt der Zug?|When does the train leave?|Einmal nach Bonn, bitte.|One ticket to Bonn, please.|Der Zug kommt gleich.|The train is coming soon.
Around town|Wo ist der Bahnhof?|Where is the station?|Gehen Sie geradeaus.|Go straight ahead.|Die Bank ist links.|The bank is on the left.
Market day|Ich brauche einen Apfel.|I need an apple.|Haben Sie Brot?|Do you have bread?|Die Tomaten sind frisch.|The tomatoes are fresh.
Getting dressed|Die Jacke ist blau.|The jacket is blue.|Der Hut ist zu groß.|The hat is too big.|Das Hemd passt mir.|The shirt fits me.
My apartment|Das Zimmer ist hell.|The room is bright.|Die Küche ist klein.|The kitchen is small.|Hier ist das Bad.|Here is the bathroom.
Daily routines|Ich stehe früh auf.|I get up early.|Wir frühstücken zusammen.|We have breakfast together.|Ich gehe schlafen.|I go to sleep.
Hobbies|Ich schwimme gern.|I like swimming.|Spielst du Gitarre?|Do you play guitar?|Wir hören Musik.|We listen to music.
Weather report|Es regnet heute.|It is raining today.|Die Sonne scheint.|The sun is shining.|Mir ist kalt.|I feel cold.
Making plans|Kannst du heute kommen?|Can you come today?|Ich muss arbeiten.|I have to work.|Wir können morgen gehen.|We can go tomorrow.
Asking for help|Können Sie mir helfen?|Can you help me?|Ich verstehe das nicht.|I do not understand that.|Bitte sprechen Sie langsam.|Please speak slowly.
At the doctor’s|Mein Kopf tut weh.|My head hurts.|Ich bin krank.|I am ill.|Ich brauche einen Termin.|I need an appointment.
At work|Was sind Sie von Beruf?|What do you do for a living?|Ich arbeite im Büro.|I work in the office.|Ich bin Studentin.|I am a female student.
Hotel check-in|Ich habe ein Zimmer reserviert.|I have booked a room.|Wo ist der Aufzug?|Where is the lift?|Hier ist Ihr Schlüssel.|Here is your key.
Party invitations|Ich lade dich ein.|I invite you.|Bring bitte Musik mit.|Please bring music along.|Ich komme gern.|I would love to come.
Goodbyes|Bis morgen!|See you tomorrow!|Gute Reise!|Have a good trip!|Auf Wiedersehen!|Goodbye!
Yesterday’s journey|Ich bin nach Köln gefahren.|I went to Cologne.|Wir haben den Zug verpasst.|We missed the train.|Wir sind spät angekommen.|We arrived late.
Weekend stories|Ich habe lange geschlafen.|I slept for a long time.|Wir haben Freunde besucht.|We visited friends.|Was hast du gemacht?|What did you do?
Childhood memories|Früher hatte ich einen Hund.|I used to have a dog.|Wir waren oft draußen.|We were often outside.|Ich konnte schon schwimmen.|I could already swim.
Changing plans|Ich muss leider absagen.|Unfortunately I have to cancel.|Können wir uns später treffen?|Can we meet later?|Passt dir der Dienstag?|Does Tuesday suit you?
Giving reasons|Ich bleibe zu Hause, weil ich krank bin.|I am staying home because I am ill.|Ich lerne, weil es Spaß macht.|I study because it is fun.|Warum bist du müde?|Why are you tired?
Sharing news|Ich glaube, dass er kommt.|I think he is coming.|Sie sagt, dass sie Zeit hat.|She says she has time.|Ich hoffe, dass es klappt.|I hope it works out.
Lost and found|Ich habe meine Tasche verloren.|I lost my bag.|Sie ist aus Leder.|It is made of leather.|Wo haben Sie sie gesehen?|Where did you see it?
Moving day|Ich ziehe nächste Woche um.|I am moving next week.|Wir tragen den Tisch hinein.|We carry the table inside.|Kannst du mir dabei helfen?|Can you help me with that?
Location or direction?|Das Bild hängt an der Wand.|The picture is hanging on the wall.|Ich stelle die Tasse auf den Tisch.|I put the cup on the table.|Die Katze liegt unter dem Stuhl.|The cat is lying under the chair.
Comparing apartments|Diese Wohnung ist günstiger.|This apartment is cheaper.|Die Küche ist größer.|The kitchen is bigger.|Mir gefällt der Balkon am besten.|I like the balcony best.
Meet the neighbors|Ich möchte mich vorstellen.|I would like to introduce myself.|Wir wohnen nebenan.|We live next door.|Kommen Sie doch rein!|Do come in!
Polite requests|Könnten Sie das wiederholen?|Could you repeat that?|Ich hätte gern ein Glas Wasser.|I would like a glass of water.|Würden Sie bitte warten?|Would you please wait?
At the pharmacy|Ich habe seit gestern Fieber.|I have had a fever since yesterday.|Wie oft soll ich das nehmen?|How often should I take that?|Gute Besserung!|Get well soon!
Getting ready|Ich beeile mich.|I am hurrying.|Sie zieht sich an.|She is getting dressed.|Wir treffen uns um sechs.|We are meeting at six.
Gifts for friends|Ich schenke ihr ein Buch.|I give her a book as a present.|Er bringt mir Blumen.|He brings me flowers.|Das gehört meinem Bruder.|That belongs to my brother.
A rainy afternoon|Wenn es regnet, bleiben wir hier.|If it rains, we will stay here.|Ich lese dann ein Buch.|Then I read a book.|Sonst gehen wir spazieren.|Otherwise we go for a walk.
Work schedules|Meine Schicht beginnt um neun.|My shift starts at nine.|Ich habe heute frei.|I have today off.|Wir machen gerade Pause.|We are taking a break now.
Leaving voicemail|Bitte rufen Sie mich zurück.|Please call me back.|Ich bin bis fünf erreichbar.|I am available until five.|Es geht um den Termin.|It is about the appointment.
At the bank|Ich möchte ein Konto eröffnen.|I would like to open an account.|Welche Unterlagen brauche ich?|Which documents do I need?|Hier ist mein Ausweis.|Here is my ID card.
Shopping returns|Das Gerät funktioniert nicht.|The device does not work.|Ich möchte es umtauschen.|I would like to exchange it.|Hier ist der Kassenbon.|Here is the receipt.
Describing people|Sie trägt eine rote Jacke.|She is wearing a red jacket.|Er hat kurze Haare.|He has short hair.|Der große Mann winkt.|The tall man waves.
Planning a picnic|Wer bringt das Essen mit?|Who is bringing the food?|Ich kümmere mich um die Getränke.|I will take care of the drinks.|Wir brauchen noch eine Decke.|We still need a blanket.
A missed connection|Der Zug hat Verspätung.|The train is delayed.|Wo muss ich umsteigen?|Where do I need to change trains?|Ich habe den Anschluss verpasst.|I missed my connection.
At the post office|Ich möchte ein Paket verschicken.|I would like to send a parcel.|Wie lange dauert das?|How long does that take?|Der Brief ist für dich.|The letter is for you.
Language class|Ich lerne seit zwei Monaten Deutsch.|I have been learning German for two months.|Der Kurs findet abends statt.|The course takes place in the evenings.|Ich übe jeden Tag.|I practise every day.
Dinner reservations|Wir hätten gern einen Tisch für zwei.|We would like a table for two.|Ist draußen noch etwas frei?|Is there still space outside?|Ich esse kein Fleisch.|I do not eat meat.
Holiday plans|Wir möchten ans Meer fahren.|We would like to go to the seaside.|Ich buche die Reise online.|I book the trip online.|Der Flug ist zu teuer.|The flight is too expensive.
An invitation|Hast du Lust auf Kino?|Do you feel like going to the cinema?|Das klingt gut.|That sounds good.|Ich hole dich ab.|I will pick you up.
Apartment repairs|Die Heizung ist kaputt.|The heating is broken.|Seit wann gibt es das Problem?|How long has there been a problem?|Morgen kommt jemand vorbei.|Someone will come by tomorrow.
Making suggestions|Wie wäre es mit Samstag?|How about Saturday?|Das passt mir leider nicht.|Unfortunately that does not suit me.|Dann lieber am Sonntag.|Then preferably on Sunday.
Good habits|Du solltest mehr schlafen.|You should sleep more.|Ich versuche es noch einmal.|I will try it again.|Wir gehen jeden Tag zu Fuß.|We walk every day.
Travel stories|Das Wetter war wunderbar.|The weather was wonderful.|Wir haben viel gesehen.|We saw a lot.|Die Reise hat mir gefallen.|I enjoyed the trip.
Formal messages|Vielen Dank für Ihre Nachricht.|Thank you for your message.|Ich habe noch eine Frage.|I have one more question.|Ich freue mich auf Ihre Antwort.|I look forward to your reply.
Explaining delays|Mein Bus ist ausgefallen.|My bus was cancelled.|Deshalb komme ich später.|That is why I am arriving later.|Es tut mir leid.|I am sorry.
Planning together|Wann sollen wir anfangen?|When should we start?|Ich kann die Karten kaufen.|I can buy the tickets.|Dann machen wir das so.|Then we will do it that way.
My next adventure|Ich möchte besser Deutsch sprechen.|I want to speak better German.|Ich habe viel gelernt.|I have learned a lot.|Was machen wir als Nächstes?|What are we doing next?
Expressing opinions|Meiner Meinung nach ist das sinnvoll.|In my opinion that makes sense.|Ich sehe das etwas anders.|I see that a little differently.|Dafür gibt es gute Gründe.|There are good reasons for that.
Relative clauses|Das ist der Mann, der mir geholfen hat.|That is the man who helped me.|Ich kenne die Frau, die dort arbeitet.|I know the woman who works there.|Wo ist das Buch, das ich bestellt habe?|Where is the book I ordered?
Hypothetical plans|Wenn ich Zeit hätte, würde ich reisen.|If I had time I would travel.|Ich wäre gern dabei.|I would love to be there.|Was würdest du tun?|What would you do?
A short presentation|Zunächst stelle ich mein Thema vor.|First I will introduce my topic.|Danach nenne ich ein Beispiel.|After that I will give an example.|Haben Sie noch Fragen?|Do you have any more questions?
Weighing evidence|Die Ergebnisse lassen sich unterschiedlich deuten.|The results can be interpreted in different ways.|Dabei ist zu berücksichtigen, dass die Daten fehlen.|It must be considered that the data is missing.|Diese These überzeugt mich nur teilweise.|I find this argument only partly convincing.
Workplace negotiations|Unter diesen Umständen wäre eine Fristverlängerung sinnvoll.|Under these circumstances an extension would make sense.|Ich würde einen Kompromiss vorschlagen.|I would suggest a compromise.|Darauf können wir uns einigen.|We can agree on that.
Passive constructions|Der Antrag wurde bereits genehmigt.|The application has already been approved.|Die Vorschriften müssen eingehalten werden.|The regulations must be followed.|Die Entscheidung wird morgen bekannt gegeben.|The decision will be announced tomorrow.
Debating tradeoffs|Einerseits spart man Zeit, andererseits fehlt der Austausch.|On one hand you save time, on the other there is a lack of interaction.|Dem möchte ich widersprechen.|I would like to disagree with that.|Entscheidend ist die langfristige Wirkung.|The long-term effect is decisive.`
    .split("\n")
    .map((row, i) => {
      const [title, ...values] = row.split("|");
      const level = i < 24 ? "A1" : i < 60 ? "A2" : i < 64 ? "B1" : "B2";
      return {
        title,
        level,
        i,
        phrases: [0, 2, 4].map((j) => ({
          de: values[j],
          en: values[j + 1],
          id: i * 3 + j / 2,
        })),
      };
    });
const bank = lessons.flatMap((l) => l.phrases);
const tips =
  `Use “ich heiße” to introduce yourself. When asking a friend, the verb changes to “heißt” after “wie”.
“Aus” tells someone where you come from. Use “in” with the city where you live.
“Wie geht es dir?” is informal. Answer with “Mir geht es gut”, literally “It goes well for me.”
“Mein” means my. Use “wo” to ask where something is and “dort” to point it out.
“Wie viel” asks how much. After a number, the currency name Euro stays the same.
A café order can leave out “Ich möchte”. Kaffee and Tee are masculine, so “ein” becomes “einen” for the object.
Use “mein” with masculine nouns like Bruder and “meine” with feminine nouns like Schwester.
“Halb acht” means halfway to eight, or 7:30. “Viertel nach” is a quarter past.
Use “am” before weekdays. When the day comes first, the verb still comes second.
“Fährt” is the form of fahren used with der Zug. “Nach” marks a destination like Bonn.
Use “Sie” and the infinitive to give polite directions. “Links” is left and “rechts” is right.
Apfel is masculine. As the object of brauchen, “ein Apfel” becomes “einen Apfel”.
Remember nouns with their articles. Die Jacke, der Hut and das Hemd each have a different gender.
Zimmer and Bad use “das”. Küche uses “die”. An adjective after ist keeps its basic form.
In a main clause, the prefix of “aufstehen” moves to the end. Ich stehe früh auf.
Add “gern” after a verb to say you like doing something. A yes-or-no question starts with the verb.
Weather often uses “es”. For how you feel, use “mir ist kalt” or “mir ist warm”.
With kann or muss, put the second verb at the end in its dictionary form.
The polite “Sie” takes the same verb form as “wir”. Helfen takes a dative object like mir.
“Tut weh” means hurts. “Mein Kopf tut weh” literally says my head hurts.
“Was sind Sie von Beruf?” asks about work. German usually omits the article when stating your occupation.
With haben, the participle reserviert goes at the end. “Ihr” with a capital I means your in formal speech.
Einladen and mitbringen split. Their prefixes appear at the end of these short clauses.
Use “bis” with a future meeting time. “Bis morgen” means until tomorrow.
Use sein with travel to another place, but haben with “verpassen”, to miss something.
Build this past tense with a conjugated helper and the participle at the end.
Hatte, war and konnte are common simple past forms of haben, sein and können.
Use a modal verb early and the action at the end. “Absagen” means to cancel.
“Weil” introduces the reason. Put the conjugated verb at the end of that clause.
“Dass” links a thought to a statement. Its verb goes last.
The pronoun “sie” refers back to die Tasche. “Aus” can describe the material.
“Umziehen” splits when you talk about moving house. The prefix goes at the end.
Ask “wo?” for location and “wohin?” for a destination. These examples use dative for location and accusative for destination.
Add -er for a comparison. “Am besten” means best.
“Sich vorstellen” means to introduce oneself. With ich use mich.
“Könnten”, “hätte” and “würden” soften requests. Place the main action at the end.
Use seit with the present tense for something that started earlier and is still true.
Match the reflexive pronoun to the subject. Ich … mich, sie … sich, wir … uns.
The recipient is in the dative. “Ihr” means to her and “mir” means to me.
Put the verb last inside the wenn clause. When that clause comes first, the main verb follows the comma.
“Frei haben” means to have time off. “Gerade” tells us something is happening right now.
“Zurückrufen” means to call back. Formal requests often begin with “Bitte” and a verb.
“Eröffnen” means to open an account. “Welche” asks which documents you need.
The prefix of umtauschen stays attached after möchte. Use “es” to refer to das Gerät.
An adjective before a noun takes an ending. Compare eine rote Jacke and kurze Haare.
“Sich kümmern um” means to take care of something. Um takes the accusative.
“Umsteigen” means to change trains. “Anschluss” here means the connecting service.
“Wie lange” asks about duration. “Für” takes the accusative.
German uses present tense with seit for an activity that continues. Monaten is dative plural.
“Wir hätten gern” is a polite way to ask for something as a group.
“Ans Meer” means to the seaside. Here ans combines an and das to express a destination.
“Lust auf” expresses being in the mood for something. Abholen splits into hole … ab.
“Seit wann” asks when an ongoing problem began. “Vorbeikommen” means to come by.
“Wie wäre es mit” proposes an idea. Use “lieber” to express a preference.
“Solltest” offers advice. “Zu Fuß” means on foot.
Use war to describe a past condition. Gefallen takes the person in the dative.
Capitalize Ihre in a formal message. “Sich freuen auf” expresses looking forward to something.
“Deshalb” begins a result clause and counts as position one. The verb immediately follows it.
Use “sollen wir” to ask what to do together. “Dann” can introduce the agreed plan.
After möchte, put the infinitive at the end. “Als Nächstes” means next.
Start with “meiner Meinung nach” to express an opinion, then place the verb before the subject.
The relative pronoun agrees in gender with its noun. Its role inside the relative clause determines case.
Hätte and würde signal hypothetical conditions. The infinitive follows at the end.
Use zunächst, danach and zum Schluss to organize a presentation.
“Lassen sich … deuten” expresses that something can be interpreted. Teilweise qualifies the claim.
“Wäre” and “würde” help you negotiate diplomatically.
Use werden plus a participle for the process passive. With a modal, werden moves to the end.
Pair “einerseits” with “andererseits” to contrast two perspectives in an argument.`.split(
    "\n",
  );
