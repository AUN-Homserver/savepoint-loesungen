// Nur Daten. Station: {id, k: Kapitel, n: Name, s: Schritte, l: Mitnehmen, w: Warnung, t: Tipp, u: unsicher, g: Zeichnung, b: Boss}
// Die id einer Station und die Schlüssel in STUFEN und RETTUNG nie ändern: Daran hängt der gespeicherte Fortschritt.
const KAPITEL=[
{id:'sumpf',n:'Sumpf und Drachentempel',e:'Swamp, Dragon Temple',f:'feuer',x:'Du lernst Feuer und triffst Ignitus.'},
{id:'eis',n:'Dante’s Freezer',e:'Eisfestung',f:'elektro',x:'Ziel ist Volteer. Unterwegs bekommst du den Elektro-Atem.'},
{id:'ebenen',n:'Tall Plains',e:'Hochebenen der Atlawa',f:'eis',x:'Ziel ist Cyril. Unterwegs bekommst du den Eis-Atem.'},
{id:'schmiede',n:'Munitions Forge',e:'Vulkanschmiede',f:'erde',x:'Ziel ist Terrador. Unterwegs bekommst du den Erd-Atem.'},
{id:'himmel',n:'Concurrent Skies und Convexity',e:'Cynders Festung',f:'nacht',x:'Du willst zu Ignitus und danach Cynder aufhalten.'}
];
const ORTE=[
{id:'sumpfpfad',k:'sumpf',n:'Sparx hinterher',s:[
'Schwenk die Kamera nach rechts, bis du Sparx siehst, und verfolge ihn mit dem Blick. Erst danach kannst du laufen.',
'Den Hang hinauf und mit Anlauf über die Lücke.',
'Über die Äste <b>rammen</b> (R1 halten). Wer nur läuft, fällt kurz vor dem Ende hinunter und fängt die Äste neu an.',
'Den ersten Frogweed mit ○ besiegen, die Barriere einschlagen, dann die nächste Gruppe.'],
t:'Dein Nahkampf trifft mehrere Gegner zugleich. Lass sie ruhig dicht herankommen.'},
{id:'schlangenhoehle',k:'sumpf',n:'Schlangenhöhle und Überfall',s:[
'Den Schlangenschädel mit einer <b>Luftkombo</b> zerschlagen: ✕, dann ○ ○ ○.',
'Durch die Höhle bis zum Ausgang, Frogweeds unterwegs besiegen.',
'Draußen kommen Soldaten in Wellen. Ihr Anführer wirft Dynamit: mit ○ zurückschlagen.',
'Sobald du Feuer spucken kannst, die letzten Wellen erledigen.'],
t:'Nach der Szene speichert das Spiel zum ersten Mal. Vorher nicht ausschalten.'},
{id:'pilzpfad',k:'sumpf',n:'Der Pilzpfad',s:[
'Links den Hang hinauf. Was wie ein Pilz im Boden aussieht, ist eine Bulb Spider.',
'Dem Weg folgen, über die Lücke gleiten und zwei weitere Spinnen besiegen.',
'Hinter der Kurve hinunterspringen und die Affentrupps samt Anführern besiegen.',
'Eine Wand bricht auf, drei <b>Growths</b> erscheinen: seitlich umkreisen (L1) und dabei Feuer spucken.',
'Durch die aufgebrochene Wand weiter.'],
w:'Geh nicht dicht an die Growths heran, sie schlagen auf kurze Entfernung zu.'},
{id:'dornenteich',k:'sumpf',n:'Über die Dornen',s:[
'Über zwei Plattformen in der Mitte ans andere Ufer. Dort Soldaten und Anführer besiegen.',
'Auf die Plattform über den Dornen, über den Ast zur nächsten und dann aufs Festland.',
'Dem Pfad bis zu <b>Ignitus</b> folgen.']},
{id:'statuen',k:'sumpf',n:'Vier Statuen für Ignitus',g:'statuen',s:[
'Mit Ignitus zur verschlossenen Tür. Links hochspringen und den Eingang zur kleinen Höhle aufschlagen.',
'Durch die Höhle, im Freien links über die Stufen hoch und rechts über die Lücke in die zweite Höhle gleiten.',
'Am Ende den <b>Schwanzhieb</b> einsetzen: ✕ ✕, dann ○ halten. Unten alle Bulb Spiders besiegen und <b>zwei Statuen</b> schieben, bis ihr Licht angeht.',
'Über Ignitus’ Rücken in die obere Höhle. Edelsteinhaufen links zerschlagen, Affen besiegen, <b>dritte Statue</b> schieben.',
'In der dunklen Höhle links die Spinnen besiegen und die <b>vierte Statue</b> schieben. Weiter links über die Dornengrube zurück zu Ignitus.'],
l:['Edelsteine aus den Haufen in der oberen Höhle'],
t:'Die Statuen rutschen nur in eine Richtung. Einfach dagegenlaufen.'},
{id:'tempeltunnel',k:'sumpf',n:'Tunnel zum Drachentempel',s:[
'Edelsteinhaufen zerschlagen: Ab jetzt füllen blaue Edelsteine deine Erfahrung. Verteilen kannst du sie im Menü zum Aufwerten.',
'Die Säule umschlagen, auf die Sparx zeigt, und durch den Tunnel. Soldaten und Anführer am Ende besiegen.',
'Durch die aufgebrochene Wand zum ersten <b>Commander</b>.',
'Hinunterspringen und die Lunte anzünden: Die schlafenden Affen sind erledigt, der Anführer dahinter eventuell nicht.',
'Durch die Höhle zu Ignitus, den vollen Saal räumen und in die Mitte des Tempels gehen.'],
l:['Die ersten blauen Edelsteine'],
w:'Einmal verteilte Erfahrung lässt sich nicht zurückholen. Lies vorher kurz den Aufwertungs-Planer.'},
{id:'feuerdojo',k:'sumpf',n:'Dojo: Feuer',s:[
'Zwei Soldaten und danach einen größeren Trupp mit Anführer besiegen. Warten, bis Ignitus am Platz ist.',
'Feuerstrahl (□): erst auf angreifende, dann auf fliehende Puppen. Mal links, mal rechts spucken, dann sitzen sie in der Falle.',
'Nahkampf der Reihe nach: hochschleudern (○ halten), Luftkombo, Hornsturz (✕, R1), ○ viermal mit Luftkombo, Rückstoß in der Luft.',
'Puppen gegeneinander schlagen: Stell dich so, dass deine Zielpuppe zwischen dir und den anderen steht.',
'<b>Feuerbombe</b> (△) über die Feuerwand, danach auch aus dem Doppelsprung.',
'In der Raummitte Puppen besiegen, bis die violette Anzeige voll ist, dann <b>Furie</b> mit R2.'],
t:'Die Griffe kannst du unten im Dojo-Trainer vorab üben.'},
{id:'ersterflug',k:'sumpf',n:'Erster Flug',s:[
'Du fliegst auf einer festen Strecke. Ziel ist nur, anzukommen.',
'Feuerball mit △. Schieß auf die Kanonen, die Soldaten verschießen, oder weich ihnen mit einer Rolle aus (Stick zur Seite und ✕).',
'Bei den zusammenstoßenden Eisbergen durch die Lücken steuern, bei Bedarf mit L1 bremsen.'],
t:'Bremsen (L1), Schub (R1) und Schießen kosten Grün. Hier füllt es sich von selbst wieder auf, nur nicht sofort.'},

{id:'katapult',k:'eis',n:'Das erste Katapult',g:'katapult',s:[
'Zwei Trolle mit Feuer besiegen und zum Katapult gehen. Direkt danach taucht ein weiterer Troll auf.',
'Um die Barrikaden herum und die Soldaten besiegen.',
'Gegen den Baum schlagen: Drei Schneebälle fallen. Einen auf das Katapult ziehen und mit ○ auslösen.',
'Noch zweimal laden und schießen, dann ist die Sperre offen.']},
{id:'eisfestung',k:'eis',n:'In die Eisfestung',s:[
'Ein Commander steht hinter einer weißen Barriere. Erst alle Soldaten besiegen, dann fällt sie. Oben den Commander erledigen.',
'Links durch die zerbrochene Wand zum zweiten Katapult. Baum, Schneeball, Schuss.',
'Im leeren Hof erscheint ein großer Trupp: zuerst die Soldaten, dann die Anführer. Ein explodierendes Fass bringt Nachschub.',
'Um die Ecke steht eine <b>Eiskanone</b>. Barrikaden einschlagen, dem Strahl ausweichen und sie aus der Nähe zerlegen.'],
w:'Die weiße Barriere verletzt dich, wenn du ihr zu nahe kommst.'},
{id:'elektroturm',k:'eis',n:'Der Turm und der Elektro-Atem',s:[
'Dem Weg rechts folgen. Den <b>Ogre</b> mit Feuer besiegen, danach sofort seine schwebende zweite Gestalt mit Dauerfeuer.',
'Links die drei Trolle besiegen. Dort steht der Baum für das Katapult: Barriere wegschießen und die Soldaten abwehren.',
'Weiter nach rechts. Am Turm bekommst du den <b>Elektro-Atem</b> (Steuerkreuz rechts).',
'Den Turm mit <b>drei Schneebällen</b> zerstören. Erst dann hören die Trolle auf nachzukommen.'],
l:['Elektro-Atem'],
t:'Solange der Turm steht, kommen endlos Trolle. Wer mag, sammelt hier Erfahrung. Das dauert aber.'},
{id:'fasshof',k:'eis',n:'Fässer und Dreadwings',s:[
'Am Turm vorbei rechts hinunter und durch die Tür. Edelsteine mitnehmen.',
'Vor der Blockade stürmen Trolle heraus, hinter dir steht ein Ogre.',
'Fässer rollen aus den Toren: Halte Abstand zu den Wänden hinter dir, dort explodieren sie.',
'Weitere Trolle und zwei Ogres, dann ein Commander mit vielen Soldaten.',
'Durch die offenen Tore und um den Turm herum.'],
l:['Edelsteine hinter der Tür']},
{id:'eiszapfengang',k:'eis',n:'Gang der Eiszapfen',s:[
'Dem Soldaten in die Falle folgen. Alle besiegen, dann öffnen sich hinten die Tore zum Commander.',
'Durch die Lücke in der rechten Wand hinaus.',
'Den Gang mit den Eiszapfen in einem Zug durchrammen (R1).',
'Soldaten abwehren, bis keine mehr kommen, dann in die nächste Falle: ein <b>Yak</b> mit Dauerfeuer besiegen, danach zwei weitere mit Trollen.',
'Durchs Tor, drei Ogres besiegen, über die Barrikade und links durch die zerbrochene Wand.'],
w:'Im Gang nicht stehen bleiben, die Eiszapfen fallen auf dich herab.'},
{id:'kesselraeume',k:'eis',n:'Kesselräume',s:[
'Den Dynamitwerfer oben mit einer Feuerbombe treffen (Sprung, △). Soldaten und den Commander besiegen.',
'Neben dem Kessel die vernagelte Tür einschlagen. Danach fallen Soldaten vom Himmel, die Anführer oben mit △ holen.',
'Über die Barrikaden, dann rechts die Holztür. Commander am Ende besiegen, durch die Tür daneben.',
'Zwei Anführer besiegen und die Holztür neben ihnen einschlagen.',
'Den Raum mit den verkabelten Edelsteinhaufen sprengen, erst dann hineingehen und einsammeln. Hinter dir erscheinen Soldaten.',
'Barrikade rechts einschlagen, links halten, wieder eine Barrikade. Im Hof alles besiegen, durch die versperrte Tür und zuletzt links die Holztür.'],
l:['Viele Edelsteine im gesprengten Raum']},
{id:'dreadwingplatz',k:'eis',n:'Brücke und Dreadwing-Platz',s:[
'Dem Weg folgen und kurz vor den Edelsteinhaufen rechts abbiegen. Haufen vorher mitnehmen.',
'Ohne Halt über die Brücke rennen und springen, sie bricht unter dir ein.',
'Links über den Platz bis ans hintere Ende. Affen und Commander besiegen.',
'Danach kommen <b>Dreadwings</b> immer zu zweit. Zieh sie mit dem Elektro-Strahl (□) über den Rand: Sie sterben sofort.',
'Durchhalten, bis das Spiel dich weiterbringt. Drinnen Soldaten besiegen und Edelsteine auffüllen.'],
l:['Edelsteinhaufen vor der Brücke und direkt vor dem Boss'],
t:'Mit mindestens einer Aufwertung des Elektro-Strahls geht das Hinunterziehen deutlich leichter.'},
{id:'eiskoenig',k:'eis',n:'Boss: Ice King',b:'eiskoenig',s:[
'Abstand halten und Feuerbomben (△) werfen.',
'Über die Eisstacheln am Boden mit Doppelsprung hinweg.',
'Heruntergefallene Eiszapfen zerschlagen: Sie füllen deine Edelsteine auf.',
'In der letzten Phase seinem Eisatem ausweichen. Danach ist <b>Volteer</b> frei.']},
{id:'elektrodojo',k:'eis',n:'Dojo: Elektro',s:[
'Mit dem Strahl (□) alle vier Puppen packen und in die Ziele hinter ihnen ziehen.',
'Fliehende Puppen in die Enge treiben.',
'<b>Lichtbogen</b> (△): Er sucht sein Ziel selbst und hält es in der Luft. Hinspringen und mit ○ nachsetzen, bleib also in der Nähe.',
'Zum Schluss die Elektro-Furie (R2) gegen die größeren Puppen.']},

{id:'totems',k:'ebenen',n:'Drei Totems und Kane',g:'totems',s:[
'Über die kleinen Inseln zum Festland. Links über dem Tunneleingang stehen Töpfe mit Edelsteinen.',
'Durch Tunnel und hohlen Baumstamm. Trupps besiegen, dann <b>links</b> mit dem Schwanzhieb den ersten Steinschalter auslösen.',
'Rechts durch den Baumstamm, an der Pfeilfalle links durch den nächsten Stamm. Soldaten besiegen und dort den zweiten Schalter auslösen.',
'Zurück: Dornen zwischen den Pfeilfallen zerschlagen, dann gefahrlos durch. Rechts oben die Erdkanone zerstören, links die Stufen hoch und <b>Kane</b> befreien.',
'Links zwischen den Pfeilfallen den dritten Schalter auslösen und sofort weg. Commander darüber besiegen.',
'Über das niedrigste Totem zum linken und von dort auf den Baumstamm geradeaus.'],
l:['Töpfe über dem Tunneleingang'],
w:'Steinplatten am Boden lösen Pfeile aus. Nicht darauf stehen bleiben.'},
{id:'wippe',k:'ebenen',n:'Wippe und Blattgruben',s:[
'Auf dem Stamm links weiter. <b>Armourdillos</b> rollen auf dich zu: Feuer hilft am schnellsten.',
'Im nächsten Gebiet den Trupp besiegen und beide Schalter auslösen.',
'Auf die Wippe springen, von dort zurück zum Topf. Dann vom linken Ende der Wippe auf den Pfad.',
'Zwei Anführer besiegen, über die Blattgrube, Commander besiegen, über die zweite Grube.']},
{id:'haengebruecken',k:'ebenen',n:'Hängebrücken',s:[
'Den ersten <b>Rubble Brute</b> mit Feuer umwerfen und dann mit ○ oder weiter mit Feuer erledigen.',
'Auf den Brücken Soldaten und Dreadwing mit dem Elektro-Strahl über den Rand ziehen.',
'Zwei weitere Brutes und Armourdillos genauso besiegen.',
'An der zerbrochenen Brücke hinübergleiten und durch die Pfeilfallen ins Innere.']},
{id:'inselkette',k:'ebenen',n:'Grüne Barriere und Inselkette',s:[
'Hinter dir schließt sich eine grüne Barriere. Armourdillos und Soldaten besiegen, dabei nach oben arbeiten, bis der Commander kommt.',
'Dreadwing besiegen und auf die Inseln springen. Soldaten, dann den Commander besiegen.',
'Auf die kleine Plattform und über die <b>intakte</b> Brücke weiter.'],
l:['Abstecher: ein paar Töpfe auf der Insel rechts. Von den hohen Stufenfelsen der Insel davor hinübergleiten'],
t:'Auch hier ist Hinunterziehen mit dem Elektro-Strahl der schnellste Weg.'},
{id:'wasserraeder',k:'ebenen',n:'Die drei Wasserräder',g:'wasserraeder',s:[
'<b>Unten:</b> Schalter rechts, der nächste gleich hinter der Verzierung, der dritte links bei der Erdkanone. Nach dem ersten kommen Armourdillos.',
'Auf eine Schaufel des Rads stellen und hochfahren.',
'<b>Mitte:</b> Erdkanone zerstören, zwei Schalter daneben, der dritte rechts beim Rad. Hochfahren.',
'<b>Oben:</b> Kanone links, Schalter dahinter. Rechts die zweite Kanone mit Schalter, der letzte rechts hinter dem Rad.',
'Am Ende zwei Erdkanonen zerstören, ein Stück den Fluss entlang und die Brutes besiegen. Eine Tür öffnet sich.'],
t:'Alle Schalter löst du mit dem Schwanzhieb aus: ✕ ✕, ○ halten.'},
{id:'eisatem',k:'ebenen',n:'Der Eis-Atem',s:[
'Du bekommst den <b>Eis-Atem</b> (Steuerkreuz unten). Hinunterspringen und die vier Brutes besiegen.',
'Durch die Tür, Soldaten besiegen, links die Stufen hinauf. Erdkanone und Commander oben erledigen.',
'Durch den hohlen Stamm hinunter, dann rechts. Kanone samt Wachen besiegen.',
'Barrikaden unter den schwingenden Stämmen einschlagen, Erdkanone dahinter zerstören, Commander links besiegen.',
'In der großen Senke alle Wellen und den Commander links oben besiegen. Zwei Tore öffnen sich.'],
l:['Eis-Atem'],t:'Beide Tore führen zum selben Ort.'},
{id:'pyramide',k:'ebenen',n:'Pyramide und Steinkugeln',g:'pyramide',s:[
'An der Ecke links, bis du Kane wiedersiehst. Rechts den Anführer, links die Soldaten besiegen, dann geradeaus.',
'Links auf die Plattform, Commander besiegen, über den Stein nach oben.',
'Erdkanone auf der Pyramide zerstören, dann die beiden unten. Zwischen diesen liegen <b>zwei Schalter</b>.',
'Durch die geöffneten Türen die Steinkugeln holen und auf die <b>vier Plätze in den Ecken</b> ziehen.',
'Das Holztor senkt sich. Von der Spitze der Pyramide hinübergleiten.']},
{id:'schiff',k:'ebenen',n:'Überfahrt',s:[
'Über die Inseln hinunter zum großen Schiff gleiten und an Bord gehen. Es legt sofort ab.',
'Auf Elektro wechseln (Steuerkreuz rechts) und jede Welle über die Reling werfen: Soldaten, Anführer, Commander.',
'Nach der letzten Welle an derselben Seite aussteigen, an der du eingestiegen bist.']},
{id:'schwingstaemme',k:'ebenen',n:'Schwingende Stämme',s:[
'Die Plattformen hoch, links die Armourdillos besiegen und links weiter.',
'Dornen zerschlagen. Beim schwingenden Stamm auch die Dornen am Rand, dann kommst du seitlich vorbei.',
'Links halten, am nächsten Stamm vorbei und über die Druckplatten mit den Pfeilfallen <b>springen</b>.',
'Links und rechts je einen Rubble Brute besiegen, dem Pfad folgen, links zu Kane und über die Brücke.'],
t:'Den Schalter geradeaus hinter dem ersten Stamm kannst du auslassen.'},
{id:'steinwaechter',k:'ebenen',n:'Boss: Stone Sentinel',b:'steinwaechter',s:[
'Weit genug wegbleiben, dass seine Faust dich nicht erreicht.',
'Aus der Ferne mit △ angreifen, Feuerbombe oder Lichtbogen.',
'Edelsteinhaufen zum Nachladen nutzen. Alle drei Phasen laufen gleich ab. Danach ist <b>Cyril</b> frei.']},
{id:'eisdojo',k:'ebenen',n:'Dojo: Eis',s:[
'Angreifende Puppen mit □ einfrieren und mit ○ zerschlagen, danach fliehende.',
'<b>Eissplitter</b> (△): L1 halten, dann zielt Spyro von selbst auf die nächste Puppe.',
'Dasselbe in Bewegung, dabei △ gedrückt halten.',
'Kleine Puppen besiegen, bis die Furie voll ist, dann R2 gegen die größeren.']},

{id:'molenhoehle',k:'schmiede',n:'Mole-Yairs Bitte',s:[
'Soldaten besiegen und nach rechts, bis die Feuersperre auf der Rampe verschwindet.',
'Drinnen schwärmen <b>Fire Beetles</b>: Zerstör die Nester an den Wänden, sonst kommen immer neue.',
'Den Commander links mit Feuerbomben treffen, hinübergleiten, Rest besiegen. Mittlere Tür einschlagen: <b>Mole-Yair</b>.',
'Geradeaus hinunter: Nach dem ersten Absatz <b>1 Manweersmall</b> befreien (Kristall zerschlagen).',
'Unten den Sprengstoff links zünden. Rechts im ersten Raum <b>2 weitere</b>.',
'Durch die Tür, links die nächste einschlagen, den vollen Raum räumen. Hinter der Tür gegenüber die <b>letzten 2</b>.'],
l:['5 Manweersmalls'],t:'Der Weg geht erst auf, wenn alle fünf frei sind.'},
{id:'lavagruben',k:'schmiede',n:'Lavagruben',s:[
'Durch den neuen Durchgang. Anführer hinter der ersten Grube mit dem Elektro-Strahl in die Lava ziehen.',
'<b>Magmaworms</b> überstehen Lava. Mit Eis (□) einfrieren, bis sie zerspringen.',
'Trupp am Ausgang besiegen, damit die Feuerwand fällt. Dahinter Käfer und Nester zerstören.',
'Den ersten <b>Buffalo Beetle</b> ebenfalls mit Eis besiegen.',
'Im Raum mit den drehenden Teilen kämpfen oder einfach über sie zum Vorsprung hinten springen.',
'Den Tunnel hinunter. Hier bekommst du den <b>Erd-Atem</b> (Steuerkreuz links).'],
l:['Erd-Atem']},
{id:'torhebel',k:'schmiede',n:'Drei Hebel am großen Tor',g:'torhebel',s:[
'Links zwei Anführer und einen Commander besiegen und dem Weg hinter ihm folgen.',
'<b>Hebel 1:</b> Links die Feuerkanone zerstören, Sprengstoff dahinter zünden, rechts davon die Rampe hoch.',
'<b>Hebel 2:</b> Neben dem großen Tor, bewacht von einem Commander.',
'<b>Hebel 3:</b> Rechts die Rampe hoch, Affen hinunterstoßen.']},
{id:'lorenjagd',k:'schmiede',n:'Lorenjagd',s:[
'Du sitzt in einer Lore. Stick nach vorn beschleunigt, □ und △ schießen gleich stark.',
'Dicht am <b>letzten Wagen</b> bleiben und dauernd schießen. Herabfallende Edelsteine heilen dich.',
'Teilen sich die Gleise, nach rechts lenken und weiterschießen.',
'Ist der Wagen zerstört, ist die Lok <b>Steam</b> hinter dir: Stick nach unten halten und davonfahren.']},
{id:'gleise',k:'schmiede',n:'Gegen den Verkehr',s:[
'An den Edelsteinhaufen vorbei. Buffalo Beetles, Magmaworms und Dreadwings auf dem Steg der Reihe nach mit dem Elektro-Strahl hinunterwerfen.',
'Hoch auf die Gleise und den Loren <b>entgegen</b> laufen. Drüberspringen oder auf die Plattformen am Rand ausweichen.',
'Affen vorher von den Plattformen fegen.',
'Am Ende in den Tunnel, Käfer besiegen, weiter zu <b>Exhumor</b>.'],
l:['Edelsteinhaufen am Anfang']},
{id:'exhumor',k:'schmiede',n:'Fünf Käfige für Exhumor',g:'exhumor',s:[
'Aus dem Tunnel hinunter: Gleich links steht <b>Käfig 1</b>. Daneben die Lunte anzünden.',
'Um das zerstörte Gebäude herum, links <b>Käfig 2</b>.',
'Ein kurzes Stück rechts davon <b>Käfig 3</b>.',
'Weiter außen herum: <b>Käfig 4</b> links und <b>Käfig 5</b> rechts vom Tor. Es öffnet sich.'],
l:['5 Manweersmalls'],
w:'Das Tor fällt hinter dir zu. Hol vorher, was du an Edelsteinen brauchst.'},
{id:'dampfpfad',k:'schmiede',n:'Dampfpfad',s:[
'Drei Soldaten besiegen. Buffalo Beetle und Dreadwing von hinten über den Rand schubsen.',
'Umdrehen und links hinunter, rechts den Dampfstößen ausweichen, links hochspringen.',
'Zwei Plattformen hinab, links hoch, nach rechts, dann nach vorn zum Commander und über den Anführer zum Ausgang.',
'Käfer besiegen, ganz nach unten, Sprengstoff neben den beiden Buffalo Beetles zünden.',
'Durch die rissige Wand am Fuß des Baums.']},
{id:'ringbahn',k:'schmiede',n:'Käferhalle und Ringbahn',s:[
'In der Käferhalle reicht es, zur Tür gegenüber zu laufen. Sie öffnet sich, sobald du davorstehst.',
'Magmaworms besiegen und hinten den Sprengstoff zünden. Rechts die Rampe um die Raummitte hinauf.',
'Über die Gleise, Sprengstoff zünden: <b>2 Manweersmalls</b> an der hinteren Wand. Rechts an der Wand <b>2 weitere</b>.',
'Rechts Sprengstoff zünden, dahinter <b>1</b>. Weiter: <b>1</b> jenseits der Gleise und <b>1</b> rechts beim Sprengstoff samt Anführer.',
'Zurück zum Anfang der Gleise, weiter nach oben, links auf die Plattform und zur Spitze. Commander besiegen, durch die Tür.'],
l:['7 Manweersmalls'],w:'Auf den Gleisen fahren ständig Loren. Vor jedem Überqueren kurz schauen.'},
{id:'steam',k:'schmiede',n:'Boss: Steam',b:'steam',g:'steam',s:[
'In die Mitte der Gleise stellen und warten, bis die Lok auf dich zufährt.',
'Im letzten Moment zur Seite springen. Sie kracht in die Wand.',
'Jetzt mit allem angreifen, was du hast. Dann zurück in die Mitte.',
'Mit jeder Phase wird sie schneller, zuletzt sprühen die Räder Feuer: früher springen.']},
{id:'flucht',k:'schmiede',n:'Flucht vor Cynder',s:[
'Wieder ein Flug auf fester Strecke. <b>Cynder</b> ist hinter dir, also möglichst wenig bremsen.',
'Den Dreadwings ausweichen (Stick zur Seite und ✕) und um die Lavaströme herumfliegen.']},
{id:'erddojo',k:'schmiede',n:'Dojo: Erde',s:[
'Zu Terrador gehen. Erdstoß (□) auf angreifende, dann auf fliehende Puppen.',
'<b>Erdbombe</b> (△): im grünen Kreis bleiben und auf die laufenden Puppen schießen.',
'Bombe werfen und die hochgewirbelten Puppen mit ○ in der Luft treffen.',
'Furie füllen und mit R2 abschließen.']},

{id:'sturmtor',k:'himmel',n:'Das Sturmtor',s:[
'Dem Anführer folgen, Soldaten besiegen und durch das zerbrochene Tor. Kurz dahinter stellst du ihn.',
'Den <b>Electric Leech</b> mit Erde (□) besiegen.',
'Links das Tor einschlagen, Richtung große Türen. Ein Commander sperrt dich in eine violette Barriere: Greif ihn an, während die Soldaten nachkommen.',
'Danach folgen mehrere Wellen mit Anführern, bis die Türen aufgehen.'],
w:'Bleib aus dem Wasser, solange der Leech darin ist.'},
{id:'laserhalle',k:'himmel',n:'Laser und Kristallstufen',s:[
'Anführer geradeaus und links besiegen.',
'Zwischen die Laser stellen, wenn der Strahl am weitesten weg ist, und nach dem Wechsel vorbeigehen. Letzten Anführer besiegen.',
'Im hohen Raum unten aufräumen, dann rechts auf die zweite Ebene und über die Kristallplattform auf die dritte.',
'Gegner hinunterwerfen spart Zeit. Ganz oben tauchen <b>Conduits</b> auf, auch sie lassen sich werfen. Zum Schluss kommt ein Commander.'],
t:'Von der zweiten Ebene musst du bis ganz nach unten werfen. Ein Sturz um nur eine Ebene tötet nicht.'},
{id:'kristallbrutes',k:'himmel',n:'Crystal Brutes',s:[
'Über die Kristallplattformen, zwei Soldaten und den Anführer besiegen, dann links.',
'Links hochspringen: <b>Crystal Brutes</b> mit wiederholten Erdstößen besiegen. Feuer und danach Nahkampf geht auch.',
'Rechts hoch, nach der Szene hinunter, links zu den großen Türen und die Menge besiegen.',
'Links der nächste Commander mit vielen Wellen, bis das Tor seine Energie verliert.',
'Drei weitere Brutes und noch ein Commander. Anführer vom Podest ziehen. Zuletzt kommt ein Dreadwing.']},
{id:'aufzug',k:'himmel',n:'Aufzug und Conduits',s:[
'Durch das Tor auf den Aufzug. Affen mit dem Elektro-Strahl hinunterziehen, sobald sie aufspringen.',
'Im nächsten Raum <b>Conduits</b> mit der Erdbombe hochwirbeln und mit ○ erledigen. Ohne Grün reicht auch Nahkampf.',
'Durchhalten, bis die Kristallplattformen auffahren. Oben zwei Gegner besiegen und hinaus.']},
{id:'sturmplattformen',k:'himmel',n:'Plattformen im Sturm',s:[
'Von Plattform zu Plattform und jeden Anführer hinunterstoßen.',
'Auf der großen Plattform sperrt dich ein Commander ein. Schlag die Soldaten durch die Barriere, bis sie fällt, dann ist er dran.',
'Hinunter: langsam gleiten oder über die kleinen Vorsprünge. Beides führt zum selben Boden.',
'Soldaten und Conduits besiegen, bis die Türen aufgehen. Draußen <b>zuerst die Elektrokanonen</b> neben dem Commander zerstören, dann den Rest.']},
{id:'teslatuerme',k:'himmel',n:'Tesla-Türme',g:'tesla',s:[
'Den Lichtkegeln der Türme ausweichen. Sie treffen auch deine Gegner, also wirf sie hinein.',
'Trupp, zwei Leeches und einen Crystal Brute besiegen. Rechts noch ein Leech.',
'Über den vorherigen Weg springen, Brutes voraus und rechts unten besiegen.',
'Zwischen zwei Reihen Türmen den Commander am Ende besiegen, am besten per Wurf ins Licht. Wellen überstehen, bis die Barriere fällt.',
'Tor einschlagen. Vor der Festung erst die Elektrokanonen beiderseits des Tors, dann die Truppe.'],
t:'Danach folgt sofort ein Boss. Füll Rot und Grün auf, bevor du den letzten Gegner besiegst.'},
{id:'stromkoenig',k:'himmel',n:'Boss: Electric King',b:'stromkoenig',s:[
'Seinem Schwert ausweichen und mit Nahkampf und Atem angreifen. Feuerbomben aus der Ferne gehen ebenfalls gut.',
'Seine Kristallsplitter zerbrechen von selbst und geben Edelsteine.',
'In allen drei Phasen gleich weitermachen.']},
{id:'festungslift',k:'himmel',n:'Der Festungslift',s:[
'Durch die Tür, Commander besiegen und die <b>sechs Kristallpunkte</b> um ihn herum zerschlagen. Auf den Lift.',
'Aufspringende Gegner hinunterwerfen. Nächste Ebene: alle besiegen, Kristalle zerschlagen, weiter.',
'Auf der Ebene danach alles in den Schacht werfen. Springst du selbst hinunter, kommt der Lift dich holen.',
'Noch eine Ebene mit Gegnern und sechs Kristallen. Danach fährst du ungestört nach oben.']},
{id:'cynder',k:'himmel',n:'Boss: Cynder',b:'cynder',s:[
'Erd-Atem wählen (Steuerkreuz links) und sie mit der Erdbombe (△) festhalten.',
'Mit dem Erdstoß (□) weiter angreifen, bis Grün leer ist. Dann Edelsteinhaufen zerschlagen und von vorn.',
'Es gibt nur eine Lebensleiste.']},
{id:'convexity',k:'himmel',n:'Convexity',s:[
'Kaum Gegner, dafür viel springen und gleiten. Zuerst geradeaus über mehrere Plattformen, dann links.',
'Dem Bogen folgen, links hoch und ganz oben rechts auf die <b>große Qualle</b> springen.',
'Links hinunter, nach der größeren Plattform die kleinen hinauf. An der Gabelung <b>links</b> und bis ganz nach oben.',
'Etwas rechts von der kreisenden Cynder auf die Plattformen gleiten, hinunter und an der Qualle vorbei.',
'Den langen geraden Weg hinauf. Bei der letzten Qualle obendrauf springen und links zur Arena.'],
t:'Kurz vor dem Rand abspringen, Doppelsprung am höchsten Punkt, dann ✕ halten zum Gleiten.'},
{id:'finale',k:'himmel',n:'Letzter Kampf',b:'finale',g:'finale',s:[
'<b>Gelb:</b> mit Erd-Atem angreifen.',
'<b>Orange:</b> Cynder umkreist die Arena und spuckt Feuer. Ausweichen, bis sie anhält, dann Erd-Atem.',
'<b>Rot:</b> Du bekommst den <b>Convexity-Atem</b>. Ihrem Strahl ausweichen und einige Male treffen.',
'Leiste leer und Furie voll: <b>R2</b> beendet den Kampf.']}
];
const BOSSE={
eiskoenig:{n:'Ice King',p:['gelb','orange','rot'],m:'Feuerbombe (△) aus der Ferne',v:'Bodenstacheln überspringen, Eisatem in Phase 3 friert dich ein',b:'Taktik in zwei Quellen gleich'},
steinwaechter:{n:'Stone Sentinel',p:['gelb','orange','rot'],m:'Feuerbombe oder Lichtbogen (△) aus der Ferne',v:'Abstand zur Faust',b:'Quellen uneinig: eine nennt Feuer, eine andere Elektro'},
steam:{n:'Steam',p:['gruen','gelb','orange','rot'],m:'Alles, sobald die Lok in der Wand steckt',v:'Erst im letzten Moment springen, in Rot früher',b:'Phasen nur aus einer Quelle'},
stromkoenig:{n:'Electric King',p:['gelb','orange','rot'],m:'Nahkampf und Atem, oder Feuerbomben aus der Ferne',v:'Schwert und Blitze',b:'Quellen uneinig: nah oder fern, beide nennen ihn leicht'},
cynder:{n:'Cynder',p:['gruen'],m:'Erdbombe zum Festhalten, dann Erdstoß',v:'Grün nicht mitten im Angriff ausgehen lassen',b:'Taktik nur aus einer Quelle'},
finale:{n:'Cynder in Convexity',p:['gelb','orange','rot','furie'],m:'Erd-Atem, in Rot Convexity-Atem, am Ende Furie',v:'Feuerrunden in Orange aussitzen',b:'Taktik nur aus einer Quelle'}
};
const ELEMENTE={feuer:{n:'Feuer',k:'Steuerkreuz oben'},elektro:{n:'Elektro',k:'Steuerkreuz rechts'},eis:{n:'Eis',k:'Steuerkreuz unten'},erde:{n:'Erde',k:'Steuerkreuz links'}};
// Aufwertungen in der Reihenfolge der Stufen, Schlüssel fest benannt
const STUFEN=[
{e:'feuer',n:'Feuerstrahl',t:'□',s:[['feuerstrahl-blazing-skies','Blazing Skies','kräftiger'],['feuerstrahl-scorched-earth','Scorched Earth','Gegner brennen'],['feuerstrahl-eternal-inferno','Eternal Inferno','stärkste Form']]},
{e:'feuer',n:'Feuerbombe',t:'△',s:[['feuerbombe-smoke-and-flame','Smoke and Flame','größere Explosion'],['feuerbombe-melting-magma','Melting Magma','mit Splittern'],['feuerbombe-burning-plains','Burning Plains','stärkste Form']]},
{e:'elektro',n:'Elektro-Strahl',t:'□',s:[['elektrostrahl-surging-currents','Surging Currents','wirft Gegner weiter'],['elektrostrahl-slithering-viper','Slithering Viper','mehr Spannung'],['elektrostrahl-icklemar','Icklemar’s Almighty','stärkste Form']]},
{e:'elektro',n:'Lichtbogen',t:'△',s:[['lichtbogen-static-shock','Static Shock','zielt selbst'],['lichtbogen-crackling-silence','Crackling Silence','hält Gegner fest'],['lichtbogen-penagar','Penagar’s Thundering','stärkste Form']]},
{e:'eis',n:'Eisstrahl',t:'□',s:[['eisstrahl-chilled-rapids','Chilled Rapids','friert stärker'],['eisstrahl-midnight-frost','Midnight Frost','trifft Gruppen'],['eisstrahl-bissthalan','Bissthalan’s Hypothermic','stärkste Form']]},
{e:'eis',n:'Eissplitter',t:'△',s:[['eissplitter-cutting-crystal','Cutting Crystal','durchdringt Rüstung'],['eissplitter-biting-tooth','Biting Tooth','prallt von Wänden ab'],['eissplitter-arctic-hail','Arctic Hail','riesige Splitter']]},
{e:'erde',n:'Erdstoß',t:'□',s:[['erdstoss-trembling-cliffs','Trembling Cliffs','stößt zurück'],['erdstoss-quaking-valleys','Quaking Valleys','doppelter Stoß'],['erdstoss-yangdrithis','Yangdrithis’s Shattering','stärkste Form']]},
{e:'erde',n:'Erdbombe',t:'△',s:[['erdbombe-wandering-whirlwind','Wandering Whirlwind','wirbelt hoch'],['erdbombe-whipping-winds','Whipping Winds','stärkerer Wirbel'],['erdbombe-spinning-terror','Spinning Terror','stärkste Form']]}
];
const RETTUNG=[
{o:'molenhoehle',s:[['mole-erster-absatz','Unter dem ersten Absatz'],['mole-paar-rechter-raum','Zwei im ersten Raum rechts'],['mole-paar-hinterer-raum','Zwei hinter dem vollen Raum']]},
{o:'exhumor',s:[['kaefig-tunnel','Links unter dem Tunnel'],['kaefig-hinter-gebaeude','Hinter dem gesprengten Gebäude'],['kaefig-kurz-rechts','Kurz rechts davon'],['kaefig-links-vom-tor','Links vom Tor'],['kaefig-rechts-vom-tor','Rechts vom Tor']]},
{o:'ringbahn',s:[['ring-paar-hintere-wand','Zwei an der hinteren Wand'],['ring-paar-rechte-wand','Zwei an der rechten Wand'],['ring-hinter-sprengstoff','Einer hinter dem Sprengstoff'],['ring-jenseits-der-gleise','Einer jenseits der Gleise'],['ring-beim-anfuehrer','Einer beim Anführer']]}
];
// h: wirksame Mittel (Element oder nah), r: Rat
const GEGNER=[
['Frogweed','sumpfpfad',['nah'],'Einfach zuschlagen, gern mehrere auf einmal.'],
['Bulb Spider','pilzpfad',['nah'],'Hält etwas mehr aus, sonst harmlos.'],
['Growth','pilzpfad',['feuer'],'Mit L1 umkreisen und Abstand halten.'],
['Soldat','schlangenhoehle',['nah','elektro'],'Nahkampf in der Gruppe, am Abgrund hinunterziehen.'],
['Anführer (Leader)','schlangenhoehle',['nah','feuer','elektro'],'Dynamit mit ○ zurückschlagen. Steht er oben: Feuerbombe.'],
['Commander','tempeltunnel',['nah','feuer','elektro'],'Barrieren fallen meist erst, wenn seine Truppe besiegt ist.'],
['Troll','katapult',['feuer'],'Mit Feuer auf Abstand besiegen.'],
['Ogre','elektroturm',['feuer'],'Nach dem ersten Sieg schwebt ein zweiter Körper: sofort Dauerfeuer.'],
['Yak','eiszapfengang',['feuer'],'Langer, ununterbrochener Feuerstrahl.'],
['Dreadwing','dreadwingplatz',['elektro'],'Über den Rand ziehen, er fliegt nicht davon.'],
['Armourdillo','wippe',['feuer'],'Feuer stoppt das Rollen schnell.'],
['Rubble Brute','haengebruecken',['feuer','nah','elektro'],'Mit Feuer umwerfen, dann zuschlagen. Auf Brücken hinunterziehen.'],
['Fire Beetle','molenhoehle',['nah'],'Zuerst die Nester an den Wänden zerstören.'],
['Magmaworm','lavagruben',['eis'],'Lava schadet ihm nicht. Einfrieren, bis er zerspringt.'],
['Buffalo Beetle','lavagruben',['eis','elektro'],'Einfrieren oder über den Rand werfen.'],
['Electric Leech','sturmtor',['erde'],'Nicht ins Wasser gehen.'],
['Conduit','laserhalle',['erde','nah'],'Erdbombe, dann ○ in der Luft. Am Abgrund werfen.'],
['Crystal Brute','kristallbrutes',['erde','feuer','nah'],'Erdstöße wiederholen, oder Feuer und dann Nahkampf.']
];
// Tasten: x o q d l1 r1 r2 st, Großbuchstabe O = halten
const GRIFFE=[
{n:'Luftkombo',f:['x','o','o','o'],w:'Wenn ein Gegner in der Luft ist. Öffnet auch den Schlangenschädel.'},
{n:'Hochschleudern',f:['O'],w:'Wirft einen Gegner in die Luft.'},
{n:'Hochschleudern und nachsetzen',f:['O','x','o','o','o'],w:'Der Grundablauf aus dem ersten Dojo.'},
{n:'Bodenkombo und nachsetzen',f:['o','o','o','o','x','o','o','o'],w:'Vier Schläge heben den Gegner, dann in der Luft weiter.'},
{n:'Schwanzhieb',f:['x','x','O'],w:'Für alle Steinschalter in Tall Plains.'},
{n:'Hornsturz und Rückstoß',f:['x','r1'],w:'Sturz nach unten. Ist ein Gegner in der Luft, schlägst du ihn weg.'},
{n:'Ausweichen',f:['l1','st','x'],w:'Im Spiel L1 dabei gedrückt lassen.'},
{n:'Bombe aus dem Doppelsprung',f:['x','x','d'],w:'Trifft Werfer auf Podesten.'}
];
const QUELLEN=[
['darkSpyro: Walkthrough der Konsolenfassungen','https://www.darkspyro.net/legend/consolewalk/','Hauptquelle für Weg und Bosse, vollständig gelesen'],
['darkSpyro: Console Version','https://www.darkspyro.net/legend/console/','Steuerung, Edelsteine, Aufwertungen'],
['darkSpyro: Cheats','https://www.darkspyro.net/legend/consolecheat/','Tastenfolgen für Playstation 2'],
['Almar’s Guides: Controls (PS2)','https://almarsguides.com/retro/walkthroughs/ps2/games/thelegendofspyroanewbeginning/misc/controls/','Steuerung gegengeprüft'],
['Almar’s Guides: Breath Upgrades','https://almarsguides.com/retro/walkthroughs/ps2/games/thelegendofspyroanewbeginning/misc/lists/breath-upgrades/','Aufwertungen gegengeprüft'],
['Wikipedia: A New Beginning','https://en.wikipedia.org/wiki/The_Legend_of_Spyro:_A_New_Beginning','Ablauf, Reihenfolge der Wächter, Spieldauer'],
['Neoseeker: FAQ von InvaderHera','https://www.neoseeker.com/the-legend-of-spyro-a-new-beginning/faqs/154889-spyro-anb-invaderhera.html','Nur Suchauszüge: Electric King, Anfang der Schmiede'],
['GameFAQs: Guide von SpyroCrashJak (PS2)','https://gamefaqs.gamespot.com/ps2/932605-the-legend-of-spyro-a-new-beginning/faqs/46820','Nur Suchauszüge: vier Statuen'],
['Supercheats: Tipps (PS2)','https://www.supercheats.com/playstation2/thelegendofspyroanewbeginningcheats.htm','Nur Suchauszüge: neuer Durchgang mit Aufwertungen']
];
