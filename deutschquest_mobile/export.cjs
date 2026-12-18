"use strict"
const fs=require("fs"),dir="../course_inputs/dist/",read=x=>fs.readFileSync(dir+x+".js","utf8")
const s=read("studio")
const {grammar,lessons,transfers,formats,advancedSections,beginnerSections,productionSections,paper}=eval(["grammar","course","papers","advanced","beginner","production"].map(read).join("\n;\n")+"\n;"+s.slice(s.indexOf("const transfers"),s.indexOf("function hardMode"))+";({grammar,lessons,transfers,formats,advancedSections,beginnerSections,productionSections,paper})")
const fresh=[
['Die Kindergruppe aus Köln trifft sich um elf am Brunnen. Familien warten bitte am Eingang.','Die Eltern sollen am Eingang warten.',true],
['Achtung auf Gleis vier. Frau Müller, Ihre Tochter wartet im Reisezentrum neben der Bäckerei.','Die Tochter steht vor der Bäckerei.',false],
['Zahnarztpraxis Koch. Am Freitag nur für Kinder geöffnet.','Erwachsene können am Freitag zur Behandlung kommen.',false],
['Unser Wintersportangebot endet am Mittwoch. Ab Donnerstag sind die Skischuhe wieder teurer.','Am Dienstag sind die Schuhe noch günstig.',true],
['Fähre zum Strand jeden Tag außer Montag. Fahrräder fahren kostenlos mit.','Für das Fahrrad brauchen Sie keine Fahrkarte.',true],
['Bibliothek. Bücher können Sie auch nach 18 Uhr draußen in den roten Briefkasten legen.','Sie können Bücher abends zurückgeben.',true],
['Hallo Lisa, ich finde meine Brille nicht. Kannst du bitte unter dem Tisch nachsehen? Meine Tasche habe ich schon.','Was fehlt?','Brille'],
['Fitnessraum nur mit sauberen Sportschuhen betreten. Wasser ist erlaubt.','Man darf im Fitnessraum trinken.',true],
['Im Supermarkt gibt es heute frisches Brot zum halben Preis. Kuchen kostet so viel wie immer.','Heute ist auch der Kuchen billiger.',false],
['Unsere Führung durch das Schloss beginnt im Garten. Bitte lassen Sie die Rucksäcke im Bus.','Die Gruppe trifft sich im Garten.',true],
['An der Kasse drei können Sie nur mit Karte bezahlen. Für Bargeld gehen Sie bitte zur Kasse eins.','Kasse drei nimmt Bargeld.',false],
['Die Musikschule schließt heute früher. Der Gitarrenkurs am Abend findet deshalb morgen statt.','Der Kurs fällt für diese Woche ganz aus.',false]]
let exams=[],seen=new Set(),copies=0
for(let L of Object.keys(formats))for(let n=1;n<=(L==='A2'?40:L==='B2'?40:25);n++){
 let p=paper(L,n),a=p.sections
 if(L[0]=='A'){let [r,h]=beginnerSections(L,n);a[0]=r;if(L==='A1')a[1]=h}
 else if(n<=25){
 let v=advancedSections(L,n)
 if(L==='B1'){a[0]=[...v.slice(0,4),...a[0].filter(b=>b.part===4),v[4]];a[1]=a[1].map(b=>b.part===3?v[5]:b)}
 else a[0]=a[0].map(b=>b.part===3?v[0]:b.part===5?v[1]:b)
 }
 if(L!=='B2'){let c=productionSections(L,n);p.theme=c.theme;p.form=c.form;a[2]=c.write;a[3]=c.speak}
 for(let j=0;j<2;j++){
 let counts=j?p.spec.listen:p.spec.read
 counts.forEach((size,k)=>{if(a[j].filter(b=>b.part===k+1).flatMap(b=>b.qs).length!==size)throw Error(L+n+' part '+k+' '+JSON.stringify(a[j].map(b=>[b.part,b.qs.length])))})
 }
 for(let b of a.flat()){
 if(b.text.includes('undefined'))throw Error(b.label)
 if(seen.has(b.text)){let [t,ask,x]=fresh[copies++];b.text=t;b.qs=[{ask,answer:x===true?'Richtig':x===false?'Falsch':x,options:typeof x==='string'?['Tasche','Brille','Buch']:['Richtig','Falsch']}]};seen.add(b.text)
 for(let q of b.qs){if(!q.options.includes(q.answer))throw Error(q.ask);q.options=[...new Set(q.options)]}
 }
 exams.push(p)
}
console.log(exams.length,seen.size,copies)
fs.writeFileSync("assets/course.json",JSON.stringify({grammar,lessons,transfers,exams}))
