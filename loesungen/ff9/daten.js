// Komplettlösung Final Fantasy IX: nur Daten, kein Zugriff auf die Seite.
// Station: id, cd, n Name, e englische Namen (für die Suche), p Team, s Schritte, l Schätze,
// b Bosse [Name, englisch, HP, Schwäche, klaubar, Taktik], w Warnungen, t Tipps, g Grafiken
const ORTE=[
{id:'primavista',cd:1,n:'Theaterschiff Prima Vista',e:'Prima Vista, Masked Man, Baku',p:'Zidane, Blank, Cinna, Marcus',
s:['Im dunklen Frachtraum in die Mitte gehen und die Kerze anzünden.','Links und rechts an der Wand suchen, dann den Namen bestätigen.','Den Maskierten besiegen. Vorher alle drei Sachen klauen: Drei von euch können das.','Der Besprechung zuhören.'],
l:['47 Gil (linke Wand)','Potion (rechte Wand)'],
b:[['Maskierter','Masked Man, Baku','188','keine','Potion, Armreif, Silenquedea','Harmlos, stolpert oft. Erst klauen, dann zuschlagen. Die Silenquedea ist für Stunden Zidanes beste Waffe.']],
t:['Klauen ist in diesem Spiel fast immer besser als kaufen. Wie lange es im Schnitt dauert, zeigt der <a href="#klauen">Klau-Rechner</a>.']},

{id:'alexandria',cd:1,n:'Burgstadt Alexandria',e:'Alexandria, Vivi, Puck, Rat Kid',p:'Vivi',
s:['Zuerst nach unten zum Platz mit der Statue und dort die Ecken absuchen, dann die Hauptstraße hinauf.','Häuser, Kneipe und Itemladen durchsuchen. Auf dem großen Platz die Eintrittskarte am Schalter zeigen: Sie ist gefälscht, dafür gibt es drei Karten.','Links in die Gasse, bis der Rattenjunge (Puck) auftaucht. Deine Antworten sind egal.','Im Turm am Ende der Gasse die Leiter hoch und am Seil ziehen. Unten liegen danach drei Karten.','Zum Platz und wieder in die Gasse gehen. Pucks Vorschlag annehmen, Schmiere stehen, ihm zum Turm folgen.','Beim Mogry speichern und seinen Brief annehmen, dann über die Dächer laufen und dabei die Schornsteine untersuchen.','Im Theaterstück gegen König Lear kämpfen und danach das Schwertduell mit den eingeblendeten Tasten bestehen.'],
l:['Straße: 2 Potions links','Wohnhaus: 9 Gil, Potion, Karte','Büsche am Weg: 33 Gil, Karte','Kneipe: 27 Gil, Potion, Karte','Itemladen: 38 Gil','Platz, beim Wagenrad: Phönixdaune','Schmiede am Platz: Äther','Haus in der Gasse: Augentropfen','Turm: Potion und Zelt','Schornsteine: 29, 63 und 92 Gil'],
b:[['König Lear','King Leo','186','keine','nichts','Nur Theater. Normal angreifen oder mit den Bühneneffekten spielen, die beiden Begleiter ignorieren.']],
t:['Schwertduell: Je mehr Adlige begeistert sind, desto besser der Lohn: bis 49 Äther, 50–79 Elixier, 80–99 Seidenhemd, 100 Mondsplitter. Du darfst beliebig oft wiederholen.','Seilspringen: nur springen, wenn das Ausrufezeichen erscheint. Es gibt vor allem Karten, nichts davon brauchst du.'],
w:['Der Mondsplitter für 100 Adlige ist einer von nur vier im Spiel. Wer alle sammeln will, muss ihn hier holen.']},

{id:'schloss',cd:1,n:'Schloss Alexandria: die Entführung',e:'Alexandria Castle, Knights of Pluto, Steiner',p:'Zidane und Blank, dann Steiner',
s:['Zidane sofort die Silenquedea anlegen. Die Treppe rechts hoch, dem Mädchen mit Kapuze begegnen.','Mit Steiner bei Königin Brane die Belohnung für das Schwertduell abholen.','Alle acht Ritter der Pluto-Truppe ansprechen: zwei im Startraum beim Mogry, einer rennt oben über die Galerie, einer im Gästezimmer (Ausgang unten rechts), einer in der Bibliothek unten links, einer am Steg beim Brunnen, einer links vor dem Turm, einer auf der Turmtreppe.','Den Westturm ganz hinauf. Danach übernimmst du wieder Zidane auf dem Schiff.','Garnet folgen. Unten beim Gespräch das Rad nach links und nach rechts drehen: Zwei Gegenstände fallen herunter.','Durch die linke Tür: drei Kämpfe gegen Steiner, dazwischen Szenen auf der Bühne.'],
l:['Startraum, Fußende des Betts: Phönixfeder','Alle Pluto-Ritter gefunden: Elixier','Steuerrad drehen: Phönixfeder und Phönixdaune'],
b:[['Steiner (erster Kampf)','Steiner','169','keine','Lederhut, Seidenhemd','Seidenhemd klauen. Der Kampf selbst ist leicht.'],['Steiner (zweiter Kampf)','Steiner, Weimar, Haagen','167','keine','nichts','Vivis Feuer genügt, Garnet heilt.'],['Steiner (dritter Kampf)','Steiner, Bomb','165 (andere Quelle 162)','keine','nichts','Die Bombe im Hintergrund lässt sich nicht treffen. Alles auf Steiner.']],
w:['Das Elixier für die Pluto-Truppe gibt es nur jetzt, bevor du den Turm hinaufgehst.']},

{id:'wald',cd:1,n:'Verwunschener Wald',e:'Evil Forest, Prison Cage, Plant Brain',p:'Zidane, Vivi, Steiner, zeitweise Blank',
s:['Beim Mogry speichern, dann durch den hohlen Stamm. Auf Vivi und Steiner treffen: zweimal hintereinander gegen Pandionea.','Im Wrack alle Räume durchsuchen, mit Vivi reden, im Frachtraum gegen Bark antreten.','Steiner befreien, Vivi abholen. Beim Verlassen von Blank das Heilmittel annehmen, bei Cinna Potions kaufen.','Im Wald bis zur Quelle (heilt HP und MP). Auf Stufe 3 bis 4 trainieren.','Plantocerebrum besiegen.','Bei der Flucht ohne Umwege laufen. Nach dem Pflichtkampf gegen die Spinnen Blank komplett ausziehen, bevor du in den nächsten Bildschirm gehst.'],
l:['Absturzstelle bei den Kisten: Phönixfeder','Brücke: Bronzefäustling','Unterdeck: Armreif','Kabine: Äther und 116 Gil (oberes Bett)','Raum links: Äther','Frachtraum: Latexhelm','Raum südlich davon: Lederhut','Raum rechts vom Frachtraum: Potion','Steiners Zelle: Äther'],
b:[['Pandionea (erster Kampf)','Prison Cage','513','Hitze','nichts','Zidane ist in Trance: Technik einsetzen, aber keine, die alle trifft, sonst leidet Garnet mit. Nach zwei Absorptionen Garnet mit einer Potion heilen. Stirbt sie, ist das Spiel vorbei.'],['Pandionea (zweiter Kampf)','Prison Cage','513 (andere Quelle 533)','Hitze','Malchus, Lederarmreif','Gleiches Spiel mit Vivi im Käfig. Er zaubert von selbst Feuer. Erst beide Sachen klauen.'],['Bark','Baku','202','Hitze','Hi-Potion, Falchion','Zidane allein. Bei etwa 40 HP heilen, die Falchion für Steiner klauen.'],['Plantocerebrum','Plant Brain','916','Hitze','Augentropfen, Eisenhelm','Vivi zaubert Feuer, Steiner nutzt damit das Feuerschwert. Blind stört diese Angriffe nicht. Blank stößt später dazu.']],
w:['Blank verlässt euch nach der Flucht. Was er dann noch trägt, ist vorerst weg.']},

{id:'eishoehle',cd:1,n:'Höhle des ewigen Eises',e:'Ice Cavern, Black Waltz 1, Sealion, Observatory',p:'Zidane, Vivi, Steiner, Garnet',
s:['Auf der Weltkarte nach Süden. Wer mag, holt vorher am Nordtor ganz im Westen zwei Kisten.','In der Höhle nicht in die Nebelschwaden laufen: Jede Berührung ist ein Kampf.','Vereiste Wände lässt Vivi schmelzen: Immer das Fragezeichen suchen, dahinter liegen Schätze.','An der Gabelung zuerst links: Vivi taut den Mogry auf, dort speichern.','Rechts weiter. Zidane kämpft allein gegen den Schwarzen Tenor 1 und Cillion.','Hinter dem Ausgang nennt sich Garnet <b>Lili</b>. So heißt sie ab jetzt auch hier.','Am Aussichtsturm links vom Ausgang das kleine Schiffsmodell im Haus ansehen: Das startet die Kaffeesuche.'],
l:['Nordtor: Augentropfen, Potion','Eishöhle Anfang: Zelt, Äther (Eiswand), Potion','Eiszapfenfeld: Elixier (Eiswand), Potion, Silenquedea (Eiszapfen schmelzen)','Eispfad: Phönixfeder, Lederarmreif (Eistür)','Aussichtsturm: Hi-Potion am Karren, 135 Gil hinter dem Fels'],
b:[['Schwarzer Tenor 1','Black Waltz 1','229','Hitze, Kälte','Allheilmittel, Seidenhemd','Zuerst besiegen, denn er heilt Cillion und ruft Verstärkung.'],['Cillion','Sealion','472','Hitze (Kälte heilt ihn)','Äther, Mithrildolch','Unbedingt den Mithrildolch klauen. Bis dahin Cillion nicht verletzen: Mit rotem Kern trifft er mit einer Flutwelle für rund 80 HP. In Trance mit der Feuertechnik zuschlagen.']],
t:['Der Mithrildolch lehrt <b>Arsène Lupin</b>: Danach trifft jeder Klauversuch. Lerne die Ability sofort.','Lederarmreif an Vivi geben, damit lernt er Eis.']},

{id:'dali',cd:1,n:'Dorf Dali',e:'Dali, Black Waltz 2, Mu',p:'Zidane, Vivi, Lili, Steiner',
s:['Im Gasthaus aufwachen, Kisten öffnen, die ATEs ansehen.','Vivi am Dorfrand ansprechen, dann Lili im Waffenladen treffen und im Gasthaus weiterreden.','Zur Windmühle: hinter dem Pfeiler liegt die Stellatia <b>Aries</b>. Dann die Luke öffnen und hinuntersteigen.','Durch die Lager laufen. Die Kurbel hinten im zweiten Raum treten, damit eine Kiste herunterfällt.','Vivi aus der Kiste befreien. Die große Tür hinten darfst du öffnen: drei Schätze, dafür gibt es ab jetzt Kämpfe.','Steiner am Aussichtsturm ausrüsten, mit dem alten Mann reden und den Berg verlassen.','Nach dem Kampf im Gasthaus ausruhen, einkaufen, dann an Bord des Frachtschiffs.'],
l:['Gasthaus: Antidot, Potion','Beim Rad vor dem Waffenladen: 120 Gil','Windmühle: Stellatia Aries','Untergrund: 156 Gil, Potion (Zelt), Augentropfen','Lager: Äther (über die Kisten), Potion (Kurbel), Eisenhelm, Lederarmreif','Produktion: 95 Gil; hinter der Tür Phönixfeder, Potion, Phönixdaune'],
b:[['Schwarzer Tenor 2','Black Waltz 2','1.030','Wind','Zipfelmütze, Lederpanzer','Greift Lili nicht an, also heilt sie. Bleibt nur sie übrig, schläfert er sie ein und du hast verloren. In der zweiten Hälfte kontert er Zauber auf die ganze Gruppe: dann nur noch Klingen.']],
t:['In den Wiesen rund um Dali wartet der freundliche <b>Mu</b>. Gib ihm einen Jadestein, siehe <a href="#sammeln">Sammelliste</a>.','Geldtrick: Kaufe viele Armreife. Aus Armreif und Zipfelmütze wird in Lindblum ein Baumwollkleid, das sich mit Gewinn verkauft.']},

{id:'frachtschiff',cd:1,n:'Frachtschiff nach Lindblum',e:'Cargo Ship, Black Waltz 3',p:'Zidane, Vivi, Steiner',
s:['Den Steg entlang und die Leiter hoch. Mit Vivi und Steiner reden, dann auf die Brücke.','Den Schwarzen Tenor 3 besiegen, die Fahrt durch das Tor läuft danach von selbst.'],
b:[['Schwarzer Tenor 3 (erster Kampf)','Black Waltz 3','1.128','Wind','Zipfelmütze, Zauberküraß, Escutcheon','Vivi beginnt in Trance: zwei Zauber pro Runde. Schwebt der Tenor, treffen nur Zauber. Willst du den Escutcheon klauen, erst einmal nur heilen.']]},

{id:'lindblum',cd:1,n:'Burgstadt Lindblum',e:'Lindblum, Freya, Lowell',p:'Zidane',
s:['Im Schloss ins Gästezimmer, dort zwei Kisten und ein Mogry. Dann zurück und dem Minister folgen.','Nach dem Gasthaus das Einkaufsviertel absuchen, dann mit dem Lufttaxi ins Industrieviertel und ins Theaterviertel.','Im Theaterviertel vor dem Eingang mit der Vorsitzenden des Fanclubs (lila Kleid) reden. Dem Mogry ins Atelier folgen und den Schauspieler Lowell ansprechen.','Im Versteck der Tantalus-Bande die Kisten öffnen, danach mit dem Taxi zum Schloss.','Lili ist fort, der Aufzug gesperrt: Mit der schlafenden Wache in der roten Halle reden und deren Rüstung nehmen.','Mit dem Aufzug hoch, durch den Maschinenraum nach ganz oben zu Lili. Alle markierten Punkte im Fernrohr ansehen.'],
l:['Gästezimmer: Kristallarmreif, Äther','Gasthaus unten links: 163 Gil','Wohnhaus im Einkaufsviertel: Hi-Potion, Echokraut','Kirchstraße, im Baum: Zelt; Kirche oben: Lederpanzer','Schmiede, Werkbank: Escutcheon','Industrieviertel: Lederarmreif, Bronzeharnisch (Außenwand der Kneipe), Zipfelmütze und Karte im letzten Haus','Theaterviertel: 127 Gil, Jadestein (Atelier)','Versteck: 282, 68 und 97 Gil, Mini-Burmecia'],
w:['Lowells Autogramm und das Mogry-Kostüm im Atelier gibt es nur bei diesem Besuch.'],
t:['Aus zwei Silenquedeen schmiedest du eine <b>Organik</b>. Arsène Lupin aber vorher auslernen.']},

{id:'jagdfest',cd:1,n:'Jagdfestival',e:'Festival of the Hunt, Zaghnol',p:'Zidane, am Ende mit Freia',
s:['Zwölf Minuten lang bringen Monster in den drei Vierteln Punkte. Der Preis hängt davon ab, wer gewinnt: Zidane 5.000 Gil, Vivi eine Karte, <b>Freia den Korallenring</b>.','Am besten gewinnt Freia. Im Einkaufsviertel warten, bis die Uhr 4:30 zeigt, den Platz verlassen und neu betreten: Zagnar erscheint.','Klauen, Zagnar schwächen, dann Zidane selbst K. o. gehen lassen und Freia den letzten Schlag überlassen.','Nach dem Essen übernimmst du Zidane, Vivi und Freia. Freia in die vordere Reihe stellen und ausrüsten.','Im Schloss mit dem Aufzug ganz nach unten und mit der Bahn zum Erddrachentor. Speichern, Potions kaufen, hinaus.'],
l:['Bahnsteig: Karte','Erddrachentor, rechts versteckt: Zelt'],
b:[['Zagnar','Zaghnol','1.574','keine','Mithrilfäustling, Mistgabel','Die Mistgabel ist eine starke erste Waffe für Quina. Trifft sein Donner, heilt später der Korallenring.']],
w:['Der Korallenring schluckt Donner und entschärft drei Kämpfe gegen Beatrix. Eine zweite Chance beim Fest gibt es nicht, später kannst du ihn nur schmieden.'],
t:['Kristallschild (Kristallarmreif und Lederarmreif) gleich zweimal schmieden: Er lehrt <b>Gift und Galle</b>.']},

{id:'morast',cd:1,n:'Morast der Qs und Chocobos Wald',e:'Qu’s Marsh, Quina, Chocobo’s Forest, Pinnacle Rocks, South Gate',p:'Zidane, Vivi, Freia, neu: Quina',
s:['Vom Erddrachentor nach Norden in den Morast. Durch das hohe Gras bis zum Teich, einen Frosch fangen und ihn Quina geben: Quina kommt mit.','In der Umgebung die ersten Blauen Zauber fressen lassen. Dafür den Gegner auf ein Viertel seiner HP bringen.','Am Südentor im Osten unten am Wasser nach dem Kaffee suchen.','Chocobos Wald südlich davon: Mit Mene reden, Choco reiten, für 60 Gil nach Schatzkarten graben.','Die Karten 1 und 2 sofort einlösen, sie liegen in der Nähe.','Weiter nach Norden zu Gizarmalukes Grotte.'],
l:['Südentor: Kaffee Moccha am Wasser, Äther auf der anderen Seite der Brücke','Zinnengebirge (durch das Jägertor im Einkaufsviertel): Elixier, Phönixfeder','Choco-Karte Flußufer: 2 Elixiere, 3 Hi-Potions, 4 Äther, 2 Geministiefel','Choco-Karte Bergtal: 5 Potions, 5 Hi-Potions, 2 Zelte, 2 Baumwollkleider'],
w:['Holst du Quina jetzt nicht, fehlt ein vierter Kämpfer bis weit in CD 2. Fünf Frösche geben einen Äther, siehe <a href="#froesche">Froschjagd</a>.'],
t:['Wichtigster Blauer Zauber ist <b>Totalabwehr</b>, vom Mushu Fushu direkt am Morast.']},

{id:'gizarmaluke',cd:1,n:'Gizarmalukes Grotte',e:'Gizamaluke’s Grotto',p:'Zidane, Vivi, Freia, Quina',
s:['Der sterbende Soldat rechts gibt dir die erste Glocke. Jede Glocke öffnet genau eine Tür und zerbricht.','Zwei Kämpfe gegen Schwarzmagier, der zweite bringt die nächste Glocke.','Glocke 2: kleine Tür ganz links. Dem Weg bis zum nächsten Soldaten folgen, er gibt Glocke 3.','Glocke 3: kleine Tür rechts. In der Glockenhalle dem Mogry die Kupo-Nuss geben und die Kiste unter der großen Glocke öffnen.','Mit dieser Glocke in den Raum rechts zum Mogry-Paar. Heilen und speichern. Beim Hinausgehen bekommst du die heilige Glocke.','Damit durch die zweite Tür der Halle zum Boss.','Danach spielst du kurz Steiner am Südentor: Alle Arbeiter ansprechen, den Torpass aufheben, um die Ecke gehen, Lili freilassen und in die Bergbahn steigen.'],
l:['Hinter der Wand links: Bronzeharnisch','Glockenhalle: Mithrilfäustling (oben an der Rückwand), Filzhut (unter der Brücke)','Südentor: Multistab, Potion','Nordtor östlich des Ausgangs: Hi-Potion, Zelt'],
b:[['Gizarmaluke','Gizamaluke','3.175','Donner, Wind','Elixier, Filzhut, Gletscherstock','Die erste harte Prüfung ohne Heilerin. Vivi wirkt Gemach und Donner, wird dafür aber stumm: Echokraut bereithalten. Freia springt. Ein Zelt auf den Boss geworfen kann ihn blind oder stumm machen.']],
t:['Filzhut an Vivi: Er lernt <b>Gemach</b>, das gegen viele Bosse wirkt.','Westlich des Ausgangs liegt die Choco-Karte Strand der Muße. Danach kann Choco durch seichtes Wasser laufen.'],
g:['glocken']},

{id:'burmecia',cd:1,n:'Burgstadt Burmecia',e:'Burmecia, Beatrix',p:'Zidane, Vivi, Freia, Quina',
s:['Auf der ersten Straße hinter der Holzkiste liegt die Stellatia <b>Cancer</b>.','Nach dem Kampf gegen zwei Schwarzmagier die Tür links unten, dann das Haus rechts hochsteigen.','Auf dem oberen Balkon <b>langsam gehen, nicht rennen</b>, Kiste öffnen, danach darüber rennen: Der Boden bricht und wird unten zur Brücke.','Vom Haus links über diese Brücke bis ins Schlafzimmer. Hinter dem Bett liegt die Schutzglocke für die verschlossene Tür.','Dahinter ins Erdgeschoss zu Wei und Kal, dann hoch und über die umgestürzte Statue.','Auf dem Platz links Freias neue Lanze holen, rechts wartet der Mogry.','Kiste in der Schatzkammer öffnen und Stilzkins erstes Paket kaufen. Heilen, alle in die hintere Reihe, weiter in den Palast.'],
l:['Stellatia Cancer','Erstes Haus: Goldnadel, Potion, Goldnadel hinter der Treppe','Balkon: Geministiefel','Schlafzimmer: Äther','Palast: Zelt, Phönixfeder, Mithril-Speer, Donnerstock','Stilzkin (333 Gil): Goldnadel, Hi-Potion, Äther'],
b:[['Beatrix (erster Kampf)','Beatrix','3.630','keine','Phönixfeder, Plattenpanzer, Mithrilschwert (sehr selten)','Du kannst nicht gewinnen. Es genügt, rund zehn ihrer Züge zu überleben, dann beendet sie den Kampf. Gemach wirkt, Korallenring schluckt ihre Donnerhiebe.']],
w:['Manche Kisten sind Mimics: die auf dem Balkon im Erdgeschosshaus, die im Raum hinter der Brücke und die am Ende der Palastgalerie.','Stilzkin verkauft jedes Paket nur an einem Ort. Wer alle acht kauft, bekommt eine Schleife.']},

{id:'bergbahn',cd:2,n:'Bergstation und Südentor',e:'Summit Station, South Gate, Black Waltz 3, Quan’s Dwelling',p:'Lili, Steiner, dann mit Marcus',
s:['In der Raststätte rechts die Kiste und den Mogry mitnehmen. Mithrilrute für Lili kaufen: Sie lehrt Vita und Shell.','Mit dem Mann am Schalter reden, Cinna und Marcus treffen, einsteigen.','Unterwegs den Schwarzen Tenor 3 besiegen.','An der Endstation Marcus ausrüsten. Links geht es zurück nach Dali: Der Garten ist jetzt frei. Rechts geht es nach Treno.','Vor Treno lohnt Quans Höhle an der Bergwand hinter der Stadt: keine Kämpfe, drei Äther und eine Stellatia.'],
l:['Raststätte: Phönixfeder','Dali, Garten hinter dem Dorf: Elixier','Südentor, Treppe unten: 1.610 Gil','Quans Höhle: 3 Äther, Stellatia Scorpius ganz im Süden'],
b:[['Schwarzer Tenor 3 (zweiter Kampf)','Black Waltz 3','1.292','keine','Zipfelmütze, Donnerstock, Feuerstock','Lässt Lili in Ruhe, sie heilt. Gefrorene Freunde nicht anstoßen: Ein Treffer zerbricht sie.']],
t:['Freundlicher Gegner: Das <b>Sinospenst</b> rund um Treno will einen Jadestein.']},

{id:'treno',cd:2,n:'Treno',e:'Treno, Four-Armed Man, Queen Stella, Doctor Tot, Griffin',p:'Steiner, dann Lili und Marcus',
s:['Vor der Stadt speichern. Die ATEs in dieser Reihenfolge starten, dann verpasst du keine: Bräuche von Treno, Verfolgung, Verwirrung, zurück zum Eingang, Treffpunkt, zuletzt der unerwartete Besuch.','Mit Steiner in den Westteil am Kartenstadion vorbei, sofort hoch und durch die Tür links: Den Vierarmigen im Flur ansprechen.','Am Brunnen beim Eingang 13-mal 10 Gil werfen: Stellatia <b>Gemini</b>. Hinter dem Itemstand am Wasser liegt <b>Taurus</b>.','Bei Baroness Stella die Stellatia abgeben. Fünf Stück bringen unter anderem den <b>Dussack</b>.','Mithrilschwert kaufen, dann in der Waffenhandlung nach dem Monster fragen und den Gryphon besiegen.','Lili im Auktionshaus abholen, in der Kneipe zu Marcus, danach zum Steg.','Zum Turm von Professor Toto im Westen, oben die Leiter hinunter in den Tunnel.'],
l:['Vierarmiger: Kraftgürtel','Anleger: 1 Gil, Karte','Auktionshaus am Fenster: 2.225 Gil','Weg zum Turm: Mithrildolch','Gryphon: Karte'],
b:[['Gryphon','Griffin','nicht belegt','keine Angabe','nicht belegt','Steiner mit Dussack, Goldschal und der Ability Tontauben. Zwei bis drei Hiebe reichen.']],
w:['Läuft der Vierarmige an Steiner vorbei zur Tür hinaus, ist der Kraftgürtel weg. Er lässt sich später aber schmieden.'],
t:['Der Dussack heilt Steiner um den Schaden, den er macht. Untote und der Boss Seelenfänger drehen das um.']},

{id:'gargantula',cd:2,n:'Gargantula-Tunnel',e:'Gargan Roo, Ralvurahva',p:'Lili, Steiner, Marcus',
s:['Beim Mogry speichern. Unten links die beiden Kisten holen und den Hebel daneben ziehen.','Zurück und unten rechts hinaus, dort um die Ecke nach oben zu Professor Toto.','Auf den Futterschalter links neben ihm drücken, damit der Gargantula anhält, und aufsteigen.','Den Basilisk besiegen. In Alexandria schnappt die Falle zu.','Weiter geht es mit Zidanes Gruppe in Burmecia: Der Sandsturm im Westen ist Cleyra.'],
l:['Plattenpanzer','Phönixfeder'],
b:[['Basilisk','Ralvurahva','2.296','Kälte','Ossalarmreif, Mithrilgabel','Lili blendet ihn mit Blende, Marcus klaut, Steiner schlägt zu. Bei 0 HP flieht er.']],
t:['Guter Platz zum Trainieren: viele AP und Gil. Die Erfahrung von Marcus geht später auf Eiko über.']},

{id:'cleyrastamm',cd:2,n:'Cleyras Stamm',e:'Cleyra’s Trunk, Zuu, Sand Golem',p:'Zidane, Vivi, Freia, Quina',
s:['Vor dem Sturm speichern, dann hinein. Die Tür im zweiten Raum öffnet der Hebel an der Treppe rechts.','Im Raum mit den Sandströmen rechts hinaus und außen hoch in die kleine Kammer. In das Loch in der Wand greifen: Der Sand steigt.','Wieder hinaus, die Ranken hoch und durch das Loch zurück in den jetzt gefüllten Raum, links weiter.','An der Gabelung erst links zur Kiste, dann rechts die Treppe hoch und über die Brücke.','In der großen Höhle alle Kisten holen, hinten hinaus und den Hebel ziehen. Dann links aus der Höhle weiter, der neue Weg führt zum Elixier.','Bei den Sandstrudeln Abstand halten. Zieht dich einer hinein, schnell die Aktionstaste (Kreuz) drücken.','Die Leiter und die Treppe hinauf in die Siedlung.'],
l:['Unterwegs: Phönixfeder, Zauberstiefel, Gletscherstock (hinter dem Baum), Äther','Sandfluss: Mistgabel, Zelt','Gabelung links: Feuerstock','Große Höhle: Allheilmittel, Wüstenstiefel (hinter der Wurzel), Mithrilweste (links dahinter)','Hebelweg: Mithrilfäustling, Potion, Elixier','Strudelraum: Hi-Potion, 900 Gil','Vor der Leiter: Gizarkraut'],
t:['Quina frisst hier <b>Himmelswind</b> (Montisaurus), <b>Quinapfeil</b> (Mephistolibelle) und <b>Schutzengel</b> (Sihslockawurm).','Beim Sandgolem den leuchtenden Kern anvisieren und mit Magie treffen.'],
w:['Der ganze Baum verschwindet bald aus dem Spiel. Alle Kisten jetzt holen.']},

{id:'cleyra',cd:2,n:'Siedlung Cleyra',e:'Cleyra Settlement, Antlion, Beatrix, Stiltzkin',p:'Zidane, Vivi, Freia, Quina',
s:['Führung ablehnen. Durch die Siedlung laufen und die vier ATEs ansehen.','Am Sandbecken beim Eingang Quina ansprechen: Ihr landet unten im Stamm bei zwei Kisten und lauft noch einmal hoch.','Baldrian im Laden bei der Windmühle kaufen. Zur Kathedrale, dann zum Gasthaus und dem Soldaten zum Eingang folgen.','Ameisenlöwe besiegen, die Zeremonie ansehen. Danach spielst du Freia.','Mit Freia in die Kathedrale: Der Hohepriester gibt dir einen <b>Emerald</b>. Im Gasthaus Stilzkins Paket kaufen. Erst danach zum Eingang.','Beim Angriff auf die Siedlung: <b>rechts, links, rechts</b> und auf die Frage, ob alle in Sicherheit sind: „Noch nicht“. So überleben alle.','In der Kathedrale mit jedem Geretteten reden, speichern, alle in die hintere Reihe. Dann wartet Beatrix.'],
l:['Unter dem Sandbecken: Seidenkleid, Zauberstiefel; am Becken: 970 Gil','Erste Treppe rechts: Phönixdaune','Wasserrad, Mitte der Plattform: Raijinfäustling','Blumen rechts im Ort: Jadestein','Gasthaus: Äther, 1.250 Gil, Echokraut; daneben hinter dem Baum: Allheilmittel','Windmühle: Phönixdaune','Kathedrale: Gizarkraut, Echokraut, Halstuch','Kammer der Harfe: Emerald, Jadestein, Phönixdaune, Äther','Stilzkin (444 Gil): Hi-Potion, Äther, Phönixdaune','Alle gerettet: Phönixfeder, Allheilmittel, Elixier, Äther, 2 Karten'],
b:[['Ameisenlöwe','Antlion','3.938','Kälte (Wasser heilt ihn)','Baldrian, Mithrilweste, Goldhelm','Sein Sandsturm drückt alle auf 1 bis 10 HP: sofort mit Himmelswind heilen. Neurose kurierst du mit Baldrian. Vivi: Eisra und Gemach.'],['Beatrix (zweiter Kampf)','Beatrix','4.736','keine','Phönixfeder, Raijinfäustling, Polaris','Wieder nur überleben. Hintere Reihe, Korallenring, Gemach, Totalabwehr. Nebenbei klauen.']],
w:['Letzte Chance: Mit dem Ende dieser Station ist Cleyra für immer fort. Emerald, Stilzkins Paket und alle Kisten vorher holen.'],
g:['rettung']},

{id:'befreiung',cd:2,n:'Schloss Alexandria: Lili befreien',e:'Alexandria Castle, Zorn and Thorn, Beatrix, Ralvuimago, Bandersnatch',p:'Steiner und Marcus, dann Zidane, Vivi, Freia',
s:['Auf der Rose von Alexandria beim Mogry speichern und Vivi ansprechen.','Den Käfig zum Schaukeln bringen: links und rechts im Takt, bis er zerbricht.','Marcus die gute Ausrüstung abnehmen. Links die Leiter hoch, die Gruppe trifft sich. Jetzt läuft eine Uhr: <b>30 Minuten</b>.','Über den Hof ins Schloss, oben links die Wendeltreppe hoch und durch die Flügeltür ins Gemach der Königin.','Am Kerzenhalter beim Bett ziehen: Ein Geheimgang öffnet sich. Zwei Kisten erreichst du über die Drehplattform.','Unten durch die obere Tür: Zon und Son. Lili holen, beim Mogry speichern.','Zurück ins Gemach zu Beatrix. Danach wechseln die Gruppen mehrmals, die Kämpfe gegen Bandersnatches sind leicht.','Vor dem Abstieg noch einmal zum Mogry am Altar und den Brief mitnehmen. Unten retten euch Marcus und Blank.'],
l:['Geheimgang: Zelt, Polaris'],
b:[['Zon und Son','Zorn and Thorn','4.896 und 2.984','keine','Zon: Partisane, Sternenrute; Son: Mithrilarmreif, Mithrilrüstung','Sie laden sich gegenseitig auf. Immer den schlagen, der gerade die Kraft bekam. Fällt einer, ist es vorbei. Son hat weniger HP.'],['Beatrix (dritter Kampf)','Beatrix','5.709','keine','Phönixfeder, Polaris, Allzweckweste','Wie zuvor: durchhalten, klauen, heilen. Danach hilft sie euch.'],['Königsbasilisk','Ralvuimago','3.352','Kälte','Phönixfeder, Adaman-Weste, Ogerstock','Den <b>Ogerstock</b> klauen, er lehrt Vivi Bio. Rollt er sich zusammen, kontert er nur Waffen: dann zaubern.']],
w:['Der Boss Alexandrikon in der Bibliothek lohnt jetzt nicht. In CD 3 kommt die zweite, letzte Gelegenheit ohne Zeitdruck.']},

{id:'zinnengebirge',cd:2,n:'Zinnengebirge und Ramuh',e:'Pinnacle Rocks, Ramuh, Hero’s Story',p:'Zidane, Lili, Vivi',
s:['Fünf Gestalten Ramuhs suchen, jede erzählt ein Stück der Heldensage. Nah herangehen, dann erscheinen sie.','Oben am Weg beim Mogry, im nächsten Bild vor der Kiste, rechts dahinter, im Wasser unter dem Mogry und dort, wo du Ramuh getroffen hast.','Am Ausgang erzählst du die Geschichte: <b>Anfang, Kooperieren, Schweigen</b> und als Schluss wahlweise <b>Menschsein</b> oder <b>Heldentum</b>. Beide Enden gelten.','Erst alle Kisten holen, dann vom Felsen springen.'],
l:['Beim Mogry: Mithrilweste','Hinter der zweiten Gestalt: Organik','Am Wegrand hinunterspringen: Mithrilarmreif','Prüfung bestanden: Peridot (lehrt Lili Ramuh)'],
g:['ramuh']},

{id:'lindblumruinen',cd:2,n:'Lindblum nach dem Angriff',e:'Lindblum, Artania, Cid',p:'Zidane, Lili',
s:['Lili den Peridot geben. Im Einkaufsviertel den Minister treffen, Cid gibt euch 3.000 Gil.','In der Schmiede ein <b>Barett</b> für Lili (Vitra) und den <b>Detonator</b> für Zidane machen lassen.','Mit dem Taxi ins Theaterviertel: Atelier und Tantalus-Versteck plündern. Lowell vor dem Versteck nach Alexandria schicken.','Den Mann am Marktplatz ansprechen, sobald du fertig bist. Vom Schloss aus geht es zum Erddrachentor.','Im Morast der Qs Quina abholen und beim Haus des Meisters nach rechts gehen: Quina zeigt den Eingang zur Mine.'],
l:['Haus des Kartenfreunds: Äther, Phönixdaune','Atelier: Jadestein','Versteck: 993, 262 und 340 Gil','Erddrachentor: Stirnband'],
t:['Letzter bequemer Halt auf diesem Kontinent: Goldnadeln und Baldrian auffüllen, Schatzkarte Trockener Strand ausgraben.']},

{id:'fossilienmine',cd:2,n:'Fossilienmine',e:'Fossil Roo, Armodullahan, Lani, Griffin',p:'Zidane, Vivi, Lili, Quina',
s:['Die Hadesdroschke jagt euch durch den Gang mit den Pendeläxten. Am oberen oder unteren Rand vorbeilaufen, holt sie euch ein, kostet das einen Kampf.','Lani besiegen, dann zurück zum Anfang: In der Kammer der Hadesdroschke liegt ein Elixier.','Im nächsten Raum die gelben Blumen pflücken und den Gargantula damit anhalten. So reist du durch die ganze Mine.','In der Mogry-Höhle Stilzkins drittes Paket kaufen und speichern.','Den Schaltern nach dem Plan unten folgen.','An der Grabungsstelle dem Schatzsucher eine Potion geben und rechts die lockere Wand abtragen: Dahinter steckt ein Mogry.','Schalter 3 oben links an der Rankenwand umlegen, unten rechts hinaus und ins Freie reiten.'],
l:['Kammer am Anfang: Elixier','Südlich der Mogrys: Elfenohrring','Hinter Schalter 1: Äther','Nest, Schalter 4: Lamias Tiara','Grabungsstelle: Allzweckweste','Stilzkin (555 Gil): Phönixdaune, Allheilmittel, Äther'],
b:[['Hadesdroschke','Armodullahan','etwa 800 Schaden genügen','keine Angabe','nichts','Beginnt mit einem Angriff von hinten, eure Reihen sind vertauscht. Sie lässt sich nur vertreiben.'],['Lani','Lani','5.708','keine','Äther, Gladius, Korallenschwert','Geht fast nur auf Lili los. Reflek auf Lili hilft. Vivi: Gemach und Bio, sofern gelernt.']],
g:['mine'],
w:['Stilzkins Paket gibt es nur bei diesem Durchgang sicher. Danach erscheint er woanders.']},

{id:'kondeyapata',cd:2,n:'Kondeya Pata',e:'Conde Petie, Outer Continent, Abandoned Beach',p:'Zidane, Vivi, Lili, Quina',
s:['Unter der Brücke hindurch nach Norden und um den Berg herum zum Zwergendorf auf der Brücke.','Die ATEs ansehen, einkaufen: Zauberarmreif, Mikoshihut und Magierkutte sind gut für Vivi.','Oben auf das Festschiff steigen, dann Vivi ansprechen und zurück zum Eingang.','Zu den Schwarzmagiern: um die Bergkette herum in den Wald im Südosten.'],
l:['Dunkle Ecke am Eingang: 2.700 Gil','Gasthaus, Bett: 1.800 Gil','Itemladen, Fuß der Treppe: Phönixdaune','Hinten auf dem Festschiff: Diamant','Choco-Karte Trockener Strand (Ostküste): 9 Phönixdaunen, 5 Phönixfedern, 12 Peridots, Edelfäustling'],
t:['Nordöstlich liegt ein weiterer Morast mit Fröschen.','Neue Blaue Zauber in der Gegend: 1000 Stacheln (Kaktor) und Goblinschlag (Goblinmagus).']},

{id:'schwarzmagier',cd:2,n:'Dorf der Schwarzmagier',e:'Black Mage Village, Dead Forest',p:'Zidane, Vivi, Lili, Quina',
s:['Im Wald immer dorthin gehen, wo laut Schild <b>keine</b> Eulen wohnen: rechts, rechts, links, rechts.','Im Dorf die Läden besuchen. Den Mogry im Nordosten jetzt ansprechen, er ist nicht lange da.','In der Schmiede die <b>Runenklinge</b> aus zwei Mithrildolchen fertigen lassen.','In der Schmiede oben am Steg die beiden Magier belauschen. Danach im Itemladen nach dem Üblichen fragen und die Leiter hoch.','Im Gasthaus schlafen, am Morgen die Stellatia <b>Virgo</b> mitnehmen und zurück nach Kondeya Pata.'],
l:['Rechts neben dem Waffenladen: Elixier','Stall: Gizarkraut; Itemladen: Äther','Schmiede: 2.000 Gil unten, 843 Gil oben','Über dem Itemladen nach dem Belauschen: Schwarzgurt','Gasthaus: Stellatia Virgo'],
t:['Freundlicher <b>Barbuttkäfer</b> im Wald ringsum: zwei Jadesteine, 20 AP.','Eine Quelle nennt für Virgo das Zimmer im Gasthaus, eine andere die Stelle beim Wasserrad davor. Beides absuchen.'],
g:['eulen']},

{id:'bergweg',cd:2,n:'Hochzeit und Bergweg',e:'Conde Petie Mountain Path, Hilgigars, Eiko',p:'Zidane, Lili, Vivi, neu: Eiko',
s:['In Kondeya Pata den Wächter am oberen Tor ansprechen, danach den Hohepriester vor dem Gasthaus: Zidane und Lili müssen heiraten.','Auf dem Bergweg hängt Eiko fest. Quina läuft davon, Eiko springt ein: sofort ausrüsten.','Den Schatzkammern folgen und die farbigen Steine aus den Statuen nehmen: <b>Blau</b> (oben rechts), dann unten entlang und die Ranke hoch zu <b>Rot</b>.','Beim Mogry Stilzkins viertes Paket kaufen und heilen.','Den Berghünen besiegen. Aus der Statue dahinter den <b>gelben</b> Stein nehmen, dem unteren Weg rechts zum <b>grünen</b> folgen.','Zurück zum Mogry und rechts zur großen Statue: Alle vier Steine einsetzen.','Wieder zur Statue des gelben Steins und die große Ranke nach Nordosten hinauf zur Weltkarte.'],
l:['Bergweg: Allheilmittel, Zelt, Äther','Vier Steine eingesetzt: Mondsplitter','Stilzkin (666 Gil): Weihwasser, Zelt, Äther'],
b:[['Berghüne','Hilgigars','8.106','keine','Phönixfeder, Mithrilgabel, Elfenflöte (sehr selten)','Eiko macht ihn stumm, Vivi langsam: So heilt er sich nicht mehr. Lilis Levitas auf alle schützt vor seinem Erdbeben. Bio trifft gut.']],
t:['Landest du beim Baum Iifars statt bei Madain Sari, bist du am gelben Stein falsch abgebogen.','Im Wald bei Madain Sari wartet die freundliche <b>Yetifresse</b> (zwei Jadesteine).'],
g:['steine']},

{id:'madainsari',cd:2,n:'Madain Sari',e:'Madain Sari, Eidolon Wall, Morrison',p:'Zidane, Lili, Vivi, Eiko',
s:['Hinter dem Brunnen die Stellatia <b>Libra</b> suchen.','Eikos Kochen: Chimomo angelt, Mocha holt Kartoffeln, Mogel hilft in der Küche. Für <b>elf</b> Personen kochen, die Juckzirpe weglassen, beim Angeln mithelfen und Quina probieren lassen. Das ändert nur die Tischszene.','Mit dem Mogry zur Wand der Bestia, Lili dorthin bringen, dann zurück zum Essen.','Den Topf in die Küche tragen. Links in der Küche liegt der Kaffee <b>Kirman</b>.','Schlafen, dann vor dem Dorf bei Mogry Morison einkaufen: Weihwasser gegen Zombie, Goldnadeln.','Über den Bergweg und dort nach Norden zum Baum Iifars.'],
l:['Beim Brunnen: Stellatia Libra, Zelt','Speisezimmer: Jadestein, Phönixdaune','Küche: Kaffee Kirman'],
w:['Den Kaffee aus der Küche merken: Für die Kaffeesuche ist am Ende von CD 3 Schluss.'],
t:['Die freundliche <b>Waldnymphe</b> in den Wäldern am Baum Iifars will drei Jadesteine und schenkt einen Emerald.']},

{id:'iifar',cd:2,n:'Baum Iifars',e:'Iifa Tree, Soulcage',p:'Zidane, Lili, Vivi, Eiko',
s:['Eiko löst das Siegel, du bekommst einen Rubin.','Geradeaus bis zum Mogry: speichern und heilen. Mit der Plattform hinunter.','Auf dem Weg abwärts zweimal einen versteckten Vorsprung drücken, erst dann erscheinen Kisten.','Auf der großen Blattplattform folgen Pflichtkämpfe gegen Zombies und einen Drachenzombie: Vita oder Phönixfeder tötet Untote sofort.','Unten beide Kisten holen, ausrüsten, am unteren linken Rand den Seelenfänger wecken.'],
l:['Rubin','Schalter 1: Phönixfeder; daneben Hi-Potion','Schalter 2: Wünschelrute (ein Bild höher)','Lamiaflöte, Allheilmittel (halb verdeckt)','Ganz unten: Elixier, Brigandine (hinter der Wand links)'],
b:[['Seelenfänger','Soulcage','9.765','Himmel, Vita (untot)','Ogerstock, Magierkutte, Brigandine','Vita von Lili oder Eiko tötet ihn sofort, also erst klauen. Kein Feuer: Damit steht er in Flammen und trifft alle hart. Wer Glut hat, darf nicht handeln, sonst fällt er um. Thermometer schützt davor.']],
w:['Dussack und andere saugende Angriffe schaden hier Steiner und Co. selbst: Der Gegner ist untot.']},

{id:'rotschopf',cd:2,n:'Rückkehr nach Madain Sari',e:'Madain Sari, Scarlet Hair, Amarant',p:'Zidane, Lili, Vivi, Eiko, neu: Mahagon',
s:['Zurück ins Dorf und Eiko durch ihr Haus in den Geheimraum folgen. Dort zwei Kisten.','Zur Wand der Bestia. Beim Mogry „hineinspähen“ wählen: Es gibt Geschenke.','Zidane ausrüsten: Konter hilft sehr. Dann den Rotschopf besiegen.','Eiko trägt das Schmuckstück nun als Ohrring. Abends auf der Terrasse Lilis Lied folgen.','Mahagon stößt dazu. Neue Gruppe: Zidane, Vivi, Mahagon und <b>eine</b> Heilerin.'],
l:['Geheimraum: Allzweckweste, Phönixfeder','Mogry an der Wand: Detonator, Elixier'],
b:[['Rotschopf','Scarlet Hair','8.985','keine','Äther, Giftkralle','Zidane allein. Er springt umher und weicht aus, mehr nicht. Bei 300 HP heilen.']]},

{id:'iifarkuja',cd:2,n:'Baum Iifars: Kuja und Bahamut',e:'Iifa Tree, Mistodon, Leviathan',p:'Zidane und drei nach Wahl',
s:['Wieder zum Baum. Nach vier Bildschirmen bringt euch das Spiel direkt nach oben.','Zwei Nebelmonster, danach noch einige einzelne.','Beim Mogry hinter dem Baum speichern, dann den Ast hinunter.','Lili findet den Aquamarin (Leviathan). Ende von CD 2.'],
l:['Aquamarin'],
b:[['Nebelmonster','Mistodon','je 1.473','Vita (untot)','Hi-Potion, Jadestein','Vita oder eine Phönixfeder tötet sofort.']]},

{id:'kroenung',cd:3,n:'Alexandria vor der Krönung',e:'Alexandria, Hippaul Racing, Steeple, Leo',p:'Vivi, dann Zidane und Vivi',
s:['Als Vivi die Straße hinunter: Hippo und seine Mutter stehen links. Das Rennen ist nur jetzt möglich.','Am Steg im Norden über den beiden Wachen suchen.','Im Turm der Gasse Stilzkins fünftes Paket kaufen und am Seil ziehen.','Ins Theater gehen. Lili bekommt Opal, Topas und Amethyst: drei neue Bestia.','Als Zidane den Boden im Theater absuchen. Dann einkaufen: aus Mithrildolch und Gladius die <b>Engelsschwinge</b> schmieden.','Mit der Gondel zum Schloss. Links am Brunnen in den Westturm, im Zimmer mit der Neptunfigur liegt die Stellatia <b>Leo</b>.','Zum Schloss hinaufgehen und die Szenen ansehen.'],
l:['Steg: Phönixdaune, 3.927 Gil','Theater: 2.680 Gil','Schlossanleger: Äther (linker Pfeiler), Phönixdaune (rechter Pfeiler)','Hinter dem Brunnen: Lapislazuli','Westturm: Phönixdaune, Stellatia Leo','Stilzkin (777 Gil): Phönixdaune, Hi-Potion, Elixier'],
w:['Hippos Rennen endet, sobald du mit Blank ins Theater gehst. Bis Stufe 80 gibt es Karten und am Ende einen Schlüsselgegenstand ohne Spielwert.','Stilzkins Paket hier nicht vergessen.']},

{id:'trenoturnier',cd:3,n:'Kartenturnier in Treno',e:'Treno, Card Tournament, Catoblepas, Dali, Mayor’s Key, Dark Matter',p:'Zidane',
s:['Vivi in Treno bleiben lassen. Richtung Kartenstadion laufen und das ATE mit dem Vierarmigen ansehen: Es bringt einen <b>Chimärenreif</b>.','Waffenhandlung: gegen Catblepus antreten. Baroness Stella die neuen Stellatia bringen.','Im Auktionshaus auf den <b>Dunkelkristall</b> bieten (oft um 19.000 Gil): Er lehrt Lili Odin.','Ausflug nach Dali: Im Haus des Schulzen den Schreibtisch absuchen, bis der Junge fest schläft, dann den Ofen. Mit dem Schlüssel die Tür hinten in der Mühle öffnen.','Die Truhe dort zweimal untersuchen: 30.000 Gil und darunter der Kaffee <b>Burman</b>.','Mit allen drei Kaffees zu Großvadder Josef am Aussichtsturm.','Zurück in Treno zum Turnier anmelden: zwei Siege, dann der Champion.'],
l:['Dali: Mini-Brane (Schreibtisch), Katyusha und Elixier oben in der Mühle, 30.000 Gil, Kaffee Burman','Vierarmiger: Chimärenreif','Turniersieg: Reinkarnatring'],
b:[['Catblepus','Catoblepas','3.727','keine Angabe','nicht belegt','Zidane mit Bestientöter, Götterspeise und Korallenring (seine Donnerangriffe heilen dich). Preis: 15.000 Gil.']],
w:['Die Kaffeesuche muss vor dem Ende von CD 3 fertig sein.'],
t:['Vor jeder Turnierrunde speichern. Verlierst du, darfst du es erneut versuchen.','Sobald du mit der Blauen Narzisse fahren kannst, steht hier auch der <b>Schurkenreif</b> zum Verkauf. Er lehrt Scharfsinn, die beste Hilfe beim Klauen, siehe <a href="#klauen">Klau-Rechner</a>.']},

{id:'angriff',cd:3,n:'Angriff auf Alexandria',e:'Alexandria, Beatrix, Mistodon, Tantarian, Alexander',p:'Steiner und Beatrix, dann Zidane, Vivi, Freia, Mahagon',
s:['Lili verteilt die Pluto-Ritter, Zuteilung wie unten im Plan. Alles richtig: Beatrix schenkt einen <b>Engelsohrring</b>.','Beatrix die gute Ausrüstung ausziehen und billigen Ersatz geben. Nur ihr Schwert bleibt.','Mit Steiner und Beatrix gegen rund sieben Nebelmonster. Vita tötet sie sofort.','Mit Lili im Schloss oben links die Wendeltreppe hoch, über die neue Treppe zum Altar.','Mit Zidane zuerst oben rechts in der Wachstube speichern. Dann entscheiden: Alexandrikon in der Bibliothek unten links?','Danach Lilis Weg zum Altar nehmen.'],
l:['Beatrix: Spangenhelm, Raijinfäustling, Plattenpanzer, Halstuch','Alle richtig verteilt: Engelsohrring'],
b:[['Alexandrikon (freiwillig)','Tantarian','21.997','Himmel','Äther, Elixier, Silbergabel, Dämonharnisch (sehr selten)','Ein Buch: Schläge blättern die Seiten um, zwischen Seite 150 und 200 zeigt sich der wahre Gegner. Dann <b>nur noch zaubern</b>, am besten Bio. Todesurteil lässt sich nicht heilen, also Phönixfedern bereithalten. Lohn: Hermesstiefel (Immer Hast).']],
w:['Letzte Chance auf den Alexandrikon und damit auf die frühen Hermesstiefel.','Was Beatrix trägt, geht mit ihr.'],
g:['ritter']},

{id:'lindblumkrone',cd:3,n:'Lindblum: Tränke für Cid',e:'Lindblum, Regent Cid, potions, Sagittarius',p:'Zidane',
s:['Im Gästezimmer die Kisten öffnen. Mit dem Aufzug ganz nach unten und beide Bahnstationen besuchen.','Lili steht oben beim Fernrohr. Danach zur Besprechung mit dem Großherzog.','Drei Tränke suchen: bei Alice im Itemladen fragen, im Atelier des Theaterviertels links im Gerümpel suchen und Cinna am Tantalus-Versteck ansprechen.','Im Einkaufsviertel links auf der Ladenstraße die Stellatia <b>Sagittarius</b> suchen.','Tränke bei Cid abgeben. Es geht schief: Er ist nun ein Frosch.','Unten mit der Bahn zum Hafen und an Bord der <b>Blauen Narzisse</b>.'],
l:['Gästezimmer: Elixier, Egoistenreif','Erddrachentor, hinter dem Bahnsteig: Allheilmittel','Hafenstation, Ende des Bahnsteigs: Chimärenreif','Haus des Kartenfreunds: Elixier, Allheilmittel','Atelier: Lapislazuli','Versteck: 1.273, 970 und 4.826 Gil']},

{id:'narzisse',cd:3,n:'Mit der Blauen Narzisse übers Meer',e:'Blue Narciss, Chocobo’s Lagoon, Alexandria ruins',p:'freie Wahl',
s:['Diese Station ist überwiegend freiwillig, lohnt sich aber. Als Nächstes in der Geschichte: das Dorf der Schwarzmagier.','Im zerstörten Alexandria anlegen und absuchen.','Chocobos Wald besuchen, danach Chocobos Lagune im Südwesten. Dort Karten ausgraben, bis Choco Berge und dann das Meer schafft.','Im Auktionshaus von Treno den <b>Schurkenreif</b> ersteigern, dazu die ersten Kuriositäten für Excalibur.','Quina neue Zauber fressen lassen: Zombiewal an den Stränden des Verschlossenen Kontinents (<b>Lv. 5 Tod</b>), Anemonis im Morast auf der Insel im Südwesten (<b>Mundgeruch</b>).','Im Dorf der Schwarzmagier Vivi beim Friedhof treffen, dann zum Chocobo-Stall.','Nach Osten fahren, am großen Strand anlegen und nach Norden. Von vier Treibsandlöchern das betreten, <b>aus dem kein Sand spritzt</b>.'],
l:['Alexandria, Anleger: Opal, Saphir, Peridot','Südufer: 4.832 Gil, Topas','Ladeneingang: 365 Gil','Platz: Allheilmittel, Amethyst','Trümmer der Hauptstraße: Äther, Saphir','Vor dem Turm: Zelt'],
t:['Lv. 5 Tod räumt gleich fast den ganzen Wüsten-Palais leer.','Die Reihenfolge beim Graben steht in der <a href="#choco">Schatzkarten-Liste</a>.'],
g:['treibsand','choco']},

{id:'wuestenpalais',cd:3,n:'Wüsten-Palais: zwei Gruppen',e:'Desert Palace, Kuja',p:'Zidane und drei nach Wahl',
s:['Kuja verlangt, dass Zidane mit <b>drei Begleitern</b> nach Oeil Vert reist. Dort wirkt keine Magie.','Bewährte Aufteilung: Zidane, Freia, Steiner und Lili fliegen; Vivi, Eiko, Quina und Mahagon bleiben. Steiner und Mahagon sind tauschbar.','Vor dem Abflug die Ausrüstung der Zurückbleibenden bedenken: Auch sie bekommen einen eigenen Dungeon.','Auf dem Vergessenen Kontinent nach Süden zu Oeil Vert. Am Schiff verkaufen Zon und Son das Nötigste.'],
t:['Im Wald bei Oeil Vert wartet der freundliche <b>Brabbelback</b> (Emerald gegen Mondsplitter und 40 AP).','Mit Berg-Chocobo erreichst du hier zwei Bergrisse. Einer enthält Freias beste Waffe, den Drachentöter.'],
g:['teams']},

{id:'oeilvert',cd:3,n:'Oeil Vert',e:'Oeilvert, Ark, Stiltzkin',p:'Zidane, Freia, Steiner, Lili (empfohlen)',
s:['Beim Mogry am Eingang Baskenmützen kaufen: Sie lehren <b>Felsenfest</b>. Freia bekommt den Dreizack.','In der Halle die Treppe hoch, links die blaue Kugel berühren und die Kiste dahinter öffnen.','Rechts Stilzkins sechstes Paket kaufen, dann links in den Planetenraum.','Unten im Raum mit vier gelben Lichtern: <b>oben links, oben rechts, unten rechts, unten links</b>. Dann oben links hinaus.','Den Bildern und den sprechenden Gesichtern lauschen. Danach ist im Mogry-Raum die Plattform frei.','Heilen, speichern, hinunterfahren und den Gurugstein nehmen.'],
l:['Unter der Treppe: Allheilmittel, oben: Morgenschein','Kugelraum: Elixier','Mogry-Raum: Gaiakittel','Planetenraum: Karbonados, Stahlrüstung','Lichterraum: Kraftkittel, Federstiefel','Stilzkin (888 Gil): Hi-Potion, Emerald, Elixier'],
b:[['Arche','Ark','20.002','Wind','Elixier, Kraftkittel, Heiligenpike','Kein Zaubern möglich. <b>Felsenfest</b> für alle, sonst macht der Propeller konfus. Photon drückt einen Freund auf 1 HP: sofort Hi-Potion. Freia springt, Tontauben hilft. Hinterlässt einen Eifersplitter.']],
w:['Epitaphe nicht verprügeln: Eine Goldnadel zerstört sie sofort.'],
g:['lichter']},

{id:'palaisbefreiung',cd:3,n:'Wüsten-Palais: Kerzen und Blutsteine',e:'Desert Palace, Valia Pira, Regent Cid, bloodstone',p:'Vivi, Eiko, Quina, Mahagon (empfohlen)',
s:['Cid schleicht an der Quappe vorbei: Taste nur drücken, wenn sie wegsieht. Danach die Gewichte <b>B, C und D</b> (Ton, Stein, Eisen) auf die Waage.','Rechts beim Mogry einkaufen, dann links die Treppe hoch in den Palast.','Treppenhaus: Kerze links entzünden, Stein rechts. Hinten zwischen den Statuen nach links und rechts laufen, bis die Lichttreppe erscheint. Oben die Kerze rechts entzünden.','Feuerkammer: alle drei Kelche, durch die neue Tür. Drüben zuerst nur den Kelch unten links, in die Mitte und dort beide Kerzen, dann die übrigen Kelche. Zuletzt den an der roten Treppe.','Gang danach: Kerze hinten. Obergeschoss: Kerze am Eingang.','Bibliothek: hinten links, dann die oberste, dann die mittlere Kerze (dem Gang nach oben folgen, zwei weitere Kerzen), zum Schluss unten rechts und die Kerze im Gang dahinter. Links erscheint der Mogry.','Schattenkammer: beide Kerzen am Wasserspeier, Stein nehmen, linke Kerze <b>löschen</b>. Auf der anderen Seite dasselbe an der geflügelten Statue. Die Treppe erscheint.','Heilen, speichern, oben die letzte Kerze entzünden.','Danach mit Zidane die Namingway-Karte vom Tisch links mitnehmen und über den Hangar hinaus.'],
l:['Blutsteine der Reihe nach: Schwurring, Fußkette, Stahlrüstung, Kains Armreif, Kapuze, Eisenhandschuh','Unterer Absatz im Treppenhaus: Elfenohrring','Gemach von Kuja: Namingway-Karte'],
b:[['Mechalith','Valia Pira','12.119','Wind','nichts','Jeder gefundene Blutstein macht ihn schwächer. Er greift nur mit Magie an: Reflek auf alle, am besten durch Eikos Karfunkel. Auch leere MP beenden den Kampf.']],
w:['Eiko ist danach lange fort. <b>Vor dem Bosskampf</b> gute Einzelstücke mit anderen tauschen.','Die Namingway-Karte brauchst du, um in Daguerreo Namen zu ändern.'],
g:['blutsteine']},

{id:'estogaza',cd:3,n:'Esto Gaza',e:'Esto Gaza, Feather Circle',p:'Zidane, Vivi, Quina und einer nach Wahl',
s:['Auf dem Verschlossenen Kontinent anlegen und nach Westen zur Stadt.','Im Laden kaufen: <b>Achtkant</b> für Vivi (Feuga, Eisga, Blitzga), Vakzin für alle.','Steiners Karbonados und Fegefeuer sowie Freias Jagdspieß lehren Künste, die du später schlecht nachholst.','Hinten hinaus, beim Mogry speichern, dem Weg zum Vulkan folgen.'],
l:['Laden, rechts hinter der Theke: Dunkelschweif'],
t:['Lili versagt in dieser Phase manchmal beim Zaubern. Als Heilung reicht Quinas Himmelswind.','Der freundliche <b>Federrochen</b> auf dem Eisfeld möchte einen Mondsplitter.']},

{id:'gurug',cd:3,n:'Vulkan Gurug',e:'Mount Gulug, Red Dragon, Meltigemini',p:'Zidane, Vivi, Quina und einer nach Wahl',
s:['Zuerst das linke Haus plündern, dann rechts durch das Haus bis zum Brunnen.','Rechts neben dem Brunnen auf den Vorsprung springen: Dahinter liegt das Goldkäppchen.','Am Seil hinunter. Rechts am Mogry vorbei und bis ans Ende hoch zum Gaiakittel. Auf dem Rückweg greifen zwei Feuerdrachen an.','Links vom Brunnen das untere Haus, dann nach oben zum nächsten Mogry und rechts ins Haus: ein Drache, ein Elixier.','Zurück zum Brunnen: links am Hebel <b>dreimal</b> ziehen, dann am Seil noch tiefer. Wieder zwei Feuerdrachen.','Durch die eingestürzte Wand zu Eiko.'],
l:['Linkes Haus: 9.693 Gil, Äther, Rotkäppchen (Leiter hinunter)','Vorsprung: Goldkäppchen','Beim Mogry unten rechts: Dunkelschweif','Ende des oberen Wegs: Gaiakittel','Unteres Haus: Dämonharnisch','Drachenhaus: Elixier','Szene mit Eiko: Schleife'],
b:[['Kongemini','Meltigemini','24.348','Hitze, Himmel','Vakzin, Goldkäppchen, Dämonpanzer','Eiko ersetzt Vivi. <b>Gift und Galle</b> für alle, Wicht auf den Boss senkt seinen Schaden stark. Das Virus kostet nur Erfahrung und AP: Vakzin nur dann, wenn dir das wichtig ist.']],
t:['Feuerdrachen lehren Quina Tornado, die blauen Todesäbte Sorbett.','Feuerdrachen treffen mit Wind. Lamias Tiara und ähnliche Ausrüstung mildern das.']},

{id:'hildegard',cd:3,n:'Hildegard III und die freie Welt',e:'Hilda Garde III, Daguerreo, Quan’s Dwelling, Amdusias, Chocobo’s Air Garden, Yan',p:'freie Wahl',
s:['Im Schloss Lindblum mit dem Aufzug hoch zur Besprechung. In Alexandria gibt Beatrix dir einen Garnet, Lili findet ihre Stimme wieder.','Das Luftschiff gehört euch. Ab jetzt sind fast alle Nebenaufgaben offen. Die Geschichte geht in der Alten Hochburg Ipsen weiter.','<b>Daguerreo</b> auf der Insel im Südwesten: Stellatia Capricornus beim Weg zur Schmiede, dort Sargatanas und Schurkenreif schmieden.','<b>Quans Höhle</b> mit Vivi und Quina besuchen, danach die Standuhr am Steg untersuchen: Hermesstiefel.','<b>Treno:</b> Stellatia abgeben und gegen Amdusias kämpfen: noch ein Paar Hermesstiefel.','<b>Choco:</b> mit allen sechs Tafelbruchstücken die Karte Küste des Nebels bergen. Danach kann er fliegen, und Chocobos Luftgarten ist erreichbar.'],
l:['Hildegard III, Leiter auf der Brücke: Elixier','Daguerreo: Stellatia Capricornus','Quans Höhle: Hermesstiefel','Treno, Amdusias: Hermesstiefel'],
b:[['Amdusias (Treno)','Amdusias','6.578','keine Angabe','nicht belegt','Zidane mit Sargatanas und Tontauben, dazu Immer Regena, wenn gelernt.']],
t:['Freundlicher <b>Garuda</b>: In Gizarmalukes Grotte die Ranken beim Mogry-Paar hoch zu den Popos-Höhen.','Der freundliche <b>Putschi</b> kommt zuletzt: Insel südwestlich vom Baum Iifars. Er flieht, wenn dir andere fehlen.']},

{id:'ipsen',cd:3,n:'Alte Hochburg Ipsen',e:'Ipsen’s Castle, Taharka, mirrors',p:'Zidane und drei ohne Mahagon',
s:['Hier ist die Welt verdreht: <b>Die schwächste Waffe trifft am härtesten.</b> Dolch, Malchus, Jagdspeer, Gabel anlegen. Magie bleibt normal.','Rechts im Eingang liegt die Stellatia <b>Aquarius</b>. Dahinter beim Mogry speichern und rechts die Stange hinunter.','Hinten die Leiter hoch, links hinaus. An der langen Leiter links und rechts abspringen, dann ganz hinunter und rechts die nächste Leiter hoch.','Oben im Raum vorne die Wand untersuchen: <b>drücken, schlagen, nachdenken, drücken, andere Saiten aufziehen, ausruhen</b>. Sie öffnet sich.','Mit dem Aufzug hinten zu Mahagon. Alle vier Spiegel von der Wand nehmen und den Boss besiegen.','Zurück beim Mogry durch die Falltür oben auf den Leuchter fallen, Kiste nehmen und wieder hoch.','In der Eingangshalle links die neue Treppe nehmen. Unten im Krugraum die beiden Krüge gegen den Uhrzeigersinn über die drei Sockel versetzen.','Hinausgehen, dann zurück und Mahagon unter der Stange abholen.'],
l:['Eingang: Dolch, Stellatia Aquarius','Mogry-Raum: Katzenkralle','Leitern: Jagdspeer, Malchus, Rute','Hinter der Drehwand: Barett','Leuchter: Odeur, Zauberstock, Gabel','Neuer Weg: Druidenstab, Golemsflöte','Krugrätsel: Duft der Weisen'],
b:[['Lamantinaut','Taharka','29.186','Hitze, Wind','Elixier, Mithrilkralle, Orihalcon','Das <b>Orihalcon</b> ist Zidanes stärkster Dolch, unbedingt klauen. Rollt er sich ein, helfen nur Zauber. Gemach und Schweigen wirken.']],
w:['Danach alle wieder normal bewaffnen!'],
t:['Gargoyles zerfallen durch eine Goldnadel. Götterspeise und Adrenalin schützen vor Stein und Stop.'],
g:['wand','kruege']},

{id:'schreine',cd:3,n:'Die vier Schreine',e:'Water Shrine, Fire Shrine, Wind Shrine, Earth Shrine, Earth Guardian',p:'Zidane und Quina',
s:['Quina gut ausrüsten: Sie kämpft gleich mit Zidane allein.','Mit dem Luftschiff absetzen: <b>Wasser</b> (südlich von Ipsen) Eiko und Lili, <b>Feuer</b> (ganz im Norden, über Esto Gaza) Freia und Mahagon, <b>Wind</b> (Südosten des Vergessenen Kontinents) Vivi und Steiner.','<b>Erde</b> (Osten des Äußeren Kontinents, beim Wüsten-Palais) nehmen Zidane und Quina.','Im Gang beim Ausrufezeichen schnell die Aktionstaste drücken, sonst quetschen euch die Wände. Spiegel einsetzen.'],
b:[['Erdwächter','Earth Guardian','20.756','Wind, Himmel (Erde heilt ihn)','Erinnyenkralle, Latextoga','Levitas oder Federstiefel nehmen seinem Erdbeben die Kraft. Quina: Totalabwehr, Himmelswind, Mundgeruch.']],
g:['schreine']},

{id:'terra',cd:3,n:'Insel des Lichts und Terra',e:'Shimmering Island, Terra',p:'freie Wahl',
s:['Vor dem Aufbruch alles erledigen, was auf CD 3 endet (siehe Warnung).','Zur Insel des Lichts bei Esto Gaza fliegen und „weiter“ wählen.','Dem Mädchen in Rot folgen. Links am ersten Abzweig über die Vorsprünge zu zwei Kisten.','Bei den Spinnweben rechts zwei Ebenen hinunterklettern, wieder hoch, links über das Loch springen und ganz hinunter.','Hinter der Brücke auf der Treppe links durch die Wand gehen: Der versteckte Pfad führt zur sichtbaren Kiste.'],
l:['Vorsprünge: Hypnosemütze, Drachenreif','Vor der Brücke: Elixier','Spinnweben: Allheilmittel, Mithrilstab, Dämonpanzer','Versteckter Pfad: Hexenrobe'],
w:['<b>Letzte Gelegenheit</b> für Kaffeesuche, die vier Kuriositäten im Auktionshaus und Waffen mit seltenen Künsten: Mithrilschwert, Karbonados, Fegefeuer, Runenschwert für Steiner; Dreizack, Jagdspieß, Obelisklanze für Freia; Achtkant und Kapuze für Vivi; Hamelflöte für Eiko. Viele Städte sind auf CD 4 versperrt.'],
t:['Kuriositäten sind Dogas Artefakt, Unes Spiegel, Rattenschwanz und Gryphonherz. Wer sie jetzt kauft und an die Sammler in Treno verkauft, macht Gewinn und schaltet Excalibur frei.']},

{id:'branbarlu',cd:3,n:'Bran Barlu',e:'Bran Bal, Mikoto, Genomes',p:'ohne Lili und Steiner, dann Eiko',
s:['Unter der ersten Treppe hindurch nach rechts zur Kiste.','Links ins Gasthaus, nach der Szene die Kiste holen. Im Labor dahinter die Treppe hinunter.','Rechts im Lager den hüpfenden Krug anstoßen: Darin sitzt ein Mogry mit dem besten Laden seit Langem. Heiligenpike und Mystica lohnen sich.','Lager verlassen und wieder betreten: Jetzt steht Stilzkin mit dem siebten Paket da.','Im Labor mit dem Mädchen in Rot reden und ihm folgen.','Als Eiko alle Freunde einsammeln und bei Mahagon durch das grüne Licht.'],
l:['Unter der Treppe: Blitzkappe','Gasthaus: Elixier','Labor, vorne im Loch: Elixier','Lager: Dunkelschweif','Teich beim Gasthaus: Engelsohrring','Stilzkin (2.222 Gil): Diamant, Äther, Elixier'],
w:['Stilzkin erscheint erst beim zweiten Betreten des Lagers. Nach dieser Station kommst du nicht zurück.']},

{id:'pandaemonium',cd:3,n:'Pandämonium',e:'Pandemonium, Silver Dragon, Garland, Kuja, Shell Dragon',p:'Zidane, dann alle',
s:['Drei Kämpfe hintereinander, eure Freunde kommen jeweils dazu.','Danach heilen, zum Thron zurück und dort das Birett holen.','Lichterraum: Schalter drücken, dann <b>außen herum</b> laufen. 30 Sekunden bis über die Brücke, jedes Licht kostet einen Kampf.','Aufzug: am roten Kristall <b>3</b> einstellen, links hoch und mitfahren: 20.007 Gil. Zurück, <b>4</b> einstellen und über die rechte Plattform nach oben.','Teleporter: erst blau links, dann blau rechts für die Kisten. Mit Rot zurück, ganz links weiter, an der Gabelung unten die Springerstiefel, oben zum Mogry.','Alle gegen Stop schützen (Adrenalin), Windschutz anlegen, speichern. Es folgen <b>drei Bosse ohne Pause</b>.','Danach geradeaus zurück und mit der Invincible fliehen. Ende von CD 3.'],
l:['Thron: Birett','Aufzug: 20.007 Gil','Teleporter: Karabiniere, Elixier, Springerstiefel'],
b:[['Amdusias','Amdusias','10.926 (andere Quelle 20.926)','keine Angabe','Äther, Zelt','Zidane allein, Freia und Mahagon stoßen bald dazu. Am Leben bleiben genügt.'],['Abadon','Abadon','10.926 (andere Quelle 12.658)','Wind','unwichtig','Quina und Steiner. Totalabwehr und Himmelswind.'],['Komodostodon','Shell Dragon','10.921','Kälte','Phönixfeder, Elixier','Verteidigen, bis Lili kommt. Sie zaubert Levitas gegen sein Erdbeben.'],['Silberdrache','Silver Dragon','24.055','Kälte, Wind','Elixier, Drakopanzer, Vayus Kralle','Windangriffe auf alle. Gemach, Schlaf und Blind wirken.'],['Garlant','Garland','40.728','keine','Springerstiefel, Ninjagewand, Dunkelgewand','Schweigen nimmt ihm die Zauber. Alle drei Sachen lohnen sich.'],['Kuja','Kuja','42.382','keine','Äther, Karabiniere, Lichtrobe (sehr selten)','Shell auf alle. <b>Kein Reflek!</b> Sonst wirft er mit Flarestar um sich.']],
g:['aufzug']},

{id:'letztevorbereitung',cd:4,n:'Mit der Invincible um die Welt',e:'Invincible, Hades, Ozma, Stellazzio, Black Mage Village, Behemoth, Mognet Central, Excalibur, Quale',p:'freie Wahl',
s:['Alles hier ist freiwillig. Wer nur das Ende will, fliegt gleich zum Baum Iifars.','An Bord hinten links liegt die Stellatia <b>Pisces</b>. Nach zwölf Stück bei Baroness Stella erscheint <b>Ophiuchus</b> in Quans Höhle.','<b>Alexandria:</b> Im Turm Stilzkins letztes Paket kaufen und ihn noch einmal ansprechen: Wer alle acht hat, bekommt eine Schleife.','<b>Dorf der Schwarzmagier:</b> Schmiede und Läden haben die besten Waren des Spiels.','<b>Fünfte Tauchstelle:</b> Mit Meer-Chocobo dort tauchen, wo die Insel des Lichts lag. Hier blubbert nichts, die Karte zeigt die Stelle: <b>Ultima-Waffe</b>.','<b>Excalibur:</b> Hast du alle vier Kuriositäten einmal ersteigert, gibt es in Treno den Magischen Finger. Dem Alten in der Bibliothek von Daguerreo bringen.','<b>Mog-Net:</b> Bei Kupo im Turm von Alexandria die Briefkette beginnen: Burmecia, Dorf der Schwarzmagier, Ipsen, Fossilienmine (mit Quina), Daguerreo und zurück. Ruby hat das Schmiermittel, die Zentrale liegt hinter dem Bergriss nördlich vom Wüsten-Palais.'],
l:['Invincible: Stellatia Pisces','Stilzkin (5.555 Gil): Mondsplitter, Rubin, Elixier, danach Schleife','Tauchstelle 5: Ultima-Waffe, Kriegerrüstung, 10 Aquamarine','Mog-Net Zentrale: Protektring'],
b:[['Behemoth (Treno)','Behemoth','24.123','Kälte','nicht belegt','Kontert jede Waffe hart. Zaubern oder schweigen lassen. Lohn: Ballonmütze.'],['Quehl','Quale','65.535','Donner','Elixier, Ninjagewand, Freßrobe, Kaiserrobe','Nach 99 Fröschen. Schutz vor Blind, Konfus, Wicht, Gift und Schweigen. Lohn: Gastrogabel.'],['Yadis','Ozma','55.535','Wind, Himmel; nach allen freundlichen Gegnern auch Schatten','Elixier, Kaiserrobe, Dunkelkristall, Eifersplitter','Schwerster Kampf des Spiels, im Luftgarten. Erst <b>alle freundlichen Gegner</b> finden, sonst erreichen ihn Waffen nicht. Stufen meiden, die durch 4 oder 5 teilbar sind (<a href="#stufen">Stufen-Prüfer</a>). Phönixfedern und Schnelligkeit entscheiden.']],
g:['endwaffen']},

{id:'erinnerung',cd:4,n:'Ort der Erinnerung, erster Teil',e:'Memoria, Nova Dragon, Maliris, Tiamat',p:'Zidane und drei nach Wahl',
s:['Windschutz anlegen (Schleifen sind ideal) und mit der Invincible in die leuchtende Kugel über dem Baum Iifars fliegen.','Nach dem Kaiserdrachen am Eingang an der bunten Kugel speichern. Rechts in der Wand steckt <b>Kains Lanze</b>.','Die Treppen hoch. Oben an der kleinen Plattform liegt das <b>Richtschwert</b>.','Schutz vor Hitze und Thermometer aktivieren. Auf dem Außenweg wartet unsichtbar <b>Kali</b>.','Im Bild von Alexandria die Stufen hoch: rechts ein unsichtbarer Speicherpunkt, links Eikos <b>Engelsflöte</b>.','Durch Regen und Sturm bis zur großen Treppe mit dem Auge. Links zwischen den Säulen liegt Mahagons <b>Runenkralle</b>.','Windschutz anlegen und die Treppe hinauf zu <b>Tiamat</b>.'],
l:['Eingang rechts: Kains Lanze','Kleine Plattform: Richtschwert','Vor dem Schlossbild links: Engelsflöte','Säulen links vor dem Auge: Runenkralle'],
b:[['Kaiserdrache','Nova Dragon','54.940','Kälte, Wind','Allheilmittel, Drachenreif, Ritterrüstung (sehr selten)','Wind und Flutwellen auf alle. Schleifen schlucken beides. Blind und Schweigen wirken.'],['Kali','Maliris','59.497','Kälte (Hitze heilt ihn)','Genji-Rüstung, Genesis, Masamune','Hintere Reihe, Thermometer gegen Glut. Zum Schluss lässt er Schwerter regnen: alle über 1.000 HP halten.'],['Tiamat','Tiamat','59.494','Kälte (Wind heilt ihn)','Dussack, Federstiefel, Stechhelm (sehr selten)','Senkt laufend eure Werte und saugt MP. Schwebende Figuren schnaubt er ganz aus dem Kampf: <b>kein Levitas</b>.']],
w:['Exkalibur II liegt am Ende des zweiten Teils nur bereit, wenn die Spielzeit dort unter 12 Stunden liegt. Prüfe das mit der <a href="#uhr12">Zwölf-Stunden-Uhr</a>.']},

{id:'erinnerung2',cd:4,n:'Ort der Erinnerung, zweiter Teil',e:'Memoria, Kraken, Lich, Hades, Master Synthesist, Excalibur II',p:'Zidane und drei nach Wahl',
s:['Durch die Ruinen und an den Glocken vorbei ins Schloss. Dort die Kugel zum Speichern.','Behemoths nie mit Waffen angreifen, sie kontern verheerend: zaubern oder fliehen.','Im Meerraum rechts hinter dem Felsen suchen: Dort schläft <b>Hades</b>. In der Playstation-Fassung erscheint kein Hinweiszeichen, also mehrfach drücken.','Schutz vor Wasser, Thermometer und Es werde Licht anlegen, dann oben gegen <b>Aquadon</b>.','An der zerbrochenen Uhr unten rechts speichern.','Bei der Geburt Gaias die Leiter hoch, links auf der Plattform liegt Vivis <b>Kronostock</b>.','Vor der zweiten Leiter die Stufen prüfen: keine durch 5 teilbare! Dann <b>Todbringer</b>.','Am Tor zum All links ein Speicherpunkt, rechts an der Säule Exkalibur II (nur unter 12 Stunden).'],
l:['Plattform an der Leiter: Kronostock','Tor zum All rechts: Exkalibur II'],
b:[['Hades (freiwillig)','Hades','55.535','Himmel','Reflekring, Hermesstiefel, Springerstiefel, Kaiserrobe (sehr selten)','Immer Hast, Gift und Galle, Felsenfest, Thermometer und Schutz vor Schatten. Danach schmiedet er für euch, darunter Eiferstein und Blechrüstung.'],['Aquadon','Kraken','59.496 (andere Quelle 55.536)','Donner','Genjihelm, Magierrute, Freßrobe (sehr selten)','Zwei Tentakel kämpfen mit. Alles auf den Körper. Thermometer verhindert Frost.'],['Todbringer','Lich','58.554','Hitze, Wind, Himmel','Genjifäustling, Seleneflöte, Schattenrobe','Nutzt <b>Lv. 5 Tod</b> und Erdbeben: Stufe prüfen, Levitas oder Federstiefel. Vivis Todestribunal meiden.']],
t:['Der Eiferstein braucht zwei Eifersplitter und lehrt Lili Arche. Einzeln schützt ein Splitter gut gegen Yadis und Hades: also erst nach diesen Kämpfen schmieden.'],
g:['erinnerung']},

{id:'kristallwelt',cd:4,n:'Kristallwelt und das Finale',e:'Crystal World, Deathguise, Trance Kuja, Necron',p:'freie Wahl',
s:['Geradeaus durch die Kristalle. Die Gegner sehen aus wie die vier Wächter, sind aber viel schwächer.','An der letzten Kugel speichern. Von dort geht es per Teleport zurück, der Rückweg ist dann aber zu Fuß.','<b>Thanatos</b> besiegen und <b>danach noch einmal zurück zum Speichern</b>.','Schutz gegen alles verteilen: Gift und Galle, Adrenalin, Felsenfest, Thermometer, Götterspeise, Insomnia. Dazu Immer Hast und Immer Regena.','Trance-Kuja, dann Gruppe neu wählen und das <b>Ewige Dunkel</b>. Klauen lohnt sich nicht mehr: Das Spiel ist danach zu Ende.'],
l:[],
b:[['Thanatos','Deathguise','55.535','Kälte, Wind','Elixier, Schwarzgurt, Duellkralle (sehr selten)','Beginnt mit Meteo: mit vollen HP hineingehen. Lv. 5 Tod: Stufen prüfen.'],['Trance-Kuja','Trance Kuja','55.535','keine','Äther, Heiligenrobe, Reinkarnatring (sehr selten)','Flarestar, Flare und Sanctus. Heilen und mit allem draufhalten. Sein Ultima am Ende gehört zur Geschichte.'],['Ewiges Dunkel','Necron','54.100','Himmel, Wind','Elixier','Setzt gern einen Freund auf 1 HP und verteilt alle Zustände auf einmal. Eine Figur nur zum Heilen, Allheilmittel und Elixiere jetzt aufbrauchen.']],
t:['Etwa ab Stufe 50 gut machbar.']}
];

