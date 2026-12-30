// Nur Daten. Schlüssel (id, s:…) nie ändern, daran hängt der gespeicherte Fortschritt.
// Etappe: [id, Name, Untertitel, Farbe]
const ETAPPEN=[
['e-absturz','Kongo','Der Absturz','#1f5a48'],
['e-vernon','Paris','Ein Mord und eine Doppelgängerin','#3d4f74'],
['e-hoehle','Kongo','Die Höhle des Professors','#1f5a48'],
['e-glastonbury','Glastonbury','Dichter, Hellseher, Feuer','#4c6126'],
['e-theater','Paris','Das Theater auf der Insel','#3d4f74'],
['e-tempel','Kongo','Der Tempel','#1f5a48'],
['e-prag','Prag','Die Burg des Drachenkults','#6b3f55'],
['e-montfaucon','Paris','Montfaucon und die Templer','#3d4f74'],
['e-aegypten','Ägypten','Das Armillarium','#7d4a22'],
['e-finale','Glastonbury','Der Drache erwacht','#4c6126']];

// Station: id, n Name, z Etappe, f Figur, s Schritte, m Gegenstände [Schlüssel, Name, wozu], w Warnungen, a Aktionsszenen [Name, was tun, Hinweis], t Tipps, g Schemata, k Kistenrätsel, e Suchwörter
const ORTE=[
{id:'flugzeug',n:'Im abgestürzten Flugzeug',z:'e-absturz',f:'George',e:'plane harry',s:[
'Gurt lösen und aufstehen. Nach vorn kannst du noch nicht: Das Wrack würde kippen.',
'Im Laderaum die <b>Bierflasche</b> vom Boden nehmen.',
'Den Riemen an der linken Kiste öffnen. Die Kiste in den Gang ziehen und dann bis ganz ins Heck schieben. Jetzt ist hinten genug Gewicht.',
'Ins Cockpit gehen und den bewusstlosen Harry ansehen. Dabei findest du den <b>Flaschenöffner</b>.',
'Im Inventar Flaschenöffner und Bier kombinieren und Harry die offene Flasche geben. Er wacht auf.',
'Den Feuerlöscher nehmen und damit die Scheibe einschlagen.',
'Beim ersten Ausstiegsversuch kippt die Maschine. Sprich Harry auf das Kippen an, dann setzt er sich nach hinten. Jetzt durch das Fenster hinaus.'],
m:[['s:bierflasche','Bierflasche','weckt Harry'],['s:flaschenoeffner','Flaschenöffner','öffnet das Bier, blockiert später im Theater den Aufzug']],k:['k-flugzeug'],
t:['Diese Szene ist die Übung für das ganze Spiel: Kisten schieben, Gegenstände kombinieren, jedes Gesprächsthema ausprobieren.']},

{id:'steilwand',n:'Die Steilwand',z:'e-absturz',f:'George',e:'cliff wasserfall',s:[
'Über die Lücke springen und zu Harry hochklettern. Kurz reden.',
'Rechts auf die bröckelnde Platte hinab und ohne Pause weiter nach rechts auf die nächste.',
'Rechts hoch. Am schmalen Sims dicht an die Wand treten und seitlich um den Felsen schieben.',
'Am Wasserfall nicht sofort springen: Erst links davon zwei Stufen tiefer klettern und <b>dort unten</b> durch das Wasser springen.',
'Hinter dem Wasserfall an die nächste Kante hängen, nach rechts hangeln und drüben hinunterlassen. Danach folgt noch ein schmaler Sims.',
'Hoch, über die Lücke springen, die Stufen hinauf, einen letzten Sims entlang und links hoch bis zur Höhle.'],
a:[['Bröckelnde Platten','Sofort weiterlaufen und auf die nächste Platte hinab','Nicht stehen bleiben, um dich umzusehen']],
t:['Der „Klettern“-Knopf erscheint nur, wenn du nah und gerade zur Kante stehst.']},

{id:'balkon',n:'Über die Balkone zu Vernon',z:'e-vernon',f:'Nico',e:'apartment bleistift pencil',s:[
'Nico klopft bei Vernon, drinnen fällt ein Schuss. Die Tür bleibt zu.',
'Den <b>Bleistift</b> vom Notizbrett an der Wand neben der Tür nehmen.',
'Durch das Fenster auf den Balkon. Die Vogeltränke einmal ziehen, darübersteigen und von der anderen Seite in die Ecke schieben.',
'Auf die Tränke steigen, zum Rohr darüber springen, nach links hangeln und auf Vernons Balkon hinunterlassen.',
'Diese Fenster sind zu. Über das Geländer klettern, außen am spitzen Gitter vorbei und auf den nächsten Balkon.',
'Dort den Presseausweis aus dem Inventar mit der Balkontür benutzen und eintreten.'],
m:[['s:bleistift','Bleistift','Schlüsseltrick an Vernons Küchentür, später das Geheimfach in Prag']],
t:['Presseausweis, Lippenstift und Notizblock hat Nico von Anfang an.']},

{id:'vernon',n:'Vernons Wohnung',z:'e-vernon',f:'Nico',e:'petra apartment safe',w:['Der Überfall beginnt, sobald du durch den Bogen in die Küche gehst. Es geht zweimal um Sekunden.'],s:[
'Durch das Schlafzimmer ins Wohnzimmer. Vernons Leiche ansehen (<b>Visitenkarte</b>) und rechts daneben die <b>Patronenhülse</b> aufheben.',
'In die Küche. Eine Frau zielt auf dich: die <b>Pfanne</b> greifen, danach sofort die <b>Kühlschranktür</b> öffnen.',
'Nico läuft ihr nach, vergeblich. Zurück in die Wohnung.',
'Auf der knarrenden Stelle den Teppich zur Seite ziehen und die lose Diele anheben: ein Safe. Die Kombination fehlt noch.',
'In der Küche den Mülleimer durchsuchen (Kontoauszug) und den Anrufbeantworter abhören.',
'Durch die Küchentür hinaus und beide Leitern hinunter.'],
m:[['s:visitenkarte','Vernons Visitenkarte','wird nicht gebraucht'],['s:patronenhuelse','Patronenhülse','für das Gespräch mit der Politesse'],['s:kontoauszug','Kontoauszug','wird nicht gebraucht']],
a:[['Die Frau mit der Pistole','Pfanne greifen, dann sofort die Kühlschranktür aufreißen','Zwei Eingaben nacheinander, nach der ersten nicht entspannen']]},

{id:'strasse',n:'Zeugen auf der Straße',z:'e-vernon',f:'Nico',e:'skater politesse traffic warden perücke wig',w:['Das Gespräch mit der Politesse über den Sportwagen beendet die Szene. Erledige vorher alles andere, auch den versteckten <a href="#extras">Paris-Ausblick</a>.'],s:[
'Bei den Mülltonnen am Fuß der Leitern die <b>Zeitung</b> nehmen.',
'Links über die Mauer in den kleinen Park. Bei der Bank liegt eine <b>schwarze Perücke</b>. Im Inventar ansehen: Darin hängen blonde Haare.',
'Zurück über die Mauer und zur Hauptstraße. Die Frau mit dem Besen vor dem Restaurant nach der blonden Frau fragen: Sie floh im Sportwagen.',
'Den Skater nach dem Sportwagen fragen: ein roter Jaguar E-Type.',
'Am anderen Ende der Straße die Politesse auf Patronenhülse und Sportwagen ansprechen. Sie kennt das Kennzeichen.',
'Die Polizei nimmt Nico mit. Im Verhör alle Themen ansprechen, die Szene endet mit der Verhaftung.'],
m:[['s:zeitung','Zeitung','kommt später unter Vernons Küchentür'],['s:schwarze-peruecke','Schwarze Perücke','Hinweis: Die Täterin ist blond']]},

{id:'hoehle',n:'Cholmondeleys Labor',z:'e-hoehle',f:'George',e:'cave cholmondely metal rod nest',s:[
'Der Professor stirbt mit einem Namen auf den Lippen: Sussaro. Ihn durchsuchen (Ausweis).',
'Vom Tisch die <b>Postkarte</b> aus Glastonbury und die <b>Lupe</b> nehmen.',
'Die Kiste auf die Druckplatte schieben. Die Tür zum Maschinenraum geht auf.',
'An der Maschine erst das Bedienfeld benutzen, dann rechts den Hebel ziehen. Sie explodiert, übrig bleibt der <b>Metallstab</b>.',
'Den Stab in das kleine Gerät an der Wand neben dem Durchgang stecken und einmal ziehen. Jetzt bleibt die Tür auch ohne Kiste offen.',
'Die Kiste von der Platte zurückziehen, in den Maschinenraum schieben und an die Wand unter den hohen Gang stellen.',
'Den <b>Metallstab wieder aus dem Gerät nehmen</b>, auf die Kiste steigen und in den Gang hochspringen.',
'Mit dem Stab das <b>Vogelnest</b> herunterholen und aufheben. Dann links den schmalen Sims entlang.',
'Hoch, nach links um die Ecke hangeln, hinunter, über die große Lücke springen und hinausklettern.'],
m:[['s:ausweis','Cholmondeleys Ausweis','wird nicht gebraucht'],['s:postkarte','Postkarte aus Glastonbury','für Madame Zazie'],['s:lupe','Lupe','zündet das Vogelnest an'],['s:metallstab','Metallstab','Allzweck-Hebel bis zum Tempel'],['s:vogelnest','Vogelnest','Zunder für den Drachenkopf']],g:['hoehle']},

{id:'drachenkopf',n:'Der steinerne Drachenkopf',z:'e-hoehle',f:'George',e:'statue truck jeep',w:['Nach dem Feuer läuft sofort eine Fluchtszene. Vorher speichern.'],s:[
'Vom Höhlenausgang den Weg hinauf zur großen Statue. Unten warten Harry im Wagen, Sussaro und zwei Wachen.',
'Das Vogelnest in die Öffnung des Drachenkopfs legen.',
'Die Lupe mit dem Nest benutzen. Der Kopf spuckt Feuer, die Wachen rennen davon.',
'Sobald du George steuern kannst: zum Heck des Wagens rennen und hineinspringen.'],
a:[['Flucht vor Sussaro','Sofort zum Heck des Wagens rennen und aufspringen','Den Weg vorher von oben ansehen']]},

{id:'dorf',n:'Glastonbury und der falsche Dichter',z:'e-glastonbury',f:'George',e:'cosmic faerie tristram hillage eamon omara melissa boxer shorts zazie butley',s:[
'Colonel Butley marschiert die Straße auf und ab und sucht seine Tochter. Auf der Bank am Pub sitzt Eamon O’Mara: nach ihm selbst fragen, bis du weißt, dass er fürs Fernsehen arbeitet und Gedichte schreibt.',
'In den Laden <b>Cosmic Faerie</b>. Postkartenständer und Gedichtband auf der Theke ansehen und im Band lesen.',
'Tristram Hillage auf den Gedichtband und Eamon ansprechen. Du bekommst ein <b>Exemplar</b> mit drei Silbermünzen im Einband.',
'Eamon mehrmals nach Tristram fragen. Er erkennt die Gedichte als abgeschrieben und stürmt in den Laden.',
'Während die beiden streiten, die Treppe hinauf zu Melissa. Mit ihr über ihren Vater und über Tristram reden.',
'Unten Tristram auf Colonel Butley und dann auf Bruno ansprechen. Für dein Schweigen rückt er Brunos <b>Boxershorts</b> heraus.',
'Im Inventar Metallstab und Gedichtband kombinieren: <b>drei Silbermünzen</b>.',
'Im Kiosk zu Madame Zazie. Münze geben, Postkarte zeigen, dann Boxershorts (dafür will sie noch eine Münze). Sie sieht Bruno im Feuer.'],
m:[['s:gedichtband','Gedichtband','enthält die Münzen, überführt Tristram'],['s:boxershorts','Brunos Boxershorts','für Madame Zazie'],['s:silbermuenzen','Silbermünzen','für Zazie, die letzte dient in Prag als Schraubenzieher']],
t:['Sagt Tristram nichts zu Bruno, fehlt meist das Thema Postkarte. Erst danach reagiert auch Madame Zazie.']},

{id:'scheune',n:'Die brennende Scheune',z:'e-glastonbury',f:'George',e:'barn bruno fire',s:[
'Die Tür in der Gasse links vom Pub ist verschlossen. Einmal probieren, dann Eamon auf der Bank um Hilfe bitten.',
'Vier Kisten stehen vor der Scheune. Die einzelne rechts vor den Stapel ziehen, die linke unter das Fenster bringen, die obere nach vorn schieben (Schema und <a href="#kisten">Kistenlotse</a>).',
'Auf die oberste Kiste steigen und durch die Öffnung klettern.',
'Bruno losbinden und durch dieselbe Öffnung hinaus.',
'Mit Bruno über alle Themen reden: Sussaro führt jetzt den Drachenkult und will die Energie der Erdlinien.'],
g:['scheune'],k:['k-scheune'],t:['Falsch geschoben? Verlass die Szene kurz, danach stehen Kisten wieder am Anfang.']},

{id:'geburtstag',n:'Vernons Safe',z:'e-theater',f:'Nico',e:'beatrice dvd safe tissue schlüssel newspaper key',s:[
'Nach dem Anruf Nicos Wohnung verlassen und zu Vernons Haus fahren. Durch die Gasse nach hinten und die Leitern hoch zur Küchentür.',
'Die Zeitung unter der Tür durchschieben, mit dem Bleistift den Schlüssel aus dem Schloss stoßen, Zeitung zurückziehen, <b>Schlüssel</b> nehmen, aufschließen.',
'Bei der Spüle in der Küche ein <b>Taschentuch</b> nehmen.',
'Im Schlafzimmer weint Beatrice. Taschentuch geben, dann nach dem Safe fragen: Vernon wollte ständig ihren Geburtstag wissen.',
'Am Safe unter dem Teppich <b>Beatrice</b> als Lösung wählen. Darin liegen ein <b>Diagramm</b> und eine <b>DVD</b>.',
'Wieder hinunter Richtung Hauptstraße. Ein roter Wagen rast auf Nico zu: ausweichen!'],
m:[['s:kuechenschluessel','Vernons Küchenschlüssel','öffnet die Hintertür'],['s:taschentuch','Taschentuch','für Beatrice'],['s:diagramm','Vernons Diagramm','Hinweis auf das Armillarium'],['s:dvd','Vernons DVD','in Nicos Wohnung abspielen']],
a:[['Der rote Jaguar','Den Ausweichknopf drücken, sobald das Symbol unten rechts erscheint','Eine Quelle rät, den Knopf fortlaufend zu tippen']],g:['schluessel']},

{id:'nachricht',n:'Vernons Botschaft',z:'e-theater',f:'Nico',e:'andre lobineau dvd maske mask',s:[
'In Nicos Wohnung die DVD in den Player am Fernseher legen. Merken: der <b>Schlüssel Salomos</b> und der Spruch mit den tanzenden Teufeln und Hexen.',
'Vom Telefon aus André Lobineau anrufen und von Vernon erzählen. Er kommt vorbei und deutet den Spruch auf die Île Saint-Louis.',
'Noch einmal telefonieren: die Zeitung nach der <b>Theatermaske</b> fragen. Danach geht es zum Theater.',
'Die Wohnung verlassen und zum Theater fahren.'],
t:['In Nicos Wohnung stehen Andenken an die ersten beiden Teile. Umsehen lohnt sich.']},

{id:'geruest',n:'Das Gerüst gegenüber',z:'e-theater',f:'Nico',e:'scaffolding billboard plakat theatre',s:[
'Der Haupteingang ist zu. Rechts die Straße hinunter und die erste Gasse links: Im roten Jaguar liegt die Theatermaske.',
'Auf der anderen Straßenseite dort auf das Gerüst klettern, wo kein Gitter davor ist. Leiter hoch auf Ebene 2.',
'Um die Ecke bis zum Ende, zwei Ebenen hoch, um die Ecke, eine Ebene hinab, dann die Leiter auf Ebene 5 und weiter auf Ebene 6.',
'Oben die <b>Schnur</b> der Plakatwand lösen. Noch passiert nichts, unten hängt sie fest.',
'Denselben Weg zurück bis Ebene 2. Die Leiter ignorieren und <b>über die Lücke daneben</b> springen.',
'Bis ans Ende, eine Ebene hoch und die Holzkiste dreimal ziehen. Von der Kiste aus auf die nächste Ebene klettern.',
'Die <b>Metallklammern</b> unten an der Plakatwand lösen. Sie kippt um und wird zur Brücke.',
'Drüben die Leiter aufs Dach, links die lange Leiter hinab und durch die grüne Doppeltür.'],
g:['geruest'],t:['Eine Quelle kommt mit zweimal Ziehen an der Kiste aus, die anderen nennen drei. Entscheidend ist, dass du von ihr aus die Kante darüber erreichst.']},

{id:'foyer',n:'Hinter dem Popcornstand',z:'e-theater',f:'Nico',e:'popcorn theatre foyer',s:[
'Die Stufen hinunter, durch die Tür oben links ins Treppenhaus und alle Treppen hinab.',
'Durch die Tür unten ins Foyer und zum Popcornstand laufen.',
'Sussaro und Petra kommen. Ein Pappbecher verrät Nico, das lässt sich nicht verhindern. Weiter geht es mit George.']},

{id:'hinterhof',n:'Durch das Buchlager',z:'e-theater',f:'George',e:'book repository container recycling',s:[
'Vom Theater die Straße hinauf und rechts durch den ersten Torbogen in den Hof mit dem Container.',
'Die Kiste links vom Container um ihn herum in die Lücke rechts daneben bringen.',
'Auf die Kiste steigen, den Deckel des Containers schließen und auf den Deckel klettern.',
'Das Fenster entriegeln, öffnen und einsteigen.'],k:['k-container']},

{id:'buchlager',n:'Kisten im Dunkeln',z:'e-theater',f:'George',e:'trapdoor falltür light switch crates',s:[
'Durch die Tür auf der anderen Seite in den großen Raum, dann oben links in die kleine Kammer.',
'Die einzelne Kiste aus der Ecke an den Stapel bringen, damit du hinaufsteigen kannst.',
'Von oben eine obere Kiste wegziehen: Dahinter sitzt der <b>Lichtschalter</b>. Licht an.',
'Kratzer am Boden verraten, wo es weitergeht. Die mittlere obere Kiste zur Seite, die mittlere untere herausziehen: eine <b>Falltür</b>.',
'Hinunter, den Gang entlang und am Ende zwei Leitern hoch in den Theatersaal.'],k:['k-buchlager']},

{id:'schnuerboden',n:'Nico von der Bühne holen',z:'e-theater',f:'George',e:'sandbag sandsack flap lighting rig',w:['Die zwei Sandsäcke müssen direkt nacheinander fallen. Vorher speichern.'],s:[
'Auf der Bühne sitzt Nico gefesselt, Flap bewacht sie. An der Seite die Schräge hinunter zur Tür neben der Bühne.',
'Durch die Tür und die Leiter hinauf über die Bühne.',
'Auf dem ersten Steg rechts das Kabel ziehen: Die Lampenschiene sinkt ein Stück.',
'An die Schiene springen, nach links hangeln und drüben hinunterlassen.',
'Um beide Ecken und die Stufen hoch. Den ersten Sandsack lösen, und <b>solange Flap sich umsieht</b>, sofort den zweiten.'],
a:[['Zwei Sandsäcke','Den ersten lösen, sofort zum zweiten und auch den lösen','Der erste lenkt nur ab, der zweite trifft']]},

{id:'tresor',n:'Der Tresor in der Garderobe',z:'e-theater',f:'George und Nico',e:'grease paint schminke strut safe swipe card',s:[
'Zurück ins Foyer und hinter dem Popcornstand den <b>Pappbecher</b> nehmen.',
'Links neben der Bühne die Treppe hinunter. Beim alten Bühnenaufzug liegt in einer Schachtel <b>Theaterschminke</b>.',
'Mit dem Aufzug auf die Bühne fahren. Becher und Schminke kombinieren und am <b>Bühnenscheinwerfer</b> schmelzen.',
'Unten im Gang die Garderobe mit dem Tresor suchen: verschlossen und zu schwer.',
'Eine Etage tiefer (hinter der einen Tür schießt jemand, geh weiter) steht genau darunter eine <b>Stützstrebe</b>.',
'Die Strebe mit der geschmolzenen Schminke einreiben, dann Nico aus dem Inventar mit ihr benutzen. Der Tresor kracht durch die Decke.',
'<b>Sicherheitskarte</b> und <b>Kristallartefakt</b> aufheben.'],
m:[['s:pappbecher','Pappbecher','Schmelztiegel für die Schminke'],['s:schminke','Theaterschminke','geschmolzen ein Schmiermittel'],['s:sicherheitskarte','Sicherheitskarte','ruft den Aufzug zur Kraftquelle'],['s:kristallartefakt','Kristallartefakt','wird George wieder abgenommen']],g:['schminke']},

{id:'omega',n:'Der Omega-Stein',z:'e-theater',f:'George und Nico',e:'omega stone power site elevator aufzug petra',w:['Nach dem Stein folgt eine Flucht in zwei Teilen: erst hängen, dann rennen.'],s:[
'Den Gang entlang zur verbrannten Leiche. Rechts neben dem großen Tor die Sicherheitskarte in den Leser stecken und hinunterfahren.',
'Durch den roten Tunnel und über die Brücke zur Lichtsäule. Hineingreifen, dann noch einmal: der <b>Omega-Stein</b>.',
'Auf dem Rückweg fährt der Aufzug hoch. Schnell an die Kante klettern und <b>hängen bleiben</b>.',
'Sussaro und Petra laufen vorbei. Nach links hangeln, bis du bei Nico bist, dann hochklettern.',
'Petras Schuss versagt. Sofort umdrehen und durch den Tunnel zum Aufzug rennen, ohne die Wände zu streifen.',
'Oben den <b>Flaschenöffner</b> in die Aufzugtür klemmen, sonst kommt sie hinterher.',
'Den Gang zurück, die Treppe hoch, mit dem Bühnenaufzug auf die Bühne und durch den Saal zur Leiter hinaus.',
'Draußen betäubt ein Fremder George und nimmt das Kristallartefakt. George behält dafür einen <b>Steinzylinder</b>.'],
m:[['s:omega','Omega-Stein','Tür im Kongo, Satellitenkarte, Tor in Ägypten'],['s:steinzylinder','Steinzylinder','öffnet den Totenkopf in Montfaucon']],
a:[['Verstecken an der Kante','An die Kante klettern, hängen bleiben, nach links hangeln','Nicht hochklettern, solange die beiden noch vor dir stehen'],['Flucht vor Petra','Umdrehen und mittig durch den Tunnel zum Aufzug rennen','Wer die Wand streift, verliert die entscheidende Sekunde']]},

{id:'tempeltor',n:'Das Tempeltor',z:'e-tempel',f:'George und Nico',e:'temple door padlock andre bruno',s:[
'In Nicos Wohnung mit allen über alles reden, bis die Reise in den Kongo feststeht.',
'Vor dem Tempel Nico aus dem Inventar mit dem Tor benutzen. Während sie zieht, mit dem Metallstab das Schloss abhebeln.',
'Hinten links ist eine Vertiefung in der Tür. Den Omega-Stein einsetzen.']},

{id:'stacheln',n:'Der Gang der Stacheln',z:'e-tempel',f:'George und Nico',e:'spikes scarf cogs zahnräder schal',w:['Tritt nicht einfach auf die gelben Platten. Beim ersten Mal reißt dich Nico noch zurück.'],s:[
'Links an die Kante springen, an allen drei Stachelreihen vorbeihangeln und am Ende hinunter.',
'Den Metallstab zwischen die <b>Zahnräder</b> an der Wand klemmen. Jetzt kann Nico durch den Gang nachkommen.',
'Den ersten Steinblock in die Mitte des Gangs und auf die Falle zu schieben. Die Stacheln fahren aus und bleiben an ihm hängen.',
'Den zweiten Block dahinter schieben, darüberklettern und den ersten weiter in die nächste Reihe drücken.',
'Über die Blöcke zum Toten und den alten <b>Schal</b> nehmen. Im Inventar ansehen: Eine <b>Metallscheibe</b> fällt heraus.',
'Zurück zu Nico und durch die Tür.'],
m:[['s:schal','Alter Schal','hält die Metallscheibe fest'],['s:metallscheibe','Metallscheibe','öffnet die Tür zum Alpha-Stein']],g:['stacheln'],
t:['Die Quellen zählen die Felder verschieden. Halte dich an das Prinzip: Ein Block steckt in jeder Stachelreihe, die du überqueren willst.']},

{id:'bodenplatten',n:'Die Bodenplatten',z:'e-tempel',f:'George und Nico',e:'floor tiles fisch skorpion schlange vogel fish scorpion snake bird',w:['Auf den Platten kannst du nicht speichern, und eine falsche Berührung wirft dich an den Anfang. Speichere vorher und renne nicht.'],s:[
'Nico aus dem Inventar auf eine Tierplatte schicken. Dann leuchten alle Platten mit diesem Tier und sind sicher.',
'Den leuchtenden Weg bis zur <b>nächsten leeren Platte</b> gehen, nicht zur übernächsten, auch wenn du sie erreichst.',
'Dort das nächste Tier ansagen. Reihenfolge: Fisch, Skorpion, Schlange, Fisch, Vogel, Skorpion, Schlange, Vogel, Fisch, Skorpion, Schlange.',
'Bei der <b>siebten</b> Ansage (Schlange) führen mehrere Wege weg. Nimm den unten links.',
'Nach der elften Ansage am anderen Ende hochklettern.'],
t:['Der <a href="#platten">Plattenmerker</a> zeigt dir groß, welches Tier als Nächstes dran ist.']},

{id:'steinbruecke',n:'Die wippende Brücke',z:'e-tempel',f:'George',e:'red blocks bridge slab blöcke',s:[
'In der Ecke unten links an die Kante hängen und hinunterlassen. Über die Lücke, dann nach rechts hangeln und die Absätze hinab bis zum Boden.',
'Im nächsten Raum wippt eine lange Steinplatte unter George. Ziel: den <b>obersten</b> der drei roten Blöcke auf ihr linkes Ende stellen.',
'Die drei Blöcke liegen auf drei Höhen und dienen einander als Brücke. Die ganze Folge steht im <a href="#kisten">Kistenlotsen</a>.',
'Über die beschwerte Platte laufen, am Ende springen und durch den Tunnel.'],k:['k-steinbruecke'],
t:['Das längste Rätsel im Kongo. Nach jedem Block kurz vergleichen, ob er wirklich dort liegt, wo der Lotse ihn haben will.']},

{id:'maschinen',n:'Die vier Maschinenteile',z:'e-tempel',f:'George',e:'mechanical devices machine console strahl',s:[
'Das Teil oben rechts steht fest. Die drei anderen müssen nacheinander über die Mitte daran andocken. Am Pult drehst du den Strahl und löst das Schieben aus.',
'<b>Teil unten rechts:</b> Strahl zweimal nach links drehen, auslösen. Es fährt in die Mitte. Einmal nach rechts drehen, auslösen: angedockt.',
'<b>Teil oben links:</b> Strahl so drehen, dass er von diesem Teil zur Mitte läuft, auslösen. Einmal nach links drehen, auslösen.',
'<b>Teil unten links:</b> auslösen, es fährt in die Mitte. Zeigen seine Zapfen in die falsche Richtung, dreh es um 180 Grad. Strahl wieder nach oben rechts richten und auslösen.',
'Sind alle vier verbunden, schießt ein Strahl in den Nebenraum. Folge ihm.'],
g:['maschinen'],t:['Zapfen gehören in Löcher: Vor jedem Andocken müssen die Zapfen zum festen Teil oben rechts zeigen.','Beim letzten Teil gehen die Quellen auseinander: Zwei drehen es in der Mitte um, zwei nicht. Schau auf die Zapfen, nicht auf die Zahl der Drehungen.']},

{id:'kristalle',n:'Der Kristallraum',z:'e-tempel',f:'George und Nico',e:'crystal room beam poles',s:[
'Links hinten das Sensorfeld einmal testen. Es lässt nur die halbe Türanzeige aufleuchten.',
'Strahl umlenken, immer dem Licht nach: Kristall 1 einmal rechts, 2 zweimal, 3 einmal rechts, 4 stehen lassen, 5 einmal links. Der Maschinenblock rutscht zur Seite.',
'Die freigelegte Treppe hinauf. Nico kommt mit herunter. Das zweite Sensorfeld ebenfalls testen.',
'Kristall 3 einmal links, 6 zweimal, 7 einmal rechts. Der Strahl trifft den Block jetzt von der anderen Seite.',
'Im Maschinenraum am Feld der verbundenen Maschine die <b>Richtung umkehren</b>. Der Strahl zieht den Block zurück, beide Felder sind frei.',
'Nico auf das Feld ansprechen und selbst das andere drücken. Mit beiden zugleich geht die Tür auf.'],
g:['kristalle'],t:['Nico schlägt das gemeinsame Drücken erst vor, wenn du beide Felder einzeln ausprobiert hast.','Bleibt Nico hinter dem Block hängen, kehre die Stromrichtung noch einmal um (so eine der Quellen).']},

{id:'alpha',n:'Der Alpha-Stein',z:'e-tempel',f:'George und Nico',e:'alpha stone petra earthquake',w:['Hinter der letzten Tür wartet Petra. Sobald die Erde bebt, zählt jede Sekunde.'],s:[
'Rechts die Stufe hinab, über die Lücke, um die Ecke und hoch bis zum Raum mit dem großen Tor.',
'Die Metallscheibe in die Wandplatte drücken und <b>gleich danach</b> den Schal darauf, damit sie nicht herausspringt.',
'Nico bitten, sie festzuhalten, und durch das offene Tor gehen.',
'Den <b>Alpha-Stein</b> aus der Lichtsäule holen und zurück.',
'Draußen steht Petra. Beim Beben sofort nach links rennen, über die Lücke springen, hochklettern und durch die Tür.'],
m:[['s:alpha','Alpha-Stein','Satellitenkarte und Tor in Ägypten']],
a:[['Einsturz im Kongo','Sofort nach links rennen, springen, hochklettern','Die Laufrichtung schon während der Zwischenszene halten']]},

{id:'flapsbuero',n:'Zurück ins Theater',z:'e-prag',f:'Nico',e:'theatre flap vase report security',s:[
'Nicos Wohnung wurde durchwühlt. Nach dem Gespräch allein zum Theater.',
'Durch den Saal, links neben der Bühne hinunter und in die Garderobe. Durch das Loch, das der Tresor hinterlassen hat, hinab.',
'Hinaus, um die Ecke und durch die Tür, durch die vorhin geschossen wurde.',
'Flap packt Nico: sofort den eingeblendeten Knopf drücken, sie schlägt mit einer Vase zu.',
'Im Raum dahinter den <b>Sicherheitsbericht</b> auf dem Tisch ansehen. Er nennt die Burg in Prag.'],
a:[['Flap greift an','Den Knopf drücken, sobald die Vase als Symbol erscheint','Er kommt direkt hinter der Tür, also schon mit dem Finger am Knopf hinein']]},

{id:'burgtor',n:'An der Wache vorbei',z:'e-prag',f:'George',e:'castle prague guard spotlight burger bin',w:['Ab hier wird geschlichen. Wachen und Hunde laufen feste Runden: erst eine ganze Runde zusehen, dann gehen. Nach jedem geschafften Abschnitt speichern.'],s:[
'Am Tor klingeln. George wird abgewiesen. Nico auf den Klingelknopf ansprechen, sie lenkt den Mann ab.',
'Hinter die Mauer links stellen. Wenn der Wächter zu Nico schaut, <b>schleichend</b> durch die Tür.',
'Links über die Mauer, dann über die nächste. Du stehst im Schatten neben dem Burgeingang.',
'Wenn Wache und Hund zum Torbogen laufen, die Stufen oben links hinauf.',
'Im Hof wandert ein Scheinwerfer. An der Wand entlang zu den Mülltonnen: Der halbe <b>Burger</b> ist wichtig, Schnur und Alufolie nicht.',
'Weiter am Rand entlang. Wenn der Lichtkegel weg ist, durch den Bogen zu den Kisten.'],
m:[['s:schnur','Schnur','wird nicht gebraucht'],['s:burger','Halber Burger','beruhigt den Wachhund'],['s:alufolie','Alufolie','wird nicht gebraucht']]},

{id:'burgmauer',n:'Über die Mauern zum Parkplatz',z:'e-prag',f:'George',e:'dog hund car park crates wall',s:[
'Im kleinen Hof die Kisten so stellen, dass du über die Mauer kommst (Kistenlotse: „Kleiner Burghof“).',
'Auf der Mauer bis zum Ende, hinauf und den schmalen Vorsprung am Gebäude entlang, über zwei Brüstungen und um die Ecke.',
'Im Rücken der Wache hinab, durch den Bogen auf das Rasenstück mit dem Baum.',
'Warten, bis der Wächter nach rechts geht, dann hinter ihm quer hinüberschleichen. Nicht die Treppe nehmen.',
'Die nächsten Kisten schieben, bis eine an der linken Mauer steht, und hinüberklettern.',
'Am Zaun dem Hund den Burger geben. Hinter dem großen Container entlang und an der Wand rechts durch den Bogen.'],
k:['k-burghof','k-zweiterhof'],t:['Laut einer Quelle geht es auch ohne Burger: Lass den Hund bellen, der Wächter läuft hin, und du schleichst hinter ihm vorbei.']},

{id:'parkplatz',n:'Jeep und Fernbedienung',z:'e-prag',f:'George',e:'remote control jeep car jack coal kurbel wagenheber',s:[
'An der Wand entlang zu Nico, die hinter dem Tor steht. Sie braucht eine Fernbedienung.',
'Weiter an der Wand bis zum Jeep. Vorn liegt die <b>Fernbedienung</b>.',
'Zurück und das Tor für Nico öffnen. Die beiden verstecken sich von selbst.',
'Am Blechverschlag Nico aus dem Inventar mit dem <b>roten Knopf</b> benutzen. Sie hält ihn, du holst die <b>Wagenheberkurbel</b> von der Tür (und das Stück Kohle).',
'Am Jeep die Kurbel mit dem Wagenheber benutzen, vorn die Handbremse lösen und hinten schieben.',
'Über die Motorhaube auf das Dach und das Fallrohr hoch. Es bricht, Nico bleibt unten.'],
m:[['s:fernbedienung','Fernbedienung','öffnet Nico das Tor'],['s:kurbel','Wagenheberkurbel','senkt den Jeep, öffnet später den Stein in Ägypten'],['s:kohle','Stück Kohle','Gruß aus Teil 2, wird nicht gebraucht']]},

{id:'verkleidung',n:'Nico wird Petra',z:'e-prag',f:'Nico',e:'wig bleach hair dryer grind stone chef koch bleichmittel fön',s:[
'Die <b>Rohrhalterung</b> vom Dach aufheben, über den Jeep hinunter und auf die Haube der schwarzen Limousine. Mit der Halterung das Fenster aufhebeln.',
'Die Stufen hoch in die Halle und die Treppe in den ersten Stock. Eine Diele knarrt, Nico versteckt sich von allein.',
'Durch den Gang mit den roten Vorhängen, letzte Tür links: Petras Zimmer.',
'Aus dem Koffer am Bett den <b>Föhn</b>. Aus der Truhe hinter dem Wandschirm die <b>braune Perücke</b>. Die Truhe noch einmal ansehen und den winzigen Knopf mit dem Bleistift drücken: ein <b>Schleifstein</b>.',
'Hintere Treppe hinab, durch den Raum in die Küche. Dem Koch den Schleifstein geben. Während er schärft, das <b>Bleichmittel</b> aus dem Regal nehmen.',
'In Petras Bad: Perücke ins Waschbecken, Bleichmittel darüber, föhnen. Nico setzt sie auf.'],
m:[['s:rohrhalterung','Rohrhalterung','hebelt das Fenster auf'],['s:foehn','Föhn','trocknet die Perücke'],['s:braune-peruecke','Braune Perücke','wird gebleicht zur Petra-Frisur'],['s:schleifstein','Schleifstein','für den Koch'],['s:bleichmittel','Bleichmittel','macht die Perücke blond']],g:['peruecke']},

{id:'daecher',n:'George auf den Dächern',z:'e-prag',f:'George',e:'ledge gargoyle store room oil lamp tin cup grate gitter öl',s:[
'Die Kiste unter die hohe Treppe bringen, hinauf und bis zur verschlossenen Tür.',
'Rechts über das Mäuerchen. Den verwitterten Wasserspeier vom Sims stoßen.',
'Am Gebäude entlang, an der schmalen Stelle dicht an die Wand treten. Um die Ecke auf das Dach darunter hinab.',
'An den Träger springen, nach rechts hangeln und durch das offene Fenster in den Lagerraum.',
'Kisten verschieben, bis der Durchgang zum zweiten Fenster frei ist.',
'Draußen die Stufen hinab zum Baum. Aus dem alten Fallrohr in der Gasse die <b>Blechtasse</b> nehmen.',
'Zurück in den Lagerraum. Die Öllampe aufdrehen, Öl mit der Tasse auffangen, wieder zudrehen.',
'Mit dem Öl die Scharniere des rostigen <b>Gitters</b> neben dem Rasenstück schmieren, öffnen und hinunter.'],
m:[['s:blechtasse','Blechtasse','fängt das Lampenöl auf']],k:['k-vorsprung','k-lagerraum']},

{id:'burgkarte',n:'Eine Karte für Petra',z:'e-prag',f:'Nico',e:'validated card security desk reader',s:[
'Verkleidet kannst du dich frei bewegen. Durch das Hauptportal hinaus und rechts die Stufen hinab.',
'Hinter dem kleinen Gebäude den Wachmann unter dem Torbogen ansprechen: eine <b>Karte</b>, noch nicht freigeschaltet.',
'Zurück hinein und rechts in den Sicherheitsraum. Der Frau am Schreibtisch die Karte geben und freigeschaltet wieder mitnehmen.',
'Auf der anderen Seite der Halle die Tür mit dem Kartenleser. Den <b>Leser</b> anwählen, nicht den Türgriff, und die Karte benutzen.',
'Beide Treppen hinunter und den Tunnel entlang. Jemand kommt …'],
m:[['s:burgkarte','Zugangskarte','öffnet Keller und Umkleide']]},

{id:'waschkueche',n:'Mit dem Wäschewagen durch die Tür',z:'e-prag',f:'George',e:'washing machine trolley laundry',s:[
'George landet in der Waschküche. Die alte Waschmaschine auf den Wäschewagen schieben.',
'Um die Mauer herum hinter den Wagen und ihn gegen die verschlossene Tür rammen.',
'Den Gang hinunter, um die Ecke und die zweite Abzweigung rechts. Dort trifft George auf Nico und ihren Feuerlöscher.'],k:['k-waschkueche']},

{id:'verlies',n:'Brunos Verlies',z:'e-prag',f:'George und Nico',e:'bruno grille uniform silver coin map helicopter',s:[
'Nico aus dem Inventar mit der Sicherheitstür benutzen. Dahinter liegt im offenen Spind eine <b>Uniform</b> für George.',
'Den Tunnel zurück und weiter zur Wache. Nico faucht sie an, ihr dürft durch.',
'Die Stufen hinunter, durch das Tor in den Raum mit den Kisten. Eine obere Kiste muss unter das Lüftungsgitter.',
'Am Gitter lauschen: Bruno ist nebenan. Es folgt eine Szene mit Sussaro.',
'Mit der letzten <b>Silbermünze</b> die Schrauben lösen und Nico hindurchschicken. Sie öffnet die Tür.',
'Im Verhörraum die Karte an der Wand ansehen (Ägypten!), dann den Schreibtisch und den Knopf darunter drücken. Durch die Geheimtür hinaus.'],
k:['k-verlies'],t:['Der Knopf ist ein eigener Auswahlpunkt am Schreibtisch. Wechsle die markierten Punkte durch, wenn du nur den Tisch siehst.']},

{id:'pissoir',n:'Montfaucon: Seil und Schlüssel',z:'e-montfaucon',f:'George',e:'flobbage alphonse scaffolding manhole sewer key rope pissoir',s:[
'André erklärt das Wappen auf dem Schal, George fährt allein nach Montfaucon.',
'Auf das Baugerüst am Haus klettern. Die Toilettenfrau scheucht dich herunter.',
'Sie so lange auf die Pissoirs ansprechen (etwa dreimal), bis George sie schmutzig nennt. Sie geht putzen.',
'Sofort wieder hinauf, über die Lücke, um die Ecke und hinten auf die untere Ebene: das <b>Seil</b>.',
'Am gelben Laster den <b>Kompressor</b> abschalten. Solange Flobbage abgelenkt ist, den <b>Kanalschlüssel</b> aus seiner Tasche nehmen.',
'Seil und Schlüssel kombinieren und mit dem Gullydeckel benutzen, das andere Ende hängt am Laster.',
'Flobbage nach sich selbst und nach dem Fahrer Alphonse fragen: Der fürchtet Erdbeben. Alphonse im Führerhaus ansprechen, er rast los und reißt den Deckel mit.'],
m:[['s:seil','Seil','verbindet Schlüssel und Laster'],['s:kanalschluessel','Kanalschlüssel','greift in den Gullydeckel']],g:['gully']},

{id:'katakomben',n:'Die Mikrowellenfalle',z:'e-montfaucon',f:'George',e:'catacombs skull microwave guard kitchen iron key',w:['Ein Lauf auf Zeit: Vor der Mikrowelle speichern und den Weg einmal ohne Eile abgehen.'],s:[
'Über die Planke und links um die Ecke. Den <b>Steinzylinder</b> in den Mund des Totenkopfs stecken.',
'Die Stufen hinab, an der ersten Abzweigung rechts und der Blutspur folgen.',
'Im Raum mit den toten Templern die Leiche hinter der Tür durchsuchen: <b>alter Eisenschlüssel</b>.',
'Weiter den Gang hoch, bis du den Wächter in der Küche siehst. Dann zurück.',
'Die Uhr der <b>Mikrowelle</b> stellen, sofort hinaus und in den Raum gegenüber.',
'Der Wächter geht dem Klingeln nach. Sobald er drin ist: Tür zu, Eisenschlüssel benutzen.',
'Durch die Küche und die rechte Tür der Blutspur nach.'],
m:[['s:eisenschluessel','Alter Eisenschlüssel','sperrt den Wächter ein']],
a:[['Mikrowelle','Uhr stellen, hinausrennen, gegenüber verstecken, dann Tür schließen und abschließen','Etwa zehn Sekunden. Den Schlüssel vorher im Inventar anwählen, dann liegt er griffbereit']],g:['mikrowelle']},

{id:'weinregal',n:'Das Weinregal',z:'e-montfaucon',f:'George',e:'wine bottles st stefan flaschen',s:[
'Die Blutspur endet vor einem Regal. Fünf Flaschen lassen sich einzeln herausziehen.',
'Sie müssen der Reise des heiligen Stefan folgen, von der André erzählt hat: Israel, Italien, Deutschland, Reims, Berentoires.',
'Also: <b>grün links, rot links, rot rechts, weiß, blau</b>.',
'Die Wand öffnet sich. Dahinter liegt der sterbende Mann vom Theater und nennt dir „die Statue“.'],g:['wein'],
t:['Georges Notizblock hält die Reiseroute fest. Die Etiketten zeigen die Herkunft.']},

{id:'kirche',n:'Ein Uhr drei',z:'e-montfaucon',f:'George',e:'church bible revelation clock 1:03 psi stone preceptor statue',w:['Du durchquerst die Kirche dreimal unter den Augen der Wachen. Nach jedem Weg speichern.'],s:[
'Durch den Umkleideraum und die rechte Tür in die Kirche. Dein Ziel ist die Tür auf der anderen Seite.',
'Wenn die nächste Wache die Stufen hinuntergeht, zur Kanzel und dahinter warten.',
'Bei der nächsten Runde hinter den Schirm auf der Bühne, bei der übernächsten durch die Tür rechts.',
'Dort die mittlere der drei Statuen ansehen und die <b>Messingplakette</b> anwählen: ein Vers aus der Offenbarung.',
'Zurück zur <b>Kanzel</b> und die Bibel lesen: Offenbarung 1, Vers 3.',
'Wieder hinüber und die stehende Uhr auf <b>1:03</b> stellen. Die Statue gibt eine Treppe frei.',
'Oben schlägt dich der Präzeptor zum Ritter und übergibt den <b>Psi-Stein</b>.'],
m:[['s:psi','Psi-Stein','Satellitenkarte und Tor in Ägypten']],g:['uhr'],
t:['In der Kanzel sieht dich niemand. Du kannst die Bibel auch schon auf dem Hinweg lesen, die Plakette musst du trotzdem ansehen.']},

{id:'satellit',n:'Drei Steine auf der Karte',z:'e-aegypten',f:'George',e:'map egypt satellite psi omega alpha nil',s:[
'In Nicos Wohnung mit allen reden und Nico nach Ägypten fragen. Sie öffnet eine Satellitenkarte.',
'<b>Psi-Stein</b> mit der Karte benutzen: Das Nildelta hat seine Form.',
'<b>Omega-Stein</b>: eine Flussbiegung.',
'<b>Alpha-Stein</b>: Der fehlende Punkt markiert das Armillarium.'],g:['satellit']},

{id:'ruinen',n:'Die Ruinen am Nil',z:'e-aegypten',f:'George und Nico',e:'egypt guard armillary jack handle',s:[
'Nico läuft voraus und wirft etwas um. Die Wachen beginnen zu patrouillieren.',
'Hinter die kleine zerfallene Mauer links. Warten, bis Wache und Hund zum anderen Ende gehen.',
'Zur geschwungenen Mauer, Deckung wechseln, wenn der Wächter umdreht, und links weiter bis zu Nico.',
'An der Wand die drei eingeritzten Buchstaben ansehen und die <b>Wagenheberkurbel</b> mit dem Stein benutzen.'],
a:[['Vorbei an der Hundestreife','Erst laufen, wenn Wache und Hund am anderen Ende sind','Schleichend beginnen, erst weit hinter der Mauer rennen']]},

{id:'anubis',n:'Die Prüfungen des Anubis',z:'e-aegypten',f:'George und Nico',e:'horus killer brother witness river puzzle mörder bruder zeuge',s:[
'Erste Prüfung: Alpha, Omega und Psi in das runde Tor einsetzen.',
'Zweite Prüfung: Horus trägt Mörder, Bruder und Zeugen einzeln über den Fluss. Der Mörder darf ohne Horus nie mit einem der beiden allein sein. Erlaubt sind <b>sieben</b> Fahrten.',
'Mörder hin, leer zurück, Bruder hin, <b>Mörder wieder mit zurück</b>, Zeuge hin, leer zurück, Mörder hin.',
'Hör dir an, was Anubis am Ende über Betrug sagt. Das wird auf dem Rückweg wichtig.'],
t:['Zum Ausprobieren ohne Folgen gibt es die <a href="#faehre">Horus-Fähre</a>.','Ob Bruder oder Zeuge zuerst fährt, ist logisch egal. Alle Quellen nehmen den Bruder.']},

{id:'armillarium',n:'Das Armillarium',z:'e-aegypten',f:'George und Nico',e:'armillary bomb key of solomon susarro crates blocks',w:['Zwei schnelle Eingaben gleich zu Beginn, eine dritte an der Bombe.'],s:[
'Im Zwischenspiel den Knopf drücken, um auf Flap zu springen, und noch einmal, um Sussaro die Waffe wegzutreten.',
'Der wahre Großmeister erscheint und geht mit Petra. Mit Bruno und Nico reden und den <b>Schlüssel Salomos</b> aus der Maschine nehmen.',
'Die Treppe hoch, oben rechts: eine Bombe. Sofort den Knopf zum Springen drücken.',
'Die Explosion reißt einen Spalt auf. Zwei Blöcke: Der untere im Spalt ist die Brücke für den oberen (Kistenlotse).',
'Vom oberen Block über die Mauer hinaus. Die Linien am Globus treffen sich in Glastonbury.',
'Bei Anubis endet der Weg: Er tötet, wer betrügt, und lässt die anderen frei. George will sich opfern, Bruno kommt ihm zuvor.'],
m:[['s:schluessel-salomos','Schlüssel Salomos','löst das Schwert im letzten Kapitel']],k:['k-armillarium'],
a:[['Sprung auf Flap und Tritt','Zweimal kurz hintereinander den eingeblendeten Knopf drücken','Laut einer Quelle genügt es, den Knopf gedrückt zu halten (PC-Fassung)'],['Die Bombe','Am Treppenende sofort den Sprungknopf drücken','Den Knopf schon beim Annähern bereithalten']],
t:['Vergisst du den Schlüssel, nimmt George ihn laut einer Quelle von selbst mit.']},

{id:'hofmauer',n:'Die letzten Kisten',z:'e-finale',f:'George',e:'final crate puzzle glastonbury tor',s:[
'Harry fliegt euch zurück. Die Straße hinauf und rechts durch das offene Tor in den Hof.',
'Die Straße zum Hügel ist gesperrt. Ziel ist die <b>Lücke in der linken Mauer</b>.',
'Nahe der Mauer steht ein Dreierstapel. Seine oberste Kiste soll nach links vor die Lücke, aber links fehlen noch zwei Lagen, auf die du sie schieben kannst.',
'Baue also neben dem Dreierstapel einen Zweierstapel und schiebe die oberste Kiste hinüber. Die ganze Folge steht im <a href="#kisten">Kistenlotsen</a>.',
'Hinaufklettern und durch die Lücke.'],g:['mauer'],k:['k-hofmauer'],
t:['Das schwerste Kistenrätsel des Spiels. Jede Quelle löst es mit anderen Zügen, also darfst du improvisieren, solange am Ende die drei Lagen stehen.']},

{id:'drache',n:'Das Schwert und der Drache',z:'e-finale',f:'George',e:'dragon sword king arthur excalibur grand master',w:['Letzte Aktionsszene. Du darfst sie beliebig oft versuchen, brauchst aber wahrscheinlich mehrere Anläufe.'],s:[
'Nico kümmert sich um Petra. George stürzt in ein Grab unter dem Hügel.',
'Den <b>Schlüssel Salomos</b> in die Vertiefung am Sockel setzen und das Schwert herausziehen.',
'Draußen sofort <b>nach rechts</b> hinter die Mauer rennen. Dort bist du sicher.',
'Den Drachen zum Feuern verleiten und seitlich ausweichen. Meist folgen zwei Feuerbälle schnell aufeinander.',
'Glüht er blau, kommt gleich der nächste Stoß: schräg nach links vorn rennen und am Rand weiter bis zu ihm.',
'Nah genug erscheint das Schwert als Knopf. Drücken, Ende.'],g:['drache'],
a:[['Der Drache','Rechts in Deckung, Feuerbälle seitlich ausweichen, beim blauen Glühen schräg links nach vorn, Schwert benutzen','Durchgehend rennen, nie geradeaus in den Feuerball']],
t:['Lass den Abspann bis zum Schluss laufen, danach kommt noch ein kleiner Bonus.']}
];

