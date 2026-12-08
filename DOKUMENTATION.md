# Geografie-Lern-App – Dokumentation (Version 0.2621)

Webbasierte Lern-App für Geografie, Klasse 5 (Gymnasium, Sachsen). Läuft im Browser auf Windows, iPad und iPhone, speichert den Lernstand nur auf dem Gerät. Grundgerüst stammt aus der Englisch-App.

## Dateien
| Datei | Inhalt |
|---|---|
| `index.html` | Seitengerüst und Gestaltung (CSS) |
| `app.js` | Programm: Seiten, Übungen, Karten, Statistik |
| `content.js` | Begriffe, Quizfragen, Lückentexte, Hauptstädte, Auszeichnungen |
| `maps.js` | Karten: Deutschland (16 Länder), Europa, Nord-/Ostsee (alt), Welt |
| `maps-eu.js` | Europakarte: Länderflächen inkl. Inseln (überschreibt `maps.js`) |
| `maps-wk.js` | Weltkarte: Kontinentflächen nach Koordinaten (überschreibt die Flächen aus `maps.js`) |
| `maps-sn.js` | Sachsen-Karte (Städte, Flüsse, Erzgebirge, Fichtelberg, Nachbarn) |
| `maps-de.js` | Deutschland: Flüsse, Gebirge, Seen, Beschriftung |
| `maps-kueste.js` | Nordseeküste und Ostseeküste (ersetzen die alten Karten) |
| `maps-nb.js` | Nachbarländer: Flüsse, Gebirge, Berge, Seen |
| `globus.js` | Globus (Gradnetz, Kontinente, Ozeane) und Übungen dazu |
| `fortschritt-diagramm.js/.css` | Punkte-Diagramm je Monat (auch für andere Apps nutzbar) |
| `sw.js` | Offline-Speicher (Service Worker) |
| `manifest.webmanifest`, Icons, `_headers` | Installation auf dem Startbildschirm |

## Reiter
Start, Kartenlesen, Sachsen, Deutschland, Großlandschaften, Nord- und Ostsee, Europa, Kontinente und Ozeane, Globus, Test, Fortschritt, Meine Fehler, Einstellungen.

Jede Bereichsseite hat Häkchen für Themen und die Buttons Begriffe, Quiz, Lückentexte, Test sowie Karten-Übungen („Karte lernen“, „Auf der Karte antippen“, „Markiertes benennen“).

## Karten
- Bildkarten (`img`) mit unsichtbaren Antippflächen (`r`), Beschriftung nur in der Lernkarte (`lb`), immer sichtbare Zeichen (`x`).
- Region: `n` Name, `d` Pfad, `s` Thema, `h:1` große Treffer-Fläche, `l:1` Linie (Fluss), `hw` Breite der Treffer-Fläche.
- `zm:1` schaltet den Zoom (＋/−) ein, `hw` setzt die Treffer-Breite der Karte.
- Neue Karte einbauen: Bild umfärben (Land `#fefee9`, Wasser `#c6ecff`, Küste `#0978ab`, Grenze `#646464`), Flächen als Pfade, Datei `maps-xyz.js` laden und in `sw.js` eintragen.

## Globus
Orthografische Projektion, Gradnetz genau berechnet. Kontinente sind vereinfachte Umrisse aus Koordinaten (keine Geodaten). Antipp-Ziele: Äquator, Nullmeridian, 180°-Meridian, Pole, Wendekreise, Polarkreise, vier Halbkugeln, sieben Kontinente, fünf Ozeane. Kontinentgrenzen folgen Koordinaten (Ural und Uralfluss, Kaspisches Meer, Kamm des Großen Kaukasus, Bosporus, Suezkanal, Darién-Grenze Panama/Kolumbien; Sinai zählt zu Asien, Neuguinea zu Australien/Ozeanien) und lassen sich mit „Kontinentgrenzen“ einblenden. Ozeane nach IHO-Grenzen (20° O, Kap Hoorn 67,3° W, Polarkreis, 60° S) in `glOcean`.

## Update auf dem Gerät
`sw.js` lädt mit Internet zuerst die neueste Version. Bei jedem Update den Cache-Namen (`geografie-vNN`) erhöhen. Hilft das nicht, die App einmal löschen und neu hinzufügen.

## Bitte noch gegen das Schulbuch prüfen
- Inhalte in `content.js` (Begriffe, Quiz, Lückentexte) sind teils Platzhalter.
- Flüsse, Gebirge und Berge: Lage ist aus Koordinaten errechnet, nicht auf den Kilometer genau.
- Nordseekarte: Borkum fehlt auf dem Kartenbild, Ostfriesische Inseln sind nur als Gruppe antippbar.
- Kartengrundlagen: Sachsen (d-maps.com), Küsten (stepmap.de) – Quellenhinweise beachten.

Copyright by Patrick Uhle
