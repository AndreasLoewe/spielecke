# Spielecke

Tablet-App für unseren Sohn (4 Jahre) rund um Feuerwehr und Polizei. Alles geht ohne Lesen: große Knöpfe, Tippen und Ziehen, Sprachansagen auf Deutsch.

| Spiel | So geht's |
|---|---|
| **Feuer löschen** | Finger aufs Feuer halten, der Schlauch spritzt dorthin. Jede Runde brennt es an mehr Stellen. |
| **Einsatzfahrt** | Feuerwehr oder Polizei wählen, auf die Straße tippen, das Fahrzeug fährt hin. Blauer Knopf: Blaulicht und Martinshorn, dann fährt es schneller. Ziel ist der leuchtende Einsatzort. |
| **Zahlen-Einsatz** | „Lade drei Helme ein!“ Antippen lädt ein (die Zahl wird mitgezählt), im Auto antippen lädt aus. Grüner Haken prüft. Erst bis 3, nach je drei richtigen Runden bis 5, 7 und 10. |
| **Puzzle** | Teile auf das blasse Bild ziehen, sie rasten ein. Erst 4 Teile, dann 6, dann 9. Vier Bilder im Wechsel. |
| **Fahrzeug-Memory** | Zwei gleiche Karten finden, jede Karte sagt ihren Namen. Erst 4 Karten, dann 6, dann 8. |
| **Drehleiter-Rettung** | Ein Tier sitzt im Hochhaus fest. Schritt für Schritt wie bei der Feuerwehr: Drehleiter zum gelben Platz schieben, beide Stützen runter, Leiter aufrichten, ausfahren, Tier antippen (springt in den Korb), Leiter einfahren. Ein gelber Pfeil zeigt immer, was dran ist. Erst 1 Tier, dann 2, dann 3 (dazwischen Stützen hoch und umparken). |
| **Such-Einsatz** | Wimmelbild: „Wo ist der Teddy?“ oder „Finde drei Hunde!“. Falsch getippt sagt die Stimme, was es ist. Oben steht, was gesucht wird; Antippen der Leiste wiederholt den Auftrag. Wird mit mehr Dingen und mehr Suchaufgaben schwerer. |
| **Sortier-Wache** | Feuerwehr-Sachen (Helm, Schlauch, Hydrant …) zur Feuerwache ziehen, Polizei-Sachen (Mütze, Kelle, Polizeiauto) zur Polizeiwache. Erst 4 Sachen, dann 6, dann 8. |
| **Geschichten** | Bildergeschichten zum Mitmachen: Die Stimme erzählt, David tippt etwas an (es pulsiert), dann passiert etwas und der grüne Pfeil blättert weiter. Figuren blinzeln, atmen, laufen und machen Geräusche, alles lässt sich antippen, dazu Wetter, Effekte und Kamerafahrten, mehrere Aufgaben pro Seite. Neue Geschichten sind Datendateien in `geschichten/` (siehe `geschichten/LIESMICH.md`), bearbeitet im Geschichten-Editor `editor.html`. |

Der orange Knopf oben links führt immer zurück zum Startbild.

## Technik

- [Phaser 4](https://phaser.io) (`lib/phaser.min.js`, MIT-Lizenz), sonst reines HTML und JavaScript, kein Build-Werkzeug.
- Alle Bilder sind SVG im Code (`js/assets.js`, `js/assets2.js`), eigene Bilder für Geschichten liegen in `geschichten/bilder/`, Geräusche werden im Browser erzeugt (`js/audio.js`), Ansagen kommen aus eigenen Aufnahmen (`stimme/`, eingesprochen über `aufnahme.html`) oder, wo keine Aufnahme da ist, aus der Sprachausgabe des Tablets. Keine Werbung, keine Daten nach außen.
- PWA: `manifest.webmanifest` und `sw.js` machen die Seite installierbar (Startbildschirm, Vollbild, quer) und offline nutzbar.
- Der Fortschritt (Schwierigkeit) liegt im Speicher des Tablets (`localStorage`).

| Datei | Zweck |
|---|---|
| `index.html` | Startseite, lädt Phaser und die Spiele |
| `js/ui.js` | Knöpfe, Jubel-Bildschirm, Startmenü |
| `js/fire.js`, `drive.js`, `count.js`, `puzzle.js`, `memory.js`, `ladder.js`, `search.js` | je ein Spiel |
| `js/main.js` | Spiel starten, Service Worker anmelden |
| `sw.js` | Offline-Speicher. **Nach jeder Änderung `VERSION` erhöhen.** |

Einrichtung aufs Tablet: [ANLEITUNG.md](ANLEITUNG.md)

## Lokal ausprobieren

```
cd familienzentrale/spielecke
python -m http.server 8000
```

Dann http://localhost:8000 öffnen. (Direkt als Datei geht es nicht, weil der Browser dann keinen Service Worker erlaubt.)
