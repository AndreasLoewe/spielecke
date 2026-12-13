# Spielecke – Anleitung

## 1. Online stellen (einmalig)

Die Spielecke liegt als eigenes Repository **spielecke** auf GitHub und wird über **GitHub Pages** kostenlos veröffentlicht. Das Repository enthält nur die Spiele, keine Familiendaten.

1. Auf GitHub das Repository **spielecke** öffnen → **Settings → General** → ganz unten **Change visibility → Public**. (GitHub Pages ist bei privaten Repositories nur mit bezahltem Konto möglich.)
2. **Settings → Pages** → *Source:* **Deploy from a branch** → *Branch:* **main**, Ordner **/ (root)** → **Save**.
3. Nach ein bis zwei Minuten läuft die Spielecke unter **https://andreasloewe.github.io/spielecke/**.

## 2. Aufs Tablet holen

1. Die Adresse auf dem Tablet öffnen, am besten mit WLAN. Beim ersten Öffnen speichert das Tablet alle Dateien, danach geht es auch offline.
2. Zum Startbildschirm hinzufügen:
   - **iPad (Safari):** Teilen-Knopf → **Zum Home-Bildschirm**.
   - **Android (Chrome):** Menü ⋮ → **App installieren** oder **Zum Startbildschirm hinzufügen**.
3. Ab jetzt startet die Spielecke vom Symbol mit dem Feuerwehrauto im Vollbild, quer.
4. Ton: Lautstärke am Tablet aufdrehen und den Stumm-Schalter prüfen. Beim iPad startet der Ton erst nach dem ersten Antippen.

**Tipp für Kinderhände:** Damit er nicht aus der App herauswischt, hilft am iPad der **Geführte Zugriff** (Einstellungen → Bedienungshilfen → Geführter Zugriff) und bei Android das **Bildschirm anpinnen** (Einstellungen → Sicherheit).

## 3. Sprachansagen

Die Spiele sagen an, was zu tun ist. Gibt es für einen Satz eine eigene Aufnahme (Ordner `stimme/`), wird sie abgespielt, sonst spricht die deutsche Stimme des Tablets. Fehlt die Tablet-Stimme:
- **iPad:** Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Deutsch, eine Stimme laden.
- **Android:** Einstellungen → Sprachausgabe (Text-in-Sprache) → Google-Sprachausgabe, Deutsch installieren.

### Ansagen selbst einsprechen

1. Am Handy **https://andreasloewe.github.io/spielecke/aufnahme.html** öffnen (nicht verlinkt, damit der Kleine nicht hinkommt) und das Mikrofon erlauben.
2. Satz für Satz: **Aufnehmen** tippen, sprechen, nochmal tippen, mit **Anhören** prüfen. Die Aufnahmen bleiben auf dem Handy gespeichert, man kann jederzeit weitermachen. Mit dem Häkchen „Weiter springt zum nächsten Satz ohne Aufnahme“ geht es schneller.
3. **ZIP herunterladen** tippen. Die ZIP enthält den Ordner `stimme` mit den neuen Aufnahmen und der aktualisierten Liste `index.json`.
4. Hochladen: ZIP entpacken und auf GitHub im Repository **spielecke** → **Add file → Upload files** den Ordner `stimme` hineinziehen → **Commit changes**. Oder die ZIP-Datei Claude geben.
5. Nach ein bis zwei Minuten sind die Aufnahmen im Spiel. Das Tablet holt sie beim nächsten Öffnen mit Internet und hat sie danach auch offline. `VERSION` in `sw.js` muss dafür nicht geändert werden.

Die Aufnahmeseite zeigt nur Sätze, die noch keine Aufnahme im Spiel haben. Kommen neue Spiele oder Geschichten dazu, erscheinen deren Sätze dort von selbst. Mit dem Häkchen „Auch fertige Sätze zeigen“ lassen sich alte Aufnahmen anhören und neu einsprechen.

Die Sätze der Spiele stehen in `js/saetze.js`, die der Geschichten werden aus den Geschichten-Dateien gelesen.

### Neue Geschichten

Siehe `geschichten/LIESMICH.md`. Kurz: Geschichte erzählen, Text und Audiodatei an Claude geben, Claude baut daraus die Datei für das Geschichten-Spiel. Szenen selbst bearbeiten geht im Geschichten-Editor: **https://andreasloewe.github.io/spielecke/editor.html**.

## Spielzeit begrenzen

Die Spielecke erlaubt standardmäßig **30 Minuten pro Tag**. Gezählt wird nur, solange sie offen und sichtbar ist. Fünf Minuten vor Schluss kommt eine Ansage, danach zeigt sie ein Pausenbild („Genug gespielt für heute!“) bis zum nächsten Tag.

Einstellen: im Startmenü unten rechts auf das **Zahnrad** tippen und die Rechenaufgabe lösen. Dort lassen sich die Minuten pro Tag ändern (5 bis 120), die Begrenzung ausschalten, heute 10 Minuten dazugeben oder die heutige Zeit auf 0 setzen. Das Zahnrad ist auch auf dem Pausenbild. Die Einstellung gilt pro Gerät (im Browser des Tablets gespeichert).

## 4. Änderungen

Neue Fassung: Dateien im Repository **spielecke** ersetzen und in `sw.js` die Zeile `VERSION` hochzählen (z. B. `spielecke-2`). Das Tablet holt sich die neue Fassung beim nächsten Öffnen mit Internet, spätestens beim zweiten Start.

Die Schwierigkeit merkt sich das Tablet. Zurücksetzen: Spielecke-Daten in den Browser-Einstellungen löschen.