// Kistenrätsel. h hoch, r runter, li links, re rechts. Zug: [Kiste, 'h3 re1', Hinweis]
const KISTEN=[
{id:'k-flugzeug',o:'flugzeug',n:'Flugzeug',b:2,ziel:'Gewicht ins Heck bringen',z:[['Kiste links','re1','Vorher den Riemen lösen'],['Dieselbe Kiste','r0','Bis sie ganz im Heck ansteht']]},
{id:'k-scheune',o:'scheune',n:'Brennende Scheune',b:2,ziel:'Drei Kisten als Treppe unter das Fenster',d:'Hier ist „hoch“ die Richtung zur Scheune.',z:[['Einzelne Kiste rechts','li3','Nach vorn vor die beiden mittleren Kisten. Eine Quelle nennt es „dreimal zurück“'],['Kiste links','h2 re1','Steht jetzt unter dem Fenster'],['Obere Kiste','h2','Darauf steigen und einklettern']]},
{id:'k-container',o:'hinterhof',n:'Container am Buchlager',b:2,ziel:'Kiste in die Lücke rechts vom Container',z:[['Kiste links vom Container','r3',''],['Dieselbe Kiste','re9','Unter dem Container entlang'],['Dieselbe Kiste','h3','Steht in der Lücke, Deckel schließen']]},
{id:'k-buchlager',o:'buchlager',n:'Buchlager',b:2,ziel:'Lichtschalter und Falltür freilegen',z:[['Einzelne Kiste in der Ecke','r2 re7',''],['Nächste Kiste rechts','re1','Berührt jetzt den Doppelstapel'],['Die erste Kiste','re4','Daraufsteigen'],['Obere rechte Kiste','zu dir 1','Lichtschalter drücken'],['Obere mittlere Kiste','li1','Von der rechten Kiste aus'],['Untere mittlere Kiste','r2','Darunter ist die Falltür']]},
{id:'k-steinbruecke',o:'steinbruecke',n:'Wippende Brücke',b:2,ziel:'Oberster Block auf das Brückenende',z:[['Mittlerer Block','h1','Landet auf dem unteren Block'],['Mittlerer Block','li7 h1',''],['Unterer Block','r2 li9 h4 re2',''],['Mittlerer Block','h2',''],['Oberer Block','re4',''],['Mittlerer Block','r3 re4 h3',''],['Oberer Block','re3',''],['Mittlerer Block','r3 re2',''],['Unterer Block','li2 r4 re9 h2',''],['Mittlerer Block','re1 h2',''],['Oberer Block','r1 re3','Beschwert jetzt das Ende der Platte']]},
{id:'k-burghof',o:'burgmauer',n:'Kleiner Burghof',b:2,ziel:'Stufe an die rechte Mauer',z:[['Obere Kiste links','h1','Auf die Nachbarkiste. Gameswelt beschreibt diese Richtung als „nach rechts“'],['Einzelne Kiste links','r1 re2 h1','Steht rechts neben den beiden Kisten'],['Obere Kiste','re1','Hinaufsteigen und zur Mauer springen']]},
{id:'k-zweiterhof',o:'burgmauer',n:'Zweiter Burghof',b:2,ziel:'Eine Kiste an die linke Mauer',z:[['Nächste Kiste','r1','Gameswelt zieht sie zwei Felder'],['Zweite Kiste','re1','Vorher über die erste klettern'],['Dritte Kiste','h1','Richtung nur aus dem Bild ableitbar'],['Vierte Kiste','li1','Steht an der Mauer']]},
{id:'k-vorsprung',o:'daecher',n:'Kiste auf dem Dach',b:1,ziel:'Unter die hohe Treppe',z:[['Kiste','li5',''],['Kiste','r3',''],['Kiste','li1','Daraufsteigen und hochspringen']]},
{id:'k-lagerraum',o:'daecher',n:'Lagerraum mit Öllampe',b:2,ziel:'Weg zum zweiten Fenster öffnen',z:[['Oberste Kiste','h1','Auf die Kiste oben links'],['Untere linke Kiste','re2 h1',''],['Obere linke Kiste','re2',''],['Untere linke Kiste','r1','Darüberklettern, durch die Lücke zum Fenster']]},
{id:'k-waschkueche',o:'waschkueche',n:'Waschmaschine',b:1,ziel:'Auf den Wäschewagen',z:[['Waschmaschine','li2',''],['Waschmaschine','r2',''],['Waschmaschine','li9','Rutscht auf den Wagen']]},
{id:'k-verlies',o:'verlies',n:'Kistenraum im Keller',b:1,ziel:'Obere Kiste unter das Gitter',z:[['Einzige einzelne Kiste','r3',''],['Linker Doppelstapel am Tor','li1 r3',''],['Einzelne Kiste am Tor','r4 re2',''],['Obere Kiste','li2 h1',''],['Mittlere Kiste','h2 li1',''],['Obere Kiste','h1','Steht unter dem Lüftungsgitter']]},
{id:'k-armillarium',o:'armillarium',n:'Armillarium',b:2,ziel:'Oberer Block an die hintere Mauer',z:[['Unterer Block im Spalt','re1 r1','Gameswelt zieht ihn zwei Felder herunter'],['Oberer Block','zu dir 1',''],['Oberer Block','li5 li8','Gleitet über den unteren Block'],['Oberer Block','h5 li4 h1','Steht rechts vom Spalt'],['Unterer Block','h1 li2 h5','Neue Brücke'],['Oberer Block','li2 h5','Hinaufklettern']]},
{id:'k-hofmauer',o:'hofmauer',n:'Hof in Glastonbury',b:1,ziel:'Oberste Kiste vor die Mauerlücke',z:[['Einzelkiste links am Dreierstapel','h1 re2',''],['Kiste rechts der kleinen Mauer','re1',''],['Kiste rechts der Bank','r2 li1',''],['Kiste unterhalb der Bank','re1 h1',''],['Kiste auf der Bank','re1',''],['Kiste rechts der Bank','r1 li1',''],['Kiste von der Bank','r2 li1',''],['Kiste oberhalb der kleinen Mauer','li1',''],['Kiste unterhalb der Bank','li2 r1',''],['Obere Kiste des Zweierstapels','li1','Jetzt rechts der kleinen Mauer'],['Linke Einzelkiste','h1 li2',''],['Rechte Einzelkiste','h1 li2',''],['Obere Kiste des Zweierstapels','h1 li2',''],['Einzelkiste rechts vom Zweierstapel','h1 li2 r2','Steht links am Dreierstapel'],['Einzelkiste oben rechts','li1 h1 li2 r1','Links am Zweierstapel'],['Obere Kiste des Zweierstapels','li1 r1','Zwei Lagen neben dem Dreierstapel'],['Oberste Kiste des Dreierstapels','li1','Vorher auf die kleine Mauer steigen']]}
];

