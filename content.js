/* Geografie – content.js (Platzhalter-Inhalte, bitte prüfen und erweitern)
   Felder: u=Bereich, s=Thema (Häkchen), q=Frage, a=Antwort (Alternativen mit |), e=Erklärung */
const L = (u, s, txt) => txt.split("\n").filter(Boolean).map(l => { const [q, a, e] = l.split("="); return { u, s, q, a, e: e || "" }; });
const CAP = (u, s, pre, txt) => txt.split(";").map(p => { const [q, a] = p.split("="); return { u, s, q: pre + q, a }; });
window.CONTENT = {
  app: { title: "Geografie", child: "Mia", line: "Klasse 5 · Geografie", version: "Version 0.2619", copyright: "Copyright by Patrick Uhle", storageKey: "geografie", speechLang: "de-DE" },
  units: [
    { id: "karte", name: "Kartenlesen", icon: "🧭" }, { id: "sachsen", name: "Sachsen", icon: "🏰" }, { id: "de", name: "Deutschland", icon: "🇩🇪" },
    { id: "land", name: "Großlandschaften", icon: "⛰️" }, { id: "meer", name: "Nord- und Ostsee", icon: "🌊" }, { id: "eu", name: "Europa", icon: "🇪🇺" },
    { id: "kont", name: "Kontinente und Ozeane", icon: "🌍" }, { id: "globus", name: "Globus", icon: "🌐" }
  ],
  terms: [].concat(
    L("karte", "Himmelsrichtungen", "Gegenteil von Norden=Süden\nGegenteil von Osten=Westen\nGegenteil von Nordosten=Südwesten\nIn welcher Himmelsrichtung geht die Sonne auf?=Osten\nWelches Gerät zeigt die Himmelsrichtungen?=Kompass"),
    L("karte", "Kartenzeichen", "Was erklärt die Zeichen auf einer Karte?=Legende\nWas zeigt der Maßstab?=Verkleinerung|Wie stark die Wirklichkeit verkleinert ist\nMaßstab 1:100 000: 1 cm auf der Karte sind wie viele km?=1\nWas bedeuten blaue Flächen auf Karten?=Wasser|Gewässer"),
    L("sachsen", "Städte", "Landeshauptstadt von Sachsen=Dresden\nGrößte Stadt in Sachsen=Leipzig\nStadt in Sachsen, früher Karl-Marx-Stadt=Chemnitz\nStadt an der Neiße an der Grenze zu Polen=Görlitz"),
    L("sachsen", "Flüsse und Berge", "Welcher große Fluss fließt durch Dresden?=Elbe\nHöchster Berg Sachsens=Fichtelberg\nGebirge an der Grenze zu Tschechien=Erzgebirge\nGebirge bei Bad Schandau=Elbsandsteingebirge"),
    L("sachsen", "Nachbarn", "Sachsen grenzt an Polen und welches weitere Land?=Tschechien\nWelches Bundesland liegt westlich von Sachsen (Erfurt)?=Thüringen"),
    CAP("de", "Hauptstädte", "Hauptstadt von ", "Baden-Württemberg=Stuttgart;Bayern=München;Brandenburg=Potsdam;Hessen=Wiesbaden;Mecklenburg-Vorpommern=Schwerin;Niedersachsen=Hannover;Nordrhein-Westfalen=Düsseldorf;Rheinland-Pfalz=Mainz;Saarland=Saarbrücken;Sachsen=Dresden;Sachsen-Anhalt=Magdeburg;Schleswig-Holstein=Kiel;Thüringen=Erfurt"),
    L("de", "Hauptstadt", "Hauptstadt von Deutschland=Berlin\nWie viele Bundesländer hat Deutschland?=16\nWelche drei Bundesländer sind Stadtstaaten?=Berlin, Hamburg, Bremen"),
    L("de", "Flüsse", "Welcher Fluss fließt durch Köln?=Rhein\nWelcher Fluss fließt durch Hamburg?=Elbe\nWelcher Fluss fließt durch Frankfurt am Main?=Main\nWelcher Fluss fließt durch Berlin?=Spree\nWelcher Fluss bildet mit der Neiße die Grenze zu Polen?=Oder\nWelcher Fluss mündet ins Schwarze Meer?=Donau\nWelcher Fluss fließt durch Bremen?=Weser"),
    L("de", "Gebirge und Seen", "Höchster Berg Deutschlands=Zugspitze\nHöchster Berg im Harz=Brocken\nHöchster Berg im Schwarzwald=Feldberg\nGrößter See Deutschlands, der ganz in Deutschland liegt=Müritz\nGrößter See an der Grenze zu Österreich und der Schweiz=Bodensee\nSee in Bayern, das „Bayerische Meer“=Chiemsee"),
    L("de", "Nachbarländer", "Land nördlich von Deutschland=Dänemark\nLand östlich von Deutschland (Warschau)=Polen\nLand südöstlich von Deutschland (Prag)=Tschechien\nLand südlich von Deutschland (Wien)=Österreich\nLand südlich von Deutschland (Bern)=Schweiz\nLand westlich von Deutschland (Paris)=Frankreich\nLand westlich von Deutschland (Amsterdam)=Niederlande\nLand westlich von Deutschland (Brüssel)=Belgien\nLand westlich von Deutschland (Luxemburg)=Luxemburg|Luxemburg"),
    L("land", "Großlandschaften", "Wie heißt die Großlandschaft im Norden Deutschlands?=Norddeutsches Tiefland\nWie heißt die Großlandschaft in der Mitte Deutschlands?=Mittelgebirge|Mittelgebirgsland\nWie heißt die Landschaft zwischen Donau und Alpen?=Alpenvorland\nWie heißt das höchste Gebirge im Süden?=Alpen"),
    L("meer", "Meere und Inseln", "Welches Meer liegt im Norden Deutschlands im Westen?=Nordsee\nWelches Meer liegt im Nordosten Deutschlands?=Ostsee\nGrößte deutsche Insel=Rügen\nWelche Insel liegt in der Nordsee (Nordfriesland)?=Sylt\nWelche Ostsee-Insel liegt bei Polen?=Usedom\nWas verbindet Nordsee und Ostsee?=Nord-Ostsee-Kanal\nWie heißt der Wechsel von Ebbe und Flut?=Gezeiten"),
    CAP("eu", "Hauptstädte Westeuropa", "Hauptstadt von ", "Frankreich=Paris;Spanien=Madrid;Portugal=Lissabon;Großbritannien=London;Irland=Dublin;Belgien=Brüssel;Niederlande=Amsterdam;Luxemburg=Luxemburg;Österreich=Wien;Schweiz=Bern;Deutschland=Berlin"),
    CAP("eu", "Hauptstädte Nordeuropa", "Hauptstadt von ", "Island=Reykjavik|Reykjavík;Norwegen=Oslo;Schweden=Stockholm;Finnland=Helsinki;Dänemark=Kopenhagen"),
    CAP("eu", "Hauptstädte Südeuropa", "Hauptstadt von ", "Italien=Rom;Griechenland=Athen;Zypern=Nikosia|Lefkosia"),
    CAP("eu", "Hauptstädte Südosteuropa", "Hauptstadt von ", "Slowenien=Ljubljana;Kroatien=Zagreb;Bosnien und Herzegowina=Sarajevo|Sarajewo;Serbien=Belgrad;Montenegro=Podgorica;Kosovo=Pristina|Priština;Albanien=Tirana;Nordmazedonien=Skopje;Türkei=Ankara"),
    CAP("eu", "Hauptstädte Osteuropa", "Hauptstadt von ", "Polen=Warschau;Tschechien=Prag;Slowakei=Bratislava;Ungarn=Budapest;Rumänien=Bukarest;Bulgarien=Sofia;Ukraine=Kiew;Litauen=Vilnius;Lettland=Riga;Estland=Tallinn;Belarus=Minsk;Moldau=Chisinau|Chișinău|Kischinau;Russland=Moskau"),
    L("eu", "Flüsse Europas", "Längster Fluss Europas=Wolga\nFluss durch Paris=Seine\nFluss durch London=Themse\nFluss durch Wien und Budapest=Donau"),
    L("kont", "Kontinente", "Wie viele Kontinente gibt es?=7\nGrößter Kontinent=Asien\nKontinent, auf dem Deutschland liegt=Europa\nKontinent am Südpol=Antarktis"),
    L("kont", "Ozeane", "Größter Ozean=Pazifik|Pazifischer Ozean\nOzean zwischen Europa und Amerika=Atlantik|Atlantischer Ozean\nOzean vor Indien=Indischer Ozean"),
    L("globus", "Gradnetz", "Wie heißt der Breitenkreis bei 0 Grad?=Äquator\nDer Nullmeridian verläuft durch welchen Stadtteil von London?=Greenwich\nHalbkugel nördlich des Äquators=Nordhalbkugel\nHalbkugel südlich des Äquators=Südhalbkugel\nWie heißen die Linien von Pol zu Pol?=Längenkreise|Meridiane")
  ),
  quiz: [
    { u: "de", s: "Nachbarländer", topic: "Deutschland", q: "Wie viele Nachbarländer hat Deutschland?", a: "9", wrong: ["7", "8", "10"], e: "Dänemark, Polen, Tschechien, Österreich, Schweiz, Frankreich, Luxemburg, Belgien, Niederlande." },
    { u: "de", s: "Flüsse", topic: "Deutschland", q: "Welcher Fluss ist der Rhein-Nebenfluss in Frankfurt?", a: "Main", wrong: ["Elbe", "Oder", "Weser"], e: "" },
    { u: "sachsen", s: "Städte", topic: "Sachsen: Städte", q: "Wie heißt die Landeshauptstadt von Sachsen?", a: "Dresden", wrong: ["Leipzig", "Chemnitz", "Görlitz"], e: "" },
    { u: "kont", s: "Kontinente", topic: "Kontinente", q: "Auf welchem Kontinent liegt Brasilien?", a: "Südamerika", wrong: ["Afrika", "Asien", "Nordamerika"], e: "" },
    { u: "globus", s: "Gradnetz", topic: "Globus", q: "Wie heißt der Kreis, der die Erde in Nord und Süd teilt?", a: "Äquator", wrong: ["Nullmeridian", "Wendekreis", "Polarkreis"], e: "" },
    { u: "karte", s: "Kartenzeichen", topic: "Kartenlesen", q: "Wo steht, was die Zeichen auf der Karte bedeuten?", a: "In der Legende", wrong: ["Im Maßstab", "Im Titel", "Im Netz"], e: "" }
  ],
  fill: [
    { u: "sachsen", s: "Flüsse und Berge", q: "Durch Dresden fließt die ___.", a: "Elbe", e: "" },
    { u: "de", s: "Hauptstadt", q: "Die Hauptstadt von Deutschland heißt ___.", a: "Berlin", e: "" },
    { u: "meer", s: "Meere und Inseln", q: "Die größte deutsche Insel heißt ___.", a: "Rügen", e: "" },
    { u: "globus", s: "Gradnetz", q: "Der Nullmeridian verläuft durch ___.", a: "Greenwich", e: "" },
    { u: "karte", s: "Himmelsrichtungen", q: "Die Sonne geht im ___ auf.", a: "Osten", e: "" }
  ]
};