// Hinweise vor dem Start: [Überschrift, Text]
const START=[
['So läuft ein Kampf','Jede Figur hat einen Zeitbalken. Ist er voll, darf sie handeln. Die Zeit läuft weiter, während andere noch warten. Mit <b>Dreieck</b> gibst du an die nächste Figur ab, mit <b>L1/R1</b> wählst du alle Gegner statt einen.'],
['Vorne oder hinten','Wer hinten steht, steckt weniger ein, trifft mit den meisten Waffen aber schwächer. Zauberer gehören nach hinten, Zidane, Steiner und Freia nach vorne. Gegen Beatrix stellst du alle nach hinten.'],
['Abilities lernen','Ausrüstung bringt Abilities bei. Jeder Kampf gibt AP, ist der Balken voll, bleibt die Ability für immer. Darum erst auslernen, dann wechseln. Passive Abilities kosten <b>Magiesteine</b> und müssen im Menü eingeschaltet werden.'],
['Trance nicht verschenken','Der Trance-Balken füllt sich durch Treffer und löst sofort aus, auch gegen den letzten kleinen Gegner. Ist er fast voll, spar dir unnötige Kämpfe vor einem Boss.'],
['Erst klauen, dann siegen','Zidane klaut Bossen oft Ausrüstung, die es im Laden erst Stunden später gibt. Bei jedem Boss steht hier, was zu holen ist.'],
['Nichts vorschnell verkaufen','Alte Waffen und Rüstungen sind Zutaten für die Schmieden. Von allem mindestens ein Stück behalten.'],
['Speichern und Karte','Mogrys speichern den Stand, lassen dich zelten und tauschen Briefe. Auf der Weltkarte ruft <b>Viereck</b> ab dem Verwunschenen Wald deinen Mogry. <b>Select</b> blendet die Karte ein und erklärt dir im Menü Begriffe.'],
['ATE ansehen','Blinkt unten „Active Time Event“, zeigt Select eine kurze Szene mit den anderen. Manche bringen Gegenstände.']
];
const FEHLER=[
'Vor einem Gruppenwechsel die gute Ausrüstung an Figuren lassen, die gehen: Marcus, Blank und Beatrix nehmen sie mit.',
'Lederarmreif, Mithrildolch oder Filzhut ablegen, bevor die Ability gelernt ist.',
'Mit leeren Taschen in lange Höhlen gehen. Immer dabei: Phönixfedern, Goldnadeln, Echokraut, ein Zelt.',
'Untote mit Waffen bearbeiten. Vita oder eine Phönixfeder erledigt die meisten sofort.',
'Auf CD 3 weiterspielen, ohne Kaffee, Auktionen und seltene Waffen erledigt zu haben. Siehe <a href="#fristen">Fristen</a>.'
];
const SCHUTZ=[['Felsenfest','Konfus'],['Gift und Galle','Gift'],['Es werde Licht','Blind'],['Adrenalin','Stop'],['Urschrei','Schweigen'],['Götterspeise','Stein'],['Thermometer','Glut und Frost'],['Insomnia','Schlaf']];