const PLATTEN=[['Fisch',''],['Skorpion',''],['Schlange',''],['Fisch',''],['Vogel',''],['Skorpion',''],['Schlange','Mehrere Wege: Nimm den unten links.'],['Vogel',''],['Fisch',''],['Skorpion',''],['Schlange','Letzter Weg, danach hochklettern.']];

const START=[
['Kein Kampf, kein Game Over','Es gibt weder Lebenspunkte noch klassische Bosse. In Aktionsszenen musst du rechtzeitig laufen oder drücken. Geht es schief, beginnt nur diese Szene neu, so oft du willst.'],
['Die vier Kreise unten rechts','Sie stehen für die vier Tasten rechts auf dem Controller. Die Symbole wechseln je nachdem, wovor du stehst: ansehen, benutzen, nehmen, reden, klettern. Steht mehreres nebeneinander, lässt sich die Markierung weiterschalten.'],
['Laufen, rennen, schleichen','Rennen und Schleichen liegen laut einem Test der PS2-Fassung auf R1 und R2. Schleichen brauchst du ab Prag ständig, Rennen bei jeder Flucht.'],
['Inventar','Sieh dir jeden Fund im Inventar an, manches enthält noch etwas. Dort kannst du Dinge kombinieren. Sind beide unterwegs, ist auch die <b>andere Figur ein Eintrag</b>: Benutze Nico mit allem, was George allein nicht schafft.'],
['Kisten','Schieben und ziehen geht nur auf gleicher Höhe. Zum Ziehen brauchst du Platz hinter dir. Eine obere Kiste gleitet auf eine gleich hohe daneben.'],
['Speichern','Über das Pausemenü, aber nicht in Gesprächen, nicht in Aktionsszenen und nicht auf den Bodenplatten. Speichere bei jedem „Vorher wissen“ in dieser Lösung.']];
const FEHLER=['Ein Gesprächsthema nur einmal gewählt: Manche brauchen zwei bis vier Anläufe, bis der entscheidende Satz fällt.','Den Metallstab in der Höhle stecken gelassen. Ohne ihn kommst du nicht an das Nest.','Kisten festgefahren: Verlass den Raum und komm zurück, dann stehen sie wieder am Anfang.','Losgeschlichen, ohne die Runde der Wache einmal ganz anzusehen.','Nach einer gelungenen Reaktion durchgeatmet. Oft folgt die zweite Eingabe sofort.'];