CONTENT.caps = { bw: "Stuttgart", by: "München", be: "Berlin", bb: "Potsdam", hb: "Bremen", hh: "Hamburg", he: "Wiesbaden", mv: "Schwerin", ni: "Hannover", nw: "Düsseldorf", rp: "Mainz", sl: "Saarbrücken", sn: "Dresden", st: "Magdeburg", sh: "Kiel", th: "Erfurt" };
CONTENT.terms = CONTENT.terms.filter(x => x.u != "land" && x.u != "karte").concat(
  L("land", "Großlandschaften", `Wie viele Großlandschaften werden in Deutschland unterschieden?=5
Welche Großlandschaft ist flach und liegt an Nord- und Ostsee?=Norddeutsches Tiefland
Welche Großlandschaft liegt zwischen Tiefland und Süddeutschland (mit Harz, Erzgebirge)?=Mittelgebirge|Mittelgebirgsland|Mittelgebirgsschwelle
Welche Großlandschaft liegt im Südwesten und Süden (mit Schwäbischer Alb)?=Schichtstufenland|Südwestdeutsches Schichtstufenland
Welche Großlandschaft liegt zwischen Donau und Alpen?=Alpenvorland
Welche Großlandschaft ist die höchste und liegt ganz im Süden?=Alpen
Zu welcher Großlandschaft gehört die Lüneburger Heide?=Norddeutsches Tiefland
Zu welcher Großlandschaft gehört die Mecklenburgische Seenplatte?=Norddeutsches Tiefland
Zu welcher Großlandschaft gehört der Harz?=Mittelgebirge|Mittelgebirgsland|Mittelgebirgsschwelle
Zu welcher Großlandschaft gehört das Erzgebirge?=Mittelgebirge|Mittelgebirgsland|Mittelgebirgsschwelle
Zu welcher Großlandschaft gehört der Schwarzwald?=Schichtstufenland|Südwestdeutsches Schichtstufenland|Mittelgebirge
Zu welcher Großlandschaft gehört die Schwäbische Alb?=Schichtstufenland|Südwestdeutsches Schichtstufenland
Zu welcher Großlandschaft gehört der Bodensee?=Alpenvorland
Zu welcher Großlandschaft gehört die Zugspitze?=Alpen`),
  L("karte", "Himmelsrichtungen", `Gegenteil von Norden=Süden
Gegenteil von Osten=Westen
Gegenteil von Nordosten=Südwesten
Welche Richtung liegt zwischen Norden und Osten?=Nordosten
Welche Richtung liegt zwischen Süden und Westen?=Südwesten
In welcher Himmelsrichtung geht die Sonne auf?=Osten
In welcher Himmelsrichtung geht die Sonne unter?=Westen
Wie viele Hauptrichtungen gibt es?=4
Welches Gerät zeigt die Himmelsrichtungen?=Kompass
Wie heißt der Stern mit allen Himmelsrichtungen?=Windrose
Wo ist Norden auf den meisten Karten?=Oben`),
  L("karte", "Kartenzeichen", `Was erklärt die Zeichen auf einer Karte?=Legende
Was zeigt der Maßstab?=Verkleinerung|Wie stark die Wirklichkeit verkleinert ist
Maßstab 1:100 000: 1 cm auf der Karte sind wie viele km?=1
Maßstab 1:100 000: 2 cm auf der Karte sind wie viele km?=2
Maßstab 1:50 000: 1 cm auf der Karte sind wie viele Meter?=500
Was bedeuten blaue Flächen auf Karten?=Wasser|Gewässer
Welche Farbe haben Tiefländer oft auf Karten?=Grün
Welche Farbe haben hohe Gebirge oft auf Karten?=Braun
Wie heißen Linien, die Orte gleicher Höhe verbinden?=Höhenlinien`),
  L("karte", "Kartenarten", `Karte mit Ländergrenzen und Städten=Politische Karte
Karte mit Gebirgen, Flüssen und Tiefländern=Physische Karte
Wie heißt eine Sammlung von Karten?=Atlas
Wie nennt man die Höhe über dem Meer?=Höhe über dem Meeresspiegel|Meereshöhe`)
);
CONTENT.quiz.push(
  { u: "land", s: "Großlandschaften", topic: "Großlandschaften", q: "Welche Großlandschaft liegt ganz im Norden?", a: "Norddeutsches Tiefland", wrong: ["Alpen", "Alpenvorland", "Schichtstufenland"], e: "" },
  { u: "land", s: "Großlandschaften", topic: "Großlandschaften", q: "Zu welcher Großlandschaft gehört der Harz?", a: "Mittelgebirge", wrong: ["Alpen", "Norddeutsches Tiefland", "Alpenvorland"], e: "" },
  { u: "land", s: "Großlandschaften", topic: "Großlandschaften", q: "Welche Großlandschaft ist die höchste?", a: "Alpen", wrong: ["Mittelgebirge", "Alpenvorland", "Schichtstufenland"], e: "" },
  { u: "karte", s: "Kartenzeichen", topic: "Kartenlesen", q: "Welche Karte zeigt vor allem Gebirge und Flüsse?", a: "Physische Karte", wrong: ["Politische Karte", "Wetterkarte", "Stadtplan"], e: "" },
  { u: "karte", s: "Himmelsrichtungen", topic: "Kartenlesen", q: "Welche Richtung liegt zwischen Süden und Osten?", a: "Südosten", wrong: ["Nordosten", "Südwesten", "Nordwesten"], e: "" },
  { u: "karte", s: "Kartenzeichen", topic: "Kartenlesen", q: "Maßstab 1:100 000 – 3 cm auf der Karte sind …", a: "3 km", wrong: ["300 m", "30 km", "300 km"], e: "1 cm = 100 000 cm = 1 km" }
);
CONTENT.fill.push(
  { u: "karte", s: "Kartenzeichen", q: "Die Zeichen auf einer Karte werden in der ___ erklärt.", a: "Legende", e: "" },
  { u: "karte", s: "Kartenzeichen", q: "Der ___ sagt, wie stark die Wirklichkeit verkleinert ist.", a: "Maßstab", e: "" },
  { u: "karte", s: "Himmelsrichtungen", q: "Gegenüber von Norden liegt der ___.", a: "Süden", e: "" },
  { u: "land", s: "Großlandschaften", q: "Südlich des Tieflands liegt das ___.", a: "Mittelgebirge|Mittelgebirgsland", e: "" },
  { u: "land", s: "Großlandschaften", q: "Die höchste Großlandschaft Deutschlands sind die ___.", a: "Alpen", e: "" }
);

