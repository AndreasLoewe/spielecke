# Geschichten für die Spielecke

Jede Geschichte ist eine eigene Datei in diesem Ordner, z. B. `bauernhof.json`. Damit sie im Spiel erscheint, steht ihr Dateiname in `index.json`:

```json
{ "geschichten": ["bauernhof.json", "feuerwehrfest.json"] }
```

Programmieren ist dafür nicht nötig. Nach dem Hochladen ist die Geschichte beim nächsten Öffnen mit Internet im Spiel. Ihre Sätze tauchen automatisch auf der Aufnahmeseite auf. Bis du sie eingesprochen hast, liest die Tablet-Stimme.

## Geschichten-Editor

Am bequemsten geht das Bearbeiten im Editor: **https://andreasloewe.github.io/spielecke/editor.html** (am besten am Laptop oder Tablet, nicht im Spiel verlinkt).

- Oben die Geschichte wählen oder **+ Neue Geschichte**. Unter der Vorschau die Seiten wechseln, hinzufügen, kopieren, verschieben, löschen.
- Pro Seite: Hintergrund, **Wetter** (Regen, Schnee, Blätter, Sterne, Seifenblasen) und Erzähltext.
- Figuren in der Vorschau mit Finger oder Maus verschieben. Antippen wählt eine Figur aus, rechts Größe, Auftritt, Bewegung (z. B. atmen, picken, laufen), **Effekt** (Rauch, Funkeln, Zzz, Herzen, Noten), gespiegelt, versteckt einstellen. **Eigenes Bild …** nimmt ein Foto oder eine Zeichnung vom Gerät.
- **Wenn David sie einfach so antippt:** Jede Figur reagiert, auch wenn gerade nicht sie dran ist. Einstellbar sind Bewegung, Ton (Standard: passendes Tiergeräusch), Effekt und ein Satz („Hallo, ich bin Berta!“).
- **Aufgaben für David:** Eine Seite kann mehrere Schritte haben (Schritt 1, Schritt 2 …). Pro Schritt: welche Figur er antippen soll, die Aufforderung und der Satz danach.
- **Was passiert dann?** Aktionen nacheinander: bewegen (das gelbe Geisterbild an die Zielstelle ziehen), dabei **laufen** (wippt und schaut in Laufrichtung), erscheinen, verschwinden, hüpfen, drehen, größer/kleiner, Ton, **Effekt** (Spritzer, Funken, Konfetti …), **Kamera** (heranzoomen auf die Figur, wieder zurück), mit Wartezeit und Dauer.
- **▶ Seite** spielt die aktuelle Seite so ab, wie David sie sieht, **▶ Ganze Geschichte** von vorn. Der Haus-Knopf führt zurück in den Editor.
- Alles wird automatisch im Browser gespeichert (Entwurf). Ins Spiel kommt es über **ZIP herunterladen**: Die ZIP enthält den Ordner `geschichten` mit der Geschichte, der aktualisierten `index.json` und eigenen Bildern. Entpacken und im Repository **spielecke** hochladen oder Claude geben.

## So entsteht eine Geschichte

1. Andreas erzählt die Geschichte und schickt Claude den Text (oder die Audiodatei).
2. Claude macht daraus Seiten: Hintergrund, Figuren, Satz, was David antippen soll und was dann passiert.
3. Claude legt die Datei hier ab, trägt sie in `index.json` ein und öffnet einen PR.

## Aufbau

```json
{
  "titel": "Ein Tag auf dem Bauernhof",
  "bild": "traktor",
  "seiten": [
    {
      "hintergrund": "bauernhof",
      "figuren": [
        { "id": "huhn", "bild": "huhn", "x": 560, "y": 660, "groesse": 170, "kommt": "links", "animation": "picken",
          "antippen": { "bewegung": "springen", "satz": "Ich bin Frieda!" } },
        { "id": "ei", "bild": "ei", "x": 560, "y": 660, "groesse": 60, "versteckt": true }
      ],
      "text": "Das Huhn Frieda gackert ganz aufgeregt.",
      "wetter": "regen",
      "schritte": [
        {
          "figur": "huhn",
          "hinweis": "Tippe auf das Huhn!",
          "aktionen": [
            { "figur": "huhn", "x": 760, "dauer": 900, "laufen": true, "ton": "gackern" },
            { "figur": "ei", "zeigen": true, "warte": 900, "effekt": "sterne", "kamera": "heran" }
          ],
          "danach": "Ein Ei! Frieda hat ein Ei gelegt."
        }
      ]
    }
  ],
  "ende": "Ende!"
}
```

**Geschichte:** `titel` (wird auch angesagt), `bild` (Bild auf der Auswahlkarte, ein gezeichnetes Bild), `seiten`, `ende` (Satz am Schluss).