// Fristen: [von CD, bis CD, was, wann es endet, Station]
const FRISTEN=[
[1,1,'100 Adlige im Schwertduell','Nur im ersten Theaterstück. Einer von vier Mondsplittern.','alexandria'],
[1,1,'Korallenring von Freia','Nur wenn Freia das Jagdfestival gewinnt.','jagdfest'],
[2,2,'Alles in Cleyra','Emerald, Stilzkins Paket und die Kisten im Stamm. Danach ist der Ort fort.','cleyra'],
[1,4,'Stilzkins acht Pakete','Jedes nur an seinem Ort und zu seiner Zeit. Fehlt eines, gibt es keine Schleife.','burmecia'],
[3,3,'Hippos Rennen','Endet, sobald Vivi mit Blank ins Theater geht.','kroenung'],
[2,3,'Alexandrikon','Letzte Gelegenheit beim Angriff auf Alexandria.','angriff'],
[1,3,'Drei Sorten Kaffee','Vor dem Flug nach Terra bei Großvadder Josef abgeben.','terra'],
[3,3,'Vier Kuriositäten','Im Auktionshaus von Treno, Voraussetzung für Excalibur.','terra'],
[3,3,'Waffen mit seltenen Künsten','Viele Läden sind auf CD 4 versperrt.','terra'],
[3,3,'Stilzkin in Bran Barlu','Lager verlassen und neu betreten. Eine Rückkehr gibt es nicht.','branbarlu'],
[1,4,'Exkalibur II','Nur unter 12 Stunden Spielzeit am Tor zum All.','erinnerung2']
];