CONTENT.quiz.push(
  { u: "kont", s: "Kontinente", topic: "Kontinente", q: "Auf welchem Kontinent liegt Ägypten?", a: "Afrika", wrong: ["Asien", "Europa", "Südamerika"], e: "" },
  { u: "kont", s: "Kontinente", topic: "Kontinente", q: "Welcher Kontinent liegt zwischen Atlantik und Pazifik im Westen?", a: "Amerika", wrong: ["Asien", "Afrika", "Europa"], e: "Nord- und Südamerika." },
  { u: "kont", s: "Ozeane", topic: "Ozeane", q: "Welcher Ozean liegt zwischen Afrika und Australien?", a: "Indischer Ozean", wrong: ["Atlantischer Ozean", "Pazifischer Ozean", "Arktischer Ozean"], e: "" }
);

/* ---------- Sachsen: Erweiterung (Version 0.2619) ---------- */
(function () {
  const Q = (s, topic, q, a, wrong, e) => ({ u: "sachsen", s, topic, q, a, wrong, e: e || "" });
  const T1 = "Sachsen: Städte", T2 = "Sachsen: Flüsse und Berge", T3 = "Sachsen: Nachbarn";
  CONTENT.quiz.push(
    Q("Städte", T1, "Welche Stadt ist die größte Stadt Sachsens?", "Leipzig", ["Dresden", "Chemnitz", "Zwickau"], "Leipzig hat mehr als 600 000 Einwohner. Dresden ist die Landeshauptstadt."),
    Q("Städte", T1, "Welche Stadt hieß früher Karl-Marx-Stadt?", "Chemnitz", ["Zwickau", "Plauen", "Görlitz"]),
    Q("Städte", T1, "Welche Stadt ist die östlichste Stadt Deutschlands?", "Görlitz", ["Zittau", "Bautzen", "Pirna"]),
    Q("Städte", T1, "Welche Stadt liegt im Vogtland?", "Plauen", ["Freiberg", "Riesa", "Pirna"]),
    Q("Städte", T1, "Welche Stadt ist für ihr Porzellan bekannt?", "Meißen", ["Pirna", "Riesa", "Freital"]),
    Q("Städte", T1, "Pirna wird „Tor zu welchem Gebirge“ genannt?", "Elbsandsteingebirge", ["Erzgebirge", "Zittauer Gebirge", "Harz"], "Das Elbsandsteingebirge heißt auch Sächsische Schweiz."),
    Q("Städte", T1, "Welche Stadt ist durch den Silberbergbau bekannt?", "Freiberg", ["Plauen", "Meißen", "Görlitz"]),
    Q("Städte", T1, "In welcher Stadt stehen Frauenkirche und Zwinger?", "Dresden", ["Leipzig", "Chemnitz", "Bautzen"]),
    Q("Städte", T1, "Welche Stadt wird Messestadt genannt?", "Leipzig", ["Dresden", "Plauen", "Riesa"]),
    Q("Städte", T1, "In welcher Stadt wurde das Auto Trabant gebaut?", "Zwickau", ["Chemnitz", "Dresden", "Leipzig"]),
    Q("Städte", T1, "Welche Stadt in der Oberlausitz ist das Zentrum der Sorben?", "Bautzen", ["Görlitz", "Zittau", "Hoyerswerda"]),
    Q("Flüsse und Berge", T2, "Wie heißt der höchste Berg Sachsens?", "Fichtelberg", ["Brocken", "Zugspitze", "Lausche"]),
    Q("Flüsse und Berge", T2, "Wie hoch ist der Fichtelberg ungefähr?", "1215 m", ["615 m", "1815 m", "2962 m"], "Die Zugspitze ist mit 2962 m der höchste Berg Deutschlands."),
    Q("Flüsse und Berge", T2, "Welcher Fluss fließt durch Dresden?", "Elbe", ["Mulde", "Spree", "Neiße"]),
    Q("Flüsse und Berge", T2, "Welcher Fluss bildet die Grenze zwischen Sachsen und Polen?", "Neiße", ["Elbe", "Spree", "Mulde"]),
    Q("Flüsse und Berge", T2, "In welches Meer mündet die Elbe?", "Nordsee", ["Ostsee", "Schwarzes Meer", "Mittelmeer"]),
    Q("Flüsse und Berge", T2, "Welcher Fluss fließt durch Bautzen?", "Spree", ["Elbe", "Mulde", "Weiße Elster"], "Die Spree fließt später auch durch Berlin."),
    Q("Flüsse und Berge", T2, "Welcher Fluss fließt durch Plauen?", "Weiße Elster", ["Mulde", "Neiße", "Spree"]),
    Q("Flüsse und Berge", T2, "Welcher Fluss fließt durch Zwickau?", "Mulde", ["Elbe", "Spree", "Neiße"], "Genauer: die Zwickauer Mulde."),
    Q("Flüsse und Berge", T2, "Wo liegt das Erzgebirge?", "Im Süden an der Grenze zu Tschechien", ["Im Norden an der Grenze zu Brandenburg", "Im Westen an der Grenze zu Thüringen", "Im Osten an der Grenze zu Polen"]),
    Q("Flüsse und Berge", T2, "Warum heißt das Erzgebirge so?", "Dort wurden früher Erze wie Silber abgebaut", ["Dort wurden früher Kohlen gefördert", "Dort wachsen besonders viele Eichen", "Dort wurden die ersten Autos gebaut"]),
    Q("Flüsse und Berge", T2, "Welcher Felsen im Elbsandsteingebirge ist ein berühmter Aussichtspunkt?", "Bastei", ["Brocken", "Fichtelberg", "Lausche"]),
    Q("Flüsse und Berge", T2, "Welches Gebirge liegt bei Bad Schandau und Königstein?", "Elbsandsteingebirge", ["Erzgebirge", "Zittauer Gebirge", "Harz"]),
    Q("Flüsse und Berge", T2, "Wie ist die Landschaft im Norden Sachsens?", "Flaches Tiefland", ["Hochgebirge", "Mittelgebirge", "Küste"]),
    Q("Nachbarn", T3, "Wie viele Nachbarn hat Sachsen (Bundesländer und Staaten zusammen)?", "6", ["4", "5", "7"], "Brandenburg, Sachsen-Anhalt, Thüringen, Bayern, Tschechien und Polen."),
    Q("Nachbarn", T3, "Welches Bundesland grenzt NICHT an Sachsen?", "Mecklenburg-Vorpommern", ["Bayern", "Thüringen", "Brandenburg"]),
    Q("Nachbarn", T3, "An welches Land grenzt Sachsen im Osten?", "Polen", ["Tschechien", "Österreich", "Slowakei"]),
    Q("Nachbarn", T3, "An welches Land grenzt Sachsen im Süden?", "Tschechien", ["Polen", "Österreich", "Schweiz"]),
    Q("Nachbarn", T3, "Welches Bundesland liegt westlich von Sachsen (Hauptstadt Erfurt)?", "Thüringen", ["Bayern", "Hessen", "Sachsen-Anhalt"])
  );
  const F = (s, q, a, e) => ({ u: "sachsen", s, q, a, e: e || "" });
  CONTENT.fill.push(
    F("Städte", "Die Landeshauptstadt von Sachsen heißt ___.", "Dresden"),
    F("Städte", "Die größte Stadt Sachsens heißt ___.", "Leipzig"),
    F("Städte", "Pirna ist das Tor zur Sächsischen ___.", "Schweiz"),
    F("Städte", "Plauen liegt im ___.", "Vogtland"),
    F("Städte", "Die Stadt ___ ist bekannt für ihr Porzellan.", "Meißen"),
    F("Flüsse und Berge", "Der höchste Berg Sachsens heißt ___.", "Fichtelberg"),
    F("Flüsse und Berge", "Das Gebirge an der Grenze zu Tschechien heißt ___.", "Erzgebirge"),
    F("Flüsse und Berge", "Die ___ bildet die Grenze zwischen Sachsen und Polen.", "Neiße|Lausitzer Neiße"),
    F("Flüsse und Berge", "Die Spree fließt durch Bautzen und später durch die Hauptstadt ___.", "Berlin"),
    F("Flüsse und Berge", "Die Stadt Görlitz liegt an der ___.", "Neiße|Lausitzer Neiße"),
    F("Nachbarn", "Sachsen grenzt im Osten an ___.", "Polen"),
    F("Nachbarn", "Sachsen grenzt im Süden an ___.", "Tschechien"),
    F("Nachbarn", "Das Bundesland nördlich von Sachsen heißt ___.", "Brandenburg", "Die Hauptstadt ist Potsdam.")
  );
  CONTENT.terms.push(...L("sachsen", "Städte", "Stadt im Vogtland=Plauen\nStadt, die für Porzellan bekannt ist=Meißen\nStadt mit Frauenkirche und Zwinger=Dresden\nÖstlichste Stadt Deutschlands=Görlitz\nBergstadt, bekannt für den Silberbergbau=Freiberg\nStadt, in der früher der Trabant gebaut wurde=Zwickau\nStadt der Sorben in der Oberlausitz=Bautzen"),
    ...L("sachsen", "Flüsse und Berge", "Fluss an der Grenze zu Polen=Neiße|Lausitzer Neiße\nFluss durch Bautzen=Spree\nFluss durch Plauen=Weiße Elster\nFluss durch Zwickau=Mulde|Zwickauer Mulde\nFluss durch Hoyerswerda=Schwarze Elster\nHöhe des Fichtelbergs in Metern=1215\nGebirge, in dem früher Silber abgebaut wurde=Erzgebirge"),
    ...L("sachsen", "Nachbarn", "Welches Bundesland liegt nördlich von Sachsen (Potsdam)?=Brandenburg\nWelches Bundesland liegt nordwestlich von Sachsen (Magdeburg)?=Sachsen-Anhalt\nWelches Bundesland liegt im Südwesten von Sachsen (München)?=Bayern"));
})();