const EXTRAS=[
['s:paris-ausblick','Paris bei Tag','Dem Skater den Lippenstift anbieten. Er reagiert nicht, aber an der Hauptstraße öffnen sich zwei Ausgänge zu Pariser Sehenswürdigkeiten: vor der Politesse rechts und hinter ihr über die Straße. Am besten, bevor du die Politesse nach dem Sportwagen fragst.','strasse'],
['s:nico-klingel','Nicos vier Ablenkungen','Am Burgtor hinter der Mauer stehen bleiben und Nico viermal klingeln lassen.','burgtor'],
['s:apfelbild','Das Apfelbild','Vernons Bild mit dem Apfel im Wohnzimmer ansehen und auf den Künstler achten.','vernon'],
['s:andenken','Andenken in Nicos Wohnung','Stücke aus den ersten beiden Teilen, darunter die rote Clownsnase.','nachricht'],
['s:kohlegruss','Das Glücksstück Kohle','Am Blechverschlag aufheben und George dazu hören.','parkplatz'],
['s:hologramm','Durch Anubis hindurch','Nach dem Armillarium durch das Hologramm laufen.','armillarium'],
['s:abspann','Bonus nach dem Abspann','Den Abspann vollständig laufen lassen.','drache']];

const QUELLEN=[
['Gameswelt','https://www.gameswelt.de/baphomets-fluch-3/komplettloesung/komplettloesung-4548','deutsche Komplettlösung in 28 Teilen'],
['Tom Hayes, bei DLH.net','https://ad.dlh.net/de/cheats/30190/broken-sword-3---the-sleeping-dragon.html','englische Komplettlösung mit allen Kistenzügen und Gegenstandsliste'],
['OutRider, bei The Spoiler','https://www.the-spoiler.com/ADVENTURE/Revolution/broken.sword.3.5.html','englische Lösung, gelesen bis Prag'],
['The Walkthrough King','https://www.walkthroughking.com/text/brokensword3.aspx','englische Komplettlösung, Gegenprobe'],
['MaGtRo, bei Just Adventure','https://www.justadventure.com/walkthrough/broken-sword-3/','englische Lösung, Gegenprobe für den Tempel'],
['Malcolm Schmidt, bei Just Adventure','https://www.justadventure.com/walkthrough/broken-sword-3-2/','Einzelseiten zu Rätseln, Zeitszenen und versteckten Extras'],
['TweakTown','https://www.tweaktown.com/gaming/1978/broken_sword_the_sleeping_dragon_ps2_review/index.html','Test der PS2-Fassung, Quelle für die Steuerung'],
['Wikipedia','https://de.wikipedia.org/wiki/Baphomets_Fluch:_Der_schlafende_Drache','Fassungen, Erscheinen, Spielprinzip']];
const UNSICHER=[
'<b>Tastenbelegung der PS2:</b> Nur der Test von TweakTown beschreibt sie. Er nennt R1 und R2 für Rennen und Schleichen, sagt aber nicht, welche Taste was tut. Er nennt außerdem den rechten Stick zum Laufen, probiere beide.',
'<b>Richtungen und Felderzahlen bei Kisten:</b> Die Quellen zählen verschieden und blicken aus wechselnden Kamerawinkeln. Kellerraum, Dachkiste, Waschmaschine und der Hof in Glastonbury stammen im Detail aus nur einer Quelle.',
'<b>Letztes Maschinenteil im Kongo:</b> Ob es in der Mitte gedreht werden muss, beschreiben die Quellen unterschiedlich.',
'<b>Blöcke im Stachelgang:</b> Das Prinzip ist sicher, die genaue Zahl der Felder nicht.',
'<b>PS2 oder PC:</b> Die meisten Lösungen wurden am PC geschrieben. Ein Hinweis auf andere Rätsel in der PS2-Fassung fand sich nicht, bestätigt ist das aber auch nicht.',
'<b>Versteckte Extras:</b> Sie stammen aus einer einzigen Quelle, der Bonus nach dem Abspann ebenfalls.',
'<b>Schreibweisen:</b> Sussaro heißt in englischen Texten Susarro. Einige Eigennamen kennen wir nur aus englischen Quellen.'];