// Sammelliste: Gruppen mit festen Schlüsseln (nie ändern). Eintrag: [Schlüssel, Name, Fundort, Station oder '']
const SAMMELN=[
{id:'stellatia',n:'Stellatia',i:'Bei Baroness Stella in Treno abgeben. Lohn der Reihe nach: 1.000 Gil, Phönixdaune, 2.000 Gil, Dussack, 5.000 Gil, Elixier, 10.000 Gil, Schwarzgurt, 20.000 Gil, Flammenring, 30.000 Gil, Kaiserrobe, Hammer.',e:[
['s:stellatia-aries','Aries','Dali, in der Windmühle hinter dem Pfeiler','dali'],
['s:stellatia-cancer','Cancer','Burmecia, erste Straße hinter der Holzkiste','burmecia'],
['s:stellatia-scorpius','Scorpius','Quans Höhle, ganz im Süden','bergbahn'],
['s:stellatia-gemini','Gemini','Treno, 13-mal 10 Gil in den Brunnen werfen','treno'],
['s:stellatia-taurus','Taurus','Treno, hinter dem Itemstand','treno'],
['s:stellatia-virgo','Virgo','Dorf der Schwarzmagier, Gasthaus oder Wasserrad davor','schwarzmagier'],
['s:stellatia-libra','Libra','Madain Sari, hinter dem Brunnen','madainsari'],
['s:stellatia-leo','Leo','Schloss Alexandria, Zimmer mit der Neptunfigur','kroenung'],
['s:stellatia-sagittarius','Sagittarius','Lindblum, Einkaufsviertel links auf der Ladenstraße','lindblumkrone'],
['s:stellatia-capricornus','Capricornus','Daguerreo, beim Weg zur Schmiede','hildegard'],
['s:stellatia-aquarius','Aquarius','Alte Hochburg Ipsen, rechts im Eingang','ipsen'],
['s:stellatia-pisces','Pisces','Invincible, hinten links','letztevorbereitung'],
['s:stellatia-ophiuchus','Ophiuchus','Quans Höhle, erst nach zwölf Abgaben','letztevorbereitung']]},
{id:'stilzkin',n:'Stilzkins Pakete',i:'Wer alle acht gekauft hat, bekommt in Alexandria eine Schleife.',e:[
['s:stilzkin-burmecia','Burmecia, 333 Gil','Goldnadel, Hi-Potion, Äther','burmecia'],
['s:stilzkin-cleyra','Cleyra, 444 Gil','Hi-Potion, Äther, Phönixdaune','cleyra'],
['s:stilzkin-fossilienmine','Fossilienmine, 555 Gil','Phönixdaune, Allheilmittel, Äther','fossilienmine'],
['s:stilzkin-bergweg','Bergweg, 666 Gil','Weihwasser, Zelt, Äther','bergweg'],
['s:stilzkin-alexandria','Alexandria auf CD 3, 777 Gil','Phönixdaune, Hi-Potion, Elixier','kroenung'],
['s:stilzkin-oeilvert','Oeil Vert, 888 Gil','Hi-Potion, Emerald, Elixier','oeilvert'],
['s:stilzkin-branbarlu','Bran Barlu, 2.222 Gil','Diamant, Äther, Elixier','branbarlu'],
['s:stilzkin-abschied','Alexandria auf CD 4, 5.555 Gil','Mondsplitter, Rubin, Elixier','letztevorbereitung']]},
{id:'freunde',n:'Freundliche Gegner',i:'Nicht angreifen, sondern den gewünschten Stein geben. Alle neun zusammen machen Yadis mit Waffen erreichbar. Der Putschi kommt zuletzt.',e:[
['s:freund-mu','Mu','Wiesen um Dali. Will 1 Jadestein, gibt Potion und 10 AP','dali'],
['s:freund-sinospenst','Sinospenst','Rund um Treno. 1 Jadestein, gibt Hi-Potion und 10 AP','bergbahn'],
['s:freund-barbuttkaefer','Barbuttkäfer','Wald beim Dorf der Schwarzmagier. 2 Jadesteine, gibt Äther und 20 AP','schwarzmagier'],
['s:freund-yetifresse','Yetifresse','Wald bei Madain Sari. 2 Jadesteine, gibt Elixier und 20 AP','bergweg'],
['s:freund-waldnymphe','Waldnymphe','Wälder am Baum Iifars. 3 Jadesteine, gibt Emerald und 30 AP','madainsari'],
['s:freund-brabbelback','Brabbelback','Wald bei Oeil Vert. Emerald, gibt Mondsplitter und 40 AP','wuestenpalais'],
['s:freund-federrochen','Federrochen','Eisfeld bei Esto Gaza. Mondsplitter, gibt Lapislazuli und 30 AP','estogaza'],
['s:freund-garuda','Garuda','Popos-Höhen. Lapislazuli, gibt Diamant und 40 AP','hildegard'],
['s:freund-putschi','Putschi','Insel südwestlich vom Baum Iifars. Diamant, gibt Flammenring und 50 AP','hildegard']]},
{id:'mondsplitter',n:'Mondsplitter',i:'Nur vier im ganzen Spiel. Einen will der Federrochen haben, den der Brabbelback vorher schenkt.',e:[
['s:mondsplitter-schwertduell','Schwertduell','100 Adlige begeistern','alexandria'],
['s:mondsplitter-bergweg','Bergweg','Alle vier farbigen Steine einsetzen','bergweg'],
['s:mondsplitter-brabbelback','Brabbelback','Für einen Emerald','wuestenpalais'],
['s:mondsplitter-stilzkin','Stilzkins letztes Paket','Alexandria auf CD 4','letztevorbereitung']]},
{id:'kaffee',n:'Kaffee für Josef',i:'Auslöser ist das Schiffsmodell im Aussichtsturm bei Dali. Endet mit CD 3.',e:[
['s:kaffee-moccha','Moccha','Südentor, unten am Wasser','morast'],
['s:kaffee-kirman','Kirman','Küche in Madain Sari, links','madainsari'],
['s:kaffee-burman','Burman','Dali, unter den 30.000 Gil in der Mühle','trenoturnier']]},
{id:'endwaffen',n:'Beste Waffen',i:'Für jede Figur eine. Steiner hat zwei: das Exkalibur II ist stärker, verlangt aber ein sehr schnelles Spiel.',e:[
['s:waffe-ultima','Zidane: Ultima-Waffe','Fünfte Tauchstelle, wo die Insel des Lichts lag','letztevorbereitung'],
['s:waffe-kronostock','Vivi: Kronostock','Ort der Erinnerung, Geburt Gaias','erinnerung2'],
['s:waffe-ragnarok','Steiner: Ragnarok','Schatzkarte Insel am Rand','hildegard'],
['s:waffe-exkalibur2','Steiner: Exkalibur II','Tor zum All, unter 12 Stunden','erinnerung2'],
['s:waffe-meeresrute','Lili: Meeresrute','Schatzkarte Meer','hildegard'],
['s:waffe-drachentoeter','Freia: Drachentöter','Bergriss im Westen des Vergessenen Kontinents','wuestenpalais'],
['s:waffe-gastrogabel','Quina: Gastrogabel','99 Frösche und der Kampf gegen Quehl','letztevorbereitung'],
['s:waffe-engelsfloete','Eiko: Engelsflöte','Ort der Erinnerung, vor dem Schlossbild','erinnerung'],
['s:waffe-runenkralle','Mahagon: Runenkralle','Ort der Erinnerung, Säulen vor dem Auge','erinnerung']]},
{id:'kuriositaeten',n:'Excalibur ersteigern',i:'Preise sind Richtwerte. Verkauft werden die Stücke an Sammler in Treno. Danach gibt es auf CD 4 den Magischen Finger für etwa 40.000 bis 60.000 Gil.',e:[
['s:auktion-doga','Dogas Artefakt','Kauf etwa 9.000, Verkauf 10.000 Gil','narzisse'],
['s:auktion-une','Unes Spiegel','Kauf etwa 11.000, Verkauf 15.000 Gil beim zweiten Gebot','narzisse'],
['s:auktion-rattenschwanz','Rattenschwanz','Kauf etwa 17.000, Verkauf 25.000 Gil','narzisse'],
['s:auktion-gryphonherz','Gryphonherz','Kauf etwa 6.000, Verkauf 10.000 Gil','narzisse'],
['s:auktion-finger','Magischer Finger','Dem Alten in Daguerreo bringen','letztevorbereitung']]}
];