/* ---------- Globus: Erweiterung (Gradnetz) ---------- */
(function () {
  const Q = (q, a, wrong, e) => ({ u: "globus", s: "Gradnetz", topic: "Globus", q, a, wrong, e: e || "" });
  CONTENT.quiz.push(
    Q("Bei wie viel Grad liegt der Äquator?", "0°", ["23,5°", "66,5°", "90°"]),
    Q("Wie heißen die Linien, die von Pol zu Pol verlaufen?", "Längenkreise (Meridiane)", ["Breitenkreise", "Wendekreise", "Polarkreise"]),
    Q("Wie heißen die Linien, die parallel zum Äquator verlaufen?", "Breitenkreise", ["Längenkreise", "Meridiane", "Nullmeridiane"]),
    Q("Welche Halbkugel liegt nördlich des Äquators?", "Nordhalbkugel", ["Südhalbkugel", "Osthalbkugel", "Westhalbkugel"]),
    Q("Durch welchen Stadtteil von London verläuft der Nullmeridian?", "Greenwich", ["Westminster", "Camden", "Kensington"]),
    Q("Der Nullmeridian teilt die Erde in welche zwei Halbkugeln?", "Ost- und Westhalbkugel", ["Nord- und Südhalbkugel", "Land- und Wasserhalbkugel", "Tag- und Nachthalbkugel"]),
    Q("Wo laufen alle Längenkreise zusammen?", "An den Polen", ["Am Äquator", "Am Nullmeridian", "An den Wendekreisen"]),
    Q("Welche Breite hat der Nordpol?", "90° Nord", ["0°", "23,5° Nord", "66,5° Nord"]),
    Q("Wie weit sind die Wendekreise ungefähr vom Äquator entfernt?", "Etwa 23,5° (nördlich und südlich)", ["Etwa 10°", "Etwa 45°", "Etwa 66,5°"]),
    Q("Bei etwa wie viel Grad liegen die Polarkreise?", "Etwa 66,5° (Nord und Süd)", ["Etwa 23,5°", "Etwa 45°", "Etwa 90°"]),
    Q("Welcher Wendekreis liegt auf der Nordhalbkugel?", "Wendekreis des Krebses", ["Wendekreis des Steinbocks", "Nördlicher Polarkreis", "Äquator"]),
    Q("Welcher Meridian liegt dem Nullmeridian genau gegenüber?", "Der 180°-Meridian", ["Der 90°-Meridian", "Der Äquator", "Der Wendekreis"]),
    Q("Wie viele Längenkreise gibt es, wenn man jeden Grad zählt?", "360", ["90", "180", "720"])
  );
  CONTENT.fill.push(
    { u: "globus", s: "Gradnetz", q: "Der Äquator liegt bei ___ Grad Breite.", a: "0", e: "" },
    { u: "globus", s: "Gradnetz", q: "Die Linien von Pol zu Pol heißen ___.", a: "Längenkreise|Meridiane", e: "" },
    { u: "globus", s: "Gradnetz", q: "Die Linien parallel zum Äquator heißen ___.", a: "Breitenkreise", e: "" },
    { u: "globus", s: "Gradnetz", q: "Nördlich des Äquators liegt die ___.", a: "Nordhalbkugel", e: "" },
    { u: "globus", s: "Gradnetz", q: "Am ___ laufen alle Längenkreise zusammen.", a: "Pol|Nordpol|Südpol|Pole", e: "" },
    { u: "globus", s: "Gradnetz", q: "Der Wendekreis des ___ liegt auf der Nordhalbkugel.", a: "Krebses", e: "" }
  );
  CONTENT.terms.push(...L("globus", "Gradnetz", "Welcher Breitenkreis liegt bei 90° Nord?=Nordpol\nWie heißt der Breitenkreis bei 23,5° Nord?=Wendekreis des Krebses\nWie heißt der Breitenkreis bei 23,5° Süd?=Wendekreis des Steinbocks\nWie heißt der Kreis bei etwa 66,5° Nord?=Nördlicher Polarkreis\nWie heißt der Meridian bei 180°?=Gegenmeridian|180°-Meridian\nHalbkugel östlich des Nullmeridians=Osthalbkugel\nHalbkugel westlich des Nullmeridians=Westhalbkugel"));
})();

/* Auszeichnungen für das Fortschritts-Diagramm (Geografie) */
FD.cfg.awards = [[100, "Anfänger", "🌱"], [500, "Entdecker", "🧭"], [1000, "Landkarten-Held", "🗺️"], [5000, "Weltenbummler", "🌍"], [10000, "Experte", "🏆"]];
