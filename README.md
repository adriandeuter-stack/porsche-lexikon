# Porsche-Lexikon

Ein Lexikon der Porsche-Modelle als Web-App fürs iPhone und iPad: läuft in Safari, lässt sich zum Home-Bildschirm hinzufügen und funktioniert nach dem ersten Laden auch offline.

**Funktionen:** Modellreihen als Kacheln · Generationen als wischbare Zeitleiste · Detailseiten mit Foto, Design, Motoren, Original-Farben, Varianten und Fakten · Suche und Filter (Jahrzehnt, Antrieb) · Favoriten · Zufälliges Modell · Quiz · Vergleich zweier Modelle · Offline-Modus.

## Auf dem iPhone öffnen

1. Den Link in **Safari** öffnen.
2. Unten auf **Teilen** tippen (Quadrat mit Pfeil nach oben).
3. **„Zum Home-Bildschirm“** wählen und **Hinzufügen** tippen.
4. Die App ab jetzt über das neue Symbol starten.

## Neue Modelle ergänzen

Alle Inhalte liegen in **`data/porsche-data.js`**. Eine neue Generation fügst du ein, indem du einen bestehenden Eintrag kopierst und die Werte anpasst. Am Anfang der Datei steht, wofür jedes Feld da ist.

- Unsichere Zahlen trägst du in `u` ein, zum Beispiel `u: ["kg", "acc"]`. Die App zeigt sie dann mit „≈“ an.
- Für Fotos gibst du den Dateinamen von [Wikimedia Commons](https://commons.wikimedia.org) bei `photo` an (ohne „File:“). Urheber und Lizenz liest die App automatisch aus. Findet sie die Datei nicht, sucht sie mit `photoSearch` nach einem passenden Foto.
- Danach in **`sw.js`** die Versionsnummer erhöhen (z. B. `pl-v1` → `pl-v2`), damit iPhones die neue Version laden.

## Hinweise

- Kein offizielles Porsche-Angebot. „Porsche“ und die Modellnamen sind Marken der Dr. Ing. h.c. F. Porsche AG. Logos werden bewusst nicht verwendet.
- Fotos stammen von Wikimedia Commons und stehen unter freien Lizenzen. Urheber und Lizenz stehen unter jedem Foto und auf der Info-Seite der App.
- Zahlen sind sorgfältig zusammengestellt, schwanken aber je nach Baujahr, Markt und Ausstattung. Mit „≈“ markierte Werte sind unsicher.