// Froschjagd: [Schlüssel, Anzahl, Lohn]
const FROESCHE=[['f:jadestein',2,'Jadestein'],['f:aether',5,'Äther'],['f:seidenkleid',9,'Seidenkleid'],['f:elixier',15,'Elixier'],['f:silbergabel',23,'Silbergabel'],['f:bistrogabel',33,'Bistrogabel'],['f:springerstiefel',45,'Springerstiefel'],['f:gastrogabel',99,'Gastrogabel, nach dem Kampf gegen Quehl']];

// Schatzkarten: [Schlüssel, Name, Grabungsort (W Wald, L Lagune, G Luftgarten), nötige Fähigkeit 0 Land bis 4 Flug, Inhalt]
const CHOCO=[
['c:flussufer','Flußufer','W',0,'2 Elixiere, 3 Hi-Potions, 4 Äther, 2 Geministiefel'],
['c:bergtal','Bergtal','W',0,'5 Potions, 5 Hi-Potions, 2 Zelte, 2 Baumwollkleider'],
['c:fremdes-land','Fremdes Land','W',0,'10 Antidote, Jadereif, 3 Dunkelschweife'],
['c:strand-der-musse','Strand der Muße','W',0,'<b>Choco lernt seichtes Wasser</b>'],
['c:trockener-strand','Trockener Strand','W',0,'9 Phönixdaunen, 5 Phönixfedern, 12 Peridots, Edelfäustling'],
['c:land-der-kaelte','Land der Kälte','W',0,'5 Echokraut, 7 Hi-Potions, 3 Zelte'],
['c:einsame-sandbank','Einsame Sandbank','L',1,'8 Gizarkraut, 5 Äther, Hi-Potion, Drachentatze'],
['c:seichtes-wasser','Seichtes Wasser','W',1,'37 Potions, 6 Talismane, Stahlrüstung, Gaiakittel'],
['c:trockene-insel','Trockene Insel','L',1,'6 Goldnadeln, 4 Äther, Federstiefel, Kains Armreif'],
['c:sandbank-der-sicht','Sandbank der Sicht','W',1,'8 Potions, 4 Phönixfedern, 3 Äther, Zauberumhang'],
['c:kleiner-strand','Kleiner Strand','W',1,'4 Allheilmittel, 2 Elixiere, 8 Morgenschein, Ogerstock'],
['c:atoll-des-morgens','Atoll des Morgens','L',1,'<b>Choco lernt Berge</b>'],
['c:dunkler-wald','Dunkler Wald','W',2,'7 Äther, 2 Elixiere, 10 Dunkelschweife, Magierstock'],
['c:plateau-der-gruene','Plateau der Grüne','W',2,'<b>Choco lernt das tiefe Meer</b>'],
['c:plateau-der-roete','Plateau der Röte','L',2,'12 Phönixfedern, 14 Jadesteine, Vayus Kralle'],
['c:grosse-hochebene','Große Hochebene','W',2,'17 Jadesteine, 5 Äther, 14 Opale, Dämonharnisch'],
['c:kueste-des-abends','Küste des Abends','L',3,'15 Phönixdaunen, Heiligenrobe, Diamant'],
['c:meer','Meer','L',3,'27 Jadesteine, Lichtrobe, <b>Meeresrute</b>'],
['c:lagune-der-kaelte','Lagune der Kälte','W',3,'11 Peridots, 9 Opale, 15 Topase, 19 Saphire'],
['c:kueste-des-nebels','Küste des Nebels','T',3,'<b>Choco lernt fliegen.</b> Statt zu graben brauchst du sechs Tafelbruchstücke'],
['c:insel-am-rand','Insel am Rand','G',4,'21 Amethyste, 16 Garnete, Genji-Rüstung, <b>Ragnarok</b>'],
['c:insel-am-rand-zwei','Insel am Rand 2','L',4,'11 Saphire, Ballonmütze, Eifersplitter'],
['c:insel-der-elfen','Insel der Elfen','G',4,'33 Potions, 15 Baldrian, Birett'],
['c:vergessene-insel','Vergessene Insel','G',4,'Schleife, Reinkarnatring, 13 Amethyste']
];
const KANN=['Land','Seicht','Berg','Meer','Flug'],GRABEN={W:'Wald',L:'Lagune',G:'Luftgarten',T:'Tafeln'};
// Verstecke auf der Weltkarte, dort eine Todesschote benutzen: [Schlüssel, Art, Ort, Inhalt]
const VERSTECKE=[
['v:tauch-quan','Tauchstelle','Beim Anleger von Quans Höhle','9 Garnete, 15 Topase, Weisenstab'],
['v:tauch-alexandria','Tauchstelle','Nördlich von Alexandria','Strandkleidung'],
['v:tauch-iifar','Tauchstelle','Nördlich vom Baum Iifars','50 Potions, 25 Hi-Potions, 9 Äther, 7 Elixiere'],
['v:tauch-lagune','Tauchstelle','Nordwestlich von Chocobos Lagune','10 Allheilmittel, Schattenrobe, Genjifäustling'],
['v:tauch-lichtinsel','Tauchstelle','Wo die Insel des Lichts lag, erst auf CD 4','10 Aquamarine, Ultima-Waffe, Kriegerrüstung'],
['v:riss-estogaza','Bergriss','Bei Esto Gaza','41 Lapislazuli, Flammenring, Protektring'],
['v:riss-vergessen-ost','Bergriss','Vergessener Kontinent, Osten','19 Augentropfen, Madainschild, Genjihelm'],
['v:riss-vergessen-west','Bergriss','Vergessener Kontinent, Westen','Odeur, Drachentöter, Gauntlet'],
['v:riss-mognet','Bergriss','Insel nördlich vom Wüsten-Palais','Mog-Net Zentrale'],
['v:riss-paradies','Bergriss','Nordwestliche Ecke der Karte','Chocobos Paradies']
];