**Seite:**
- `hintergrund`: `bauernhof`, `wiese`, `stadt`, `nacht`, `himmel`, `dorf`, `lichtung`, `fluss` oder ein eigenes Bild `datei:hof.jpg` (liegt in `geschichten/bilder/`).
- `figuren`: Liste der Figuren auf der Seite.
- `text`: was erzählt wird.
- `wetter` (kann fehlen): `regen`, `schnee`, `blaetter`, `sterne`, `seifenblasen`.
- `schritte` (kann fehlen, dann erscheint gleich der Weiter-Pfeil): Liste von Aufgaben, die nacheinander drankommen. Jeder Schritt hat `figur` (welche Figur David antippen soll, sie pulsiert), `hinweis` (Aufforderung), `aktionen` (was dann passiert), `danach` (Satz nach den Aktionen). Ältere Dateien mit einem einzelnen `tippen` funktionieren weiter.

**Figur:**
- `id`: Name, auf den sich `tippen` und `aktionen` beziehen.
- `bild`: gezeichnetes Bild (siehe unten) oder eigenes Bild `datei:oma.png` aus `geschichten/bilder/`.
- `x`, `y`: Position. Die Seite ist 1280 × 720 groß, `x` ist die Mitte der Figur, `y` ihre Unterkante (Boden ≈ 660).
- `groesse`: Breite in Pixeln.
- `kommt`: `links`, `rechts`, `oben`, `unten`, `klein` (wie die Figur auftaucht).
- `animation`: `wackeln`, `huepfen`, `schweben`, `pulsieren`, `atmen`, `picken`, `drehen`, `fahren`, `laufen` (läuft die ganze Zeit). Figuren mit Augen blinzeln von selbst.
- `effekt` (läuft die ganze Zeit): `rauch`, `funkeln`, `zzz`, `herzen`, `noten`.
- `antippen` (was passiert, wenn David die Figur einfach so antippt): `bewegung` (`springen`, `drehen`, `wachsen`, `nichts`; Standard: kurz wackeln), `ton` (Standard: passendes Tiergeräusch, `stumm` = keiner), `effekt`, `satz`.
- `spiegeln`: `true` dreht die Figur um (schaut nach rechts statt links).
- `versteckt`: `true`, erscheint erst durch eine Aktion `zeigen`.

**Aktion:** `figur` plus beliebig viele davon: `x`, `y` (dorthin bewegen), `groesse` (neue Breite), `drehen` (Grad), `springen` (Anzahl Hüpfer), `zeigen`, `verstecken`, `spiegeln`, `laufen` (`true`: wippt beim Bewegen und schaut in Laufrichtung), `dauer` (ms, Standard 1200), `warte` (ms bis zum Start), `ton`, `effekt`, `kamera` (`heran` mit `zoom` z. B. 1.8, oder `zurueck`; am Seitenende zoomt sie immer zurück).

**Töne:** `muh`, `oink`, `gackern`, `wuff`, `miau`, `quak`, `zwitschern`, `knistern`, `brumm`, `tatue`, `hupe`, `platsch`, `wasser`, `glocke`, `plopp`, `pop`, `success`, `tap`, `flip`, `wrong`.

**Effekte (einmalig):** `spritzer`, `wasser`, `funken`, `sterne`, `herzen`, `rauch`, `konfetti`.

## Gezeichnete Bilder

Bauernhof: `kuh`, `schwein`, `huhn`, `ei`, `traktor`, `scheune`, `sonne`, `wolke`, `heu`, `pfuetze`, `baeuerin`, `zaun`
Mittelalter: `junge_blond`, `junge_schwarz`, `hund_narben`, `feuerstelle` (Hintergründe `dorf` = Dorf im Tal mit Fluss, `lichtung` = Waldlichtung)
Echse Illy: `echse`, `maus`, `fisch` (bunt gestreift), `apfel`, `banane`, `decke_picknick` (Hintergrund `fluss` = ruhiges Flussufer mit Wiese)
Feuerwehr und Polizei: `firetruck`, `police`, `heli`, `ladder`, `helmet`, `cap`, `cone`, `flame`, `house`, `tower`, `feuerwache`, `polizeiwache`, `hydrant`, `kelle`, `schlauch`
Sonstiges: `cat`, `dog`, `duck`, `teddy`, `ball`, `balloon`, `bike`, `tree`, `star`, `buch`

Neue Figuren zeichnet Claude in `js/assets2.js`. Eigene Bilder (Fotos, KI-Bilder, Davids Zeichnungen) als PNG oder JPG nach `geschichten/bilder/` legen, am besten mit durchsichtigem Hintergrund und höchstens 1000 Pixel breit.