// Blaue Magie: [Schlüssel, Zauber, MP, von wem]
const BLAU=[
['b:himmelswind','Himmelswind',14,'Montisaurus, Gryphon, Garuda',1],
['b:totalabwehr','Totalabwehr',64,'Mushu Fushu, Fliegerpilz, Ameisenlöwe, Gargoyle',1],
['b:schutzengel','Schutzengel',14,'Sihslockawurm, Bettelcat, Kerberos',1],
['b:mundgeruch','Mundgeruch',16,'Anemonis, Morbol, Vermydra',1],
['b:lv5tod','Lv. 5 Tod',20,'Zombiewal, Zombiedrache',1],
['b:quinapfeil','Quinapfeil',8,'Zagnar, Mephistolibelle, Hausmann',1],
['b:kroetenfalle','Krötenfalle',8,'Karpfenkröte',1],
['b:lv3deflex','Lv. 3 Deflex',16,'Carnivorzecke, Lamia, Echsenmensch'],
['b:lv4sanctus','Lv. 4 Sanctus',22,'Federrochen, Amdusias'],
['b:goblinschlag','Goblinschlag',4,'Goblin, Goblinmagus'],
['b:tausendstacheln','1000 Stacheln',8,'Kaktor'],
['b:kuerbisfalle','Kürbisfalle',12,'Barbuttkäfer, Python, Igelquappe, Skeleton'],
['b:kugelblitz','Kugelblitz',10,'Mandragora, Mu, Brabbelback'],
['b:senfbombe','Senfbombe',10,'Todesabt (rot), Bomber'],
['b:sorbett','Sorbett',8,'Todesabt (blau), Chimära'],
['b:nasshauch','Nasshauch',14,'Sturmkrebs, Drakolurch'],
['b:tornado','Tornado',22,'Abadon, Feuerdrache, Tiamat'],
['b:erdbeben','Erdbeben',20,'Adaman Taimai, Erdwächter, Komodostodon'],
['b:engelspeise','Engelspeise',4,'Flunderdrache, Behemoth, Epitaph, Nebelmonster'],
['b:gutenacht','Gute Nacht',12,'Waldnymphe, Vampir'],
['b:nihil','Nihil',8,'Brandelfliege, Troll'],
['b:zauberhammer','Zauberhammer',2,'Husardmagus, Herr der Kreise'],
['b:todesroulette','Todesroulette',18,'Zombie, Sinospenst, Hektokulus'],
['b:todesurteil','Todesurteil',12,'Ahriman, Ashur']
];

// Ragwurz im Wald stellt Fragen: [Aussage, stimmt]
const QUIZ=[
['Der 15. Lindblum-Krieg war um 1600.',false],['Chocobos Wald liegt nördlich vom Meer.',true],['Die Prima Vista wurde in Lindblum erbaut.',false],['Meister Eyvon ist ein Zocker.',false],
['Es gibt auch freundlich gesonnene Mus.',true],['Die Lufttaxen verkehren 24 Stunden am Tag.',true],['Schloss Lindblum ist größer als Schloss Alexandria.',true],['Die Fossilienmine verbindet Treno mit Madain Sari.',false],
['Die Prima Vista fliegt mit Nebelantrieb.',true],['Die Bermea wurde vor 6 Jahren erbaut.',true],['Kondeya Pata ist die Heimat der Goblins.',false],['Der Bobodur-Vogel bringt Unglück.',false],
['Das Café Bleu ist nur für Mitglieder.',true],['„Prima Vista“ bedeutet „verlieben“.',false],['Es gibt nur eine einzige Wüste auf der Welt.',false],['Der Ragwurz ist besiegbar.',true]
];

const QUELLEN=[
['Jegged: Final Fantasy IX Walkthrough','https://jegged.com/Games/Final-Fantasy-IX/Walkthrough/','Reihenfolge, Schätze, Bosse, Klau-Chancen (englisch)'],
['Final Fantasy Almanach: Komplettlösung von Flüstergras','https://finalfantasy.fandom.com/de/wiki/Final_Fantasy_IX/Komplettlösung/Flüstergras','deutsche Namen, Wege, Rätsel'],
['Final Fantasy Almanach: Komplettlösung von Katzii','https://finalfantasy.fandom.com/de/wiki/Final_Fantasy_IX/Komplettlösung/Katzii','Gegenprobe zu Wegen und Rätseln'],
['Final Fantasy Almanach: Schatzjagd mit den Chocobos','https://finalfantasy.fandom.com/de/wiki/Schatzjagd_mit_den_Chocobos','Schatzkarten, Tauchstellen, Bergrisse'],
['Final Fantasy Almanach: Blaumagie','https://finalfantasy.fandom.com/de/wiki/Blaumagie_(FFIX)','Zauber und Gegner'],
['Gameswelt: Komplettlösung','https://www.gameswelt.de/final-fantasy-ix/komplettloesung/komplettloesung-4595','weitere Gegenprobe'],
['Caves of Narshe: Bosse','https://www.cavesofnarshe.com/ff9/enemies.php?type=bosses','HP, Schwächen, Beute (englisch)'],
['Almar’s Guides: Gegnerliste','https://www.almarsguides.com/retro/walkthroughs/ps1/games/finalfantasyix/misc/lists/enemies-1/','HP und Beute (englisch)'],
['GIGA: Tipps zu Final Fantasy IX','https://www.giga.de/games/final-fantasy-9-die-besten-tipps-geheimnisse-wie-ihr-an-mondsplitter-kommt--01K07CZSW7GNWQ1JCNKV2NTNBB','Ragwurz-Quiz in deutschem Wortlaut'],
['Wikipedia: Final Fantasy IX','https://de.wikipedia.org/wiki/Final_Fantasy_IX','Namen und Fassungen']
];
const UNSICHER=[
'<b>HP einzelner Bosse:</b> Aquadon, Steiner, Pandionea, Amdusias und Abadon weichen je nach Quelle ab, beide Werte stehen dabei. Der Gryphon in Treno ist nicht belegt.',
'<b>Stellatia Virgo und Taurus:</b> Die Quellen beschreiben die genaue Stelle verschieden.',
'<b>Wandrätsel in Ipsen:</b> Eine Quelle nennt einen zusätzlichen Schlag. Öffnet sich die Wand nicht, nach dem Nachdenken noch einmal schlagen.',
'<b>Gewichte im Wüsten-Palais:</b> Die Zuordnung B, C, D zu Ton, Stein und Eisen ist aus zwei Quellen kombiniert.',
'<b>Mengen auf zwei Schatzkarten:</b> Einsame Sandbank und Lagune der Kälte.',
'<b>Exkalibur II auf PAL:</b> Ob die Grenze auf der langsameren europäischen Fassung genauso gilt, war nicht zu belegen. Plane Reserve ein.',
'<b>Preise im Auktionshaus</b> schwanken bei jedem Versuch.',
'<b>Schreibweise:</b> Freia heißt in manchen Texten Freya.'
];

// Beute, die sich besonders lohnt: [Schlüssel, Beute, Boss, warum, Station]
const BEUTE=[
['k:mithrildolch','Mithrildolch','Cillion','lehrt Arsène Lupin','eishoehle'],['k:mistgabel','Mistgabel','Zagnar','starke erste Waffe für Quina','jagdfest'],
['k:ogerstock','Ogerstock','Königsbasilisk','lehrt Vivi Bio','befreiung'],['k:orihalcon','Orihalcon','Lamantinaut','Zidanes stärkster Dolch','ipsen'],
['k:dunkelgewand','Dunkelgewand','Garlant','dazu Springerstiefel und Ninjagewand','pandaemonium'],['k:masamune','Masamune','Kali','dazu Genji-Rüstung und Genesis','erinnerung'],
['k:genjihelm','Genjihelm','Aquadon','Teil der Genji-Ausrüstung','erinnerung2'],['k:genjifaeustling','Genjifäustling','Todbringer','Teil der Genji-Ausrüstung','erinnerung2']
];
