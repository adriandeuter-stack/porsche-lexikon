/*
 * Porsche-Lexikon – Datenbasis
 * ============================
 * Hier liegen ALLE Inhalte der App. Neue Modelle ergänzt du, indem du
 * einfach ein weiteres Objekt nach dem gleichen Muster einfügst.
 *
 * Aufbau:
 *   series[]            → eine Modellreihe (Kachel auf der Startseite)
 *     generations[]     → Generationen (Zeitleiste)
 *       engines[]       → Motorisierungen
 *
 * Felder einer Motorisierung:
 *   name   Bezeichnung, z. B. "Carrera S"
 *   motor  Kurzbeschreibung, z. B. "3,8-l-Sechszylinder-Boxer"
 *   ccm    Hubraum in cm³ (bei Elektro: null)
 *   ps     Leistung in PS (bei Hybrid: Systemleistung)
 *   acc    0–100 km/h in Sekunden
 *   vmax   Höchstgeschwindigkeit in km/h
 *   kg     Leergewicht (ca., DIN) in kg
 *   fuel   "Benzin" | "Hybrid" | "Elektro"
 *   u      Liste der UNSICHEREN Felder, z. B. ["kg","acc"].
 *          Diese Werte zeigt die App mit „≈“ und einem Hinweis an.
 *
 * Generation:
 *   id, name, from, to (null = läuft noch), photo (Dateiname auf Wikimedia
 *   Commons, ohne "File:"), photoSearch (Suchbegriff als Ersatz, falls die
 *   Datei fehlt), design[], engines[], colors[] ({name, hex}),
 *   variants[] ({name, text}), facts[], uYears (true = Baujahre unsicher)
 *
 * Farbtöne (hex) sind Annäherungen für den Bildschirm, keine Lackcodes.
 */
window.PORSCHE_DATA = {
  updated: "2026-12",
  series: [
    /* ================================================================ */
    {
      id: "911", name: "911", group: "Modellreihen",
      tagline: "Die Ikone mit dem Motor im Heck – seit 1963.",
      generations: [
        {
          id: "911-ur", name: "Ur-911", code: "901 / 911", from: 1964, to: 1973,
          photo: "Stuttgart Jul 2012 20 (Porsche Museum - 1965 Porsche 911 2.0 Coupe).jpg",
          photoSearch: "Porsche 911 2.0 1965 coupe",
          design: [
            "Fließende Fastback-Linie, entworfen von Ferdinand Alexander „Butzi“ Porsche",
            "Runde, aufrecht stehende Scheinwerfer auf langen Kotflügeln",
            "Schlanke Chromstoßstangen und schmale Karosserie",
            "Fünf Rundinstrumente mit dem Drehzahlmesser in der Mitte",
            "Ab 1969 Radstand um 57 mm verlängert (B-Programm)"
          ],
          engines: [
            { name: "911 2.0", motor: "2,0-l-Sechszylinder-Boxer, luftgekühlt", ccm: 1991, ps: 130, acc: 9.1, vmax: 210, kg: 1080, fuel: "Benzin", u: ["acc"] },
            { name: "911 T 2.0", motor: "2,0-l-Boxer", ccm: 1991, ps: 110, acc: 10.0, vmax: 200, kg: 1080, fuel: "Benzin", u: ["acc", "kg"] },
            { name: "911 S 2.0", motor: "2,0-l-Boxer", ccm: 1991, ps: 160, acc: 8.0, vmax: 225, kg: 1030, fuel: "Benzin", u: ["acc"] },
            { name: "911 E 2.2", motor: "2,2-l-Boxer, Einspritzung", ccm: 2195, ps: 155, acc: 7.6, vmax: 220, kg: 1020, fuel: "Benzin", u: ["acc", "kg"] },
            { name: "911 S 2.2", motor: "2,2-l-Boxer, Einspritzung", ccm: 2195, ps: 180, acc: 7.0, vmax: 230, kg: 1020, fuel: "Benzin", u: ["acc", "kg"] },
            { name: "911 S 2.4", motor: "2,4-l-Boxer, Einspritzung", ccm: 2341, ps: 190, acc: 7.0, vmax: 230, kg: 1075, fuel: "Benzin", u: ["acc", "kg"] },
            { name: "Carrera RS 2.7", motor: "2,7-l-Boxer, Einspritzung", ccm: 2687, ps: 210, acc: 5.8, vmax: 245, kg: 1075, fuel: "Benzin", u: ["kg"] }
          ],
          colors: [
            { name: "Irischgrün", hex: "#2e5e3e" }, { name: "Polorot", hex: "#b52a2a" },
            { name: "Bahamagelb", hex: "#e8b93a" }, { name: "Schiefergrau", hex: "#6c7175" },
            { name: "Signalorange", hex: "#e2652a" }, { name: "Grand-Prix-Weiß", hex: "#efece3" }
          ],
          variants: [
            { name: "911 S", text: "Die sportliche Spitze ab 1966 mit mehr Leistung und Fuchs-Schmiedefelgen." },
            { name: "Targa", text: "Ab 1967 mit festem Überrollbügel und herausnehmbarem Dachteil – anfangs mit Faltheckscheibe." },
            { name: "911 R", text: "Rennversion von 1967 in Kleinserie, extrem leicht gebaut." },
            { name: "Carrera RS 2.7", text: "Homologationsmodell von 1972/73 mit „Entenbürzel“-Heckspoiler, heute legendär." }
          ],
          facts: [
            "Vorgestellt wurde er 1963 auf der IAA als „901“ – Peugeot beanspruchte dreistellige Namen mit Null in der Mitte, also wurde er zum 911.",
            "Der Carrera RS 2.7 gilt als eines der ersten Serienautos mit Front- und Heckspoiler – der „Entenbürzel“ wurde zur Legende.",
            "Fuchs-Felgen aus geschmiedetem Aluminium wurden mit dem 911 S zum Markenzeichen."
          ]
        },
        {
          id: "911-g", name: "G-Modell", code: "911 / 930", from: 1973, to: 1989,
          photo: "1987 Porsche 911 Carrera 3.2.jpg",
          photoSearch: "Porsche 911 Carrera 3.2 coupe",
          design: [
            "Markante Faltenbalg-Stoßstangen (US-Aufprallnorm)",
            "Ab 1976 vollverzinkte Karosserie – ein Grund für die lange Lebensdauer",
            "Ausgestellte Kotflügel und „Teekanne“-Heckflügel beim Turbo",
            "Durchgehendes Rückleuchtenband ab Mitte der 80er-Jahre"
          ],
          engines: [
            { name: "911 2.7", motor: "2,7-l-Boxer", ccm: 2687, ps: 150, acc: 8.5, vmax: 210, kg: 1075, fuel: "Benzin", u: ["acc", "kg"] },
            { name: "Carrera 2.7", motor: "2,7-l-Boxer, mech. Einspritzung", ccm: 2687, ps: 210, acc: 6.3, vmax: 240, kg: 1075, fuel: "Benzin", u: ["acc", "kg"] },
            { name: "911 SC 3.0", motor: "3,0-l-Boxer", ccm: 2994, ps: 204, acc: 6.8, vmax: 235, kg: 1160, fuel: "Benzin", u: ["acc"] },
            { name: "Carrera 3.2", motor: "3,2-l-Boxer", ccm: 3164, ps: 231, acc: 6.1, vmax: 245, kg: 1210, fuel: "Benzin", u: ["kg"] },
            { name: "Turbo 3.0 (930)", motor: "3,0-l-Boxer mit Turbolader", ccm: 2994, ps: 260, acc: 5.5, vmax: 250, kg: 1140, fuel: "Benzin", u: ["kg"] },
            { name: "Turbo 3.3 (930)", motor: "3,3-l-Boxer, Turbo + Ladeluftkühler", ccm: 3299, ps: 300, acc: 5.4, vmax: 260, kg: 1300, fuel: "Benzin", u: ["acc", "kg"] }
          ],
          colors: [
            { name: "Indischrot (Guards Red)", hex: "#c8102e" }, { name: "Grand-Prix-Weiß", hex: "#efece3" },
            { name: "Minervablau", hex: "#25335c" }, { name: "Signalgelb", hex: "#f2c200" },
            { name: "Platin metallic", hex: "#a8aaa8" }, { name: "Schwarz", hex: "#111111" }
          ],
          variants: [
            { name: "Turbo (930)", text: "Ab 1974/75 der erste Serien-Turbo-Sportwagen von Porsche – berüchtigt für das „Turboloch“." },
            { name: "Cabriolet", text: "1982/83 das erste offene 911 Cabriolet ohne Bügel." },
            { name: "Speedster", text: "1989 mit flacher Frontscheibe und Höckerabdeckung – ein Abschiedsgruß an den 356." },
            { name: "Flachbau", text: "Turbo mit flacher Front und Klappscheinwerfern im Stil der Rennwagen." },
            { name: "Carrera 3.2 Clubsport", text: "Erleichtert und straffer abgestimmt, für Fahrer, die auf die Rennstrecke wollten." }
          ],
          facts: [
            "Das G-Modell wurde 16 Jahre lang gebaut – länger als jede andere 911-Generation.",
            "Der Name G-Modell kommt von der internen Modelljahr-Bezeichnung „G“ für 1974.",
            "Der 930 Turbo hatte anfangs nur ein Vierganggetriebe – das Drehmoment war für die Fünfgang-Box zu stark."
          ]
        },
        {
          id: "911-964", name: "964", code: "964", from: 1989, to: 1994,
          photo: "Porsche 964 Carrera.JPG",
          photoSearch: "Porsche 964 Carrera 2 coupe",
          design: [
            "Glatte, integrierte Kunststoffstoßstangen statt Faltenbalg",
            "Automatisch ausfahrender Heckspoiler ab 80 km/h",
            "Silhouette bewusst nah am Klassiker – aber rund 85 % neue Teile"
          ],
          engines: [
            { name: "Carrera 2 / 4", motor: "3,6-l-Boxer, Doppelzündung", ccm: 3600, ps: 250, acc: 5.7, vmax: 260, kg: 1350, fuel: "Benzin", u: [] },
            { name: "Carrera RS", motor: "3,6-l-Boxer", ccm: 3600, ps: 260, acc: 5.3, vmax: 260, kg: 1230, fuel: "Benzin", u: [] },
            { name: "Turbo 3.3", motor: "3,3-l-Boxer mit Turbo", ccm: 3299, ps: 320, acc: 5.0, vmax: 270, kg: 1470, fuel: "Benzin", u: ["kg"] },
            { name: "Turbo 3.6", motor: "3,6-l-Boxer mit Turbo", ccm: 3600, ps: 360, acc: 4.8, vmax: 280, kg: 1470, fuel: "Benzin", u: ["kg"] }
          ],
          colors: [
            { name: "Indischrot", hex: "#c8102e" }, { name: "Maritimblau", hex: "#1e3e8f" },
            { name: "Mintgrün", hex: "#9fd3b4" }, { name: "Polarsilber", hex: "#c5c7c8" },
            { name: "Grand-Prix-Weiß", hex: "#efece3" }, { name: "Schwarz", hex: "#111111" }
          ],
          variants: [
            { name: "Carrera 4", text: "Der erste 911 mit Serien-Allradantrieb (1989) – kam sogar vor dem Hecktriebler." },
            { name: "Carrera RS", text: "Leichtbau-Modell von 1992 ohne Komfortextras, direkt aus dem Carrera Cup abgeleitet." },
            { name: "Turbo / Turbo S", text: "Zuerst mit 3,3 l, ab 1993 mit 3,6 l und 360 PS." },
            { name: "Speedster", text: "1993 wieder aufgelegt, mit flacher Scheibe." },
            { name: "Targa & Cabriolet", text: "Offene Varianten parallel zum Coupé." }
          ],
          facts: [
            "Erster 911 mit ABS, Servolenkung und Schraubenfedern statt Drehstäben.",
            "Mit dem 964 kam die Tiptronic-Automatik in den 911.",
            "Der 964 war Basis für den Porsche Carrera Cup, der bis heute läuft."
          ]
        },
        {
          id: "911-993", name: "993", code: "993", from: 1993, to: 1998,
          photo: "The frontview of Porsche 993 Carrera.JPG",
          photoSearch: "Porsche 993 Carrera coupe",
          design: [
            "Flache Polyellipsoid-Scheinwerfer statt der runden Steilscheinwerfer",
            "Weich gezeichnete, breitere Kotflügel – von vielen als schönster 911 gesehen",
            "Integrierte Stoßfänger, nahtlose Linienführung"
          ],
          engines: [
            { name: "Carrera (bis 1995)", motor: "3,6-l-Boxer, luftgekühlt", ccm: 3600, ps: 272, acc: 5.6, vmax: 270, kg: 1370, fuel: "Benzin", u: [] },
            { name: "Carrera (Varioram)", motor: "3,6-l-Boxer mit Varioram", ccm: 3600, ps: 285, acc: 5.4, vmax: 275, kg: 1370, fuel: "Benzin", u: ["acc"] },
            { name: "Carrera RS", motor: "3,8-l-Boxer", ccm: 3746, ps: 300, acc: 5.0, vmax: 277, kg: 1270, fuel: "Benzin", u: [] },
            { name: "Turbo", motor: "3,6-l-Boxer, Biturbo, Allrad", ccm: 3600, ps: 408, acc: 4.5, vmax: 290, kg: 1500, fuel: "Benzin", u: [] },
            { name: "GT2", motor: "3,6-l-Boxer, Biturbo, Heckantrieb", ccm: 3600, ps: 430, acc: 4.4, vmax: 295, kg: 1295, fuel: "Benzin", u: ["acc"] }
          ],
          colors: [
            { name: "Rivierablau", hex: "#1b9ad6" }, { name: "Speedgelb", hex: "#ffd000" },
            { name: "Arenarot metallic", hex: "#7a1d2a" }, { name: "Polarsilber", hex: "#c5c7c8" },
            { name: "Amethyst metallic", hex: "#4b3a5e" }, { name: "Schwarz", hex: "#111111" }
          ],
          variants: [
            { name: "Turbo", text: "Erster 911 Turbo mit Biturbo-Aufladung und Allradantrieb." },
            { name: "GT2", text: "Für den Rennsport homologiert – mit angeschraubten Kotflügelverbreiterungen." },
            { name: "Carrera RS", text: "3,8-l-Motor, leichter, kompromisslos." },
            { name: "Targa", text: "Neues Konzept: großes Glasdach, das unter die Heckscheibe gleitet." },
            { name: "Carrera 4S / S", text: "Mit der breiten Turbo-Karosserie, aber ohne Turbo." }
          ],
          facts: [
            "Der 993 ist der letzte 911 mit luftgekühltem Motor – Kenner sprechen ehrfürchtig von „Luftkühlern“.",
            "Neue Mehrlenker-Hinterachse (LSA) machte das Fahrverhalten deutlich gutmütiger.",
            "Gezeichnet wurde er unter der Leitung von Tony Hatter."
          ]
        },
        {
          id: "911-996", name: "996", code: "996", from: 1997, to: 2005,
          photo: "Porsche 996 Carrera coupe.jpg",
          photoSearch: "Porsche 996 Carrera coupe",
          design: [
            "Komplett neue, längere und flachere Karosserie",
            "„Spiegelei“-Scheinwerfer, die er sich mit dem Boxster 986 teilt",
            "Ab dem Facelift 2002 Klarglas-Scheinwerfer im Turbo-Stil",
            "Neues, moderneres Cockpit mit überlappenden Rundinstrumenten"
          ],
          engines: [
            { name: "Carrera 3.4", motor: "3,4-l-Boxer, wassergekühlt", ccm: 3387, ps: 300, acc: 5.2, vmax: 280, kg: 1320, fuel: "Benzin", u: [] },
            { name: "Carrera 3.6", motor: "3,6-l-Boxer, VarioCam Plus", ccm: 3596, ps: 320, acc: 5.0, vmax: 285, kg: 1345, fuel: "Benzin", u: [] },
            { name: "GT3", motor: "3,6-l-Boxer (Mezger-Motor)", ccm: 3600, ps: 360, acc: 4.8, vmax: 302, kg: 1350, fuel: "Benzin", u: [] },
            { name: "Turbo", motor: "3,6-l-Boxer, Biturbo (Mezger)", ccm: 3600, ps: 420, acc: 4.2, vmax: 305, kg: 1540, fuel: "Benzin", u: [] },
            { name: "GT2", motor: "3,6-l-Boxer, Biturbo", ccm: 3600, ps: 462, acc: 4.1, vmax: 315, kg: 1440, fuel: "Benzin", u: ["kg"] }
          ],
          colors: [
            { name: "Arktissilber", hex: "#b8bcbf" }, { name: "Lapisblau", hex: "#23366c" },
            { name: "Seal-Grau", hex: "#5a5f62" }, { name: "Speedgelb", hex: "#ffd000" },
            { name: "Indischrot", hex: "#c8102e" }, { name: "Basaltschwarz", hex: "#1c1d1f" }
          ],
          variants: [
            { name: "GT3", text: "1999 der allererste 911 GT3 – mit dem Rennmotor von Hans Mezger." },
            { name: "GT3 RS", text: "2003, leichter und mit Carbon-Teilen." },
            { name: "Turbo / Turbo S", text: "Mit Lufteinlässen in den hinteren Kotflügeln." },
            { name: "Targa", text: "Mit großem Glasdach und aufklappbarer Heckscheibe." },
            { name: "Carrera 4S", text: "Turbo-Optik mit Saugmotor." }
          ],
          facts: [
            "Der 996 ist der erste 911 mit wassergekühltem Motor – damals ein Aufschrei bei den Fans.",
            "Durch Gleichteile mit dem Boxster half er, Porsche in den 90ern finanziell zu retten.",
            "Erster 911, von dem es einen GT3 gab."
          ]
        },
        {
          id: "911-997", name: "997", code: "997", from: 2004, to: 2012,
          photo: "P997 carrera s frontview.jpg",
          photoSearch: "Porsche 997 Carrera S coupe",
          design: [
            "Zurück zu ovalen, eigenständigen Scheinwerfern",
            "Breitere Hüften und klassischere Proportionen als beim 996",
            "Ab 2008 (997.2) LED-Tagfahrlicht und neue Rückleuchten"
          ],
          engines: [
            { name: "Carrera 3.6 (997.1)", motor: "3,6-l-Boxer", ccm: 3596, ps: 325, acc: 5.0, vmax: 285, kg: 1395, fuel: "Benzin", u: [] },
            { name: "Carrera S 3.8 (997.1)", motor: "3,8-l-Boxer", ccm: 3824, ps: 355, acc: 4.8, vmax: 293, kg: 1420, fuel: "Benzin", u: [] },
            { name: "Carrera S (997.2)", motor: "3,8-l-Boxer, Direkteinspritzung", ccm: 3800, ps: 385, acc: 4.7, vmax: 302, kg: 1425, fuel: "Benzin", u: [] },
            { name: "GT3 RS 4.0", motor: "4,0-l-Boxer", ccm: 3996, ps: 500, acc: 3.9, vmax: 310, kg: 1360, fuel: "Benzin", u: [] },
            { name: "Turbo S (997.2)", motor: "3,8-l-Boxer, Biturbo", ccm: 3800, ps: 530, acc: 3.3, vmax: 315, kg: 1585, fuel: "Benzin", u: [] },
            { name: "GT2 RS", motor: "3,6-l-Boxer, Biturbo", ccm: 3600, ps: 620, acc: 3.5, vmax: 330, kg: 1370, fuel: "Benzin", u: [] }
          ],
          colors: [
            { name: "GT-Silber", hex: "#b4b6b7" }, { name: "Atlasgrau", hex: "#7b7f80" },
            { name: "Aquablau", hex: "#2d8db3" }, { name: "Meteorgrau", hex: "#55595c" },
            { name: "Carraraweiß", hex: "#f1efe9" }, { name: "Indischrot", hex: "#c8102e" }
          ],
          variants: [
            { name: "GT3 / GT3 RS", text: "Bis zum legendären GT3 RS 4.0 mit 500 PS (600 Stück)." },
            { name: "GT2 RS", text: "Mit 620 PS der bis dahin stärkste Serien-911." },
            { name: "Sport Classic", text: "2009 mit Entenbürzel, Doppelhöckerdach und Fuchs-Optik – nur 250 Stück." },
            { name: "Speedster", text: "2010, 356 Exemplare als Hommage an den 356 Speedster." },
            { name: "Targa 4 / 4S", text: "Ausschließlich mit Allradantrieb." }
          ],
          facts: [
            "Mit dem 997.2 kamen Direkteinspritzung und das PDK-Doppelkupplungsgetriebe.",
            "Der 997.2 Turbo war der erste 911 Turbo mit PDK.",
            "Der GT3 RS 4.0 gilt als einer der letzten Saugmotor-911 im „alten“ Stil."
          ]
        },
        {
          id: "911-991", name: "991", code: "991", from: 2011, to: 2019,
          photo: "Porsche 991.2 911 Carrera Graphite Blue Metallic (9).jpg",
          photoSearch: "Porsche 991 Carrera coupe",
          design: [
            "Radstand um 100 mm verlängert, flachere Dachlinie",
            "Leichtbau-Karosserie aus Stahl und Aluminium",
            "Ab 991.2 (2015) Rückleuchten mit 3D-Effekt und vertikalen Lamellen",
            "Mittelkonsole steigt wie im Carrera GT zum Armaturenbrett an"
          ],
          engines: [
            { name: "Carrera (991.1)", motor: "3,4-l-Boxer, Sauger", ccm: 3436, ps: 350, acc: 4.8, vmax: 289, kg: 1380, fuel: "Benzin", u: [] },
            { name: "Carrera (991.2)", motor: "3,0-l-Boxer, Biturbo", ccm: 2981, ps: 370, acc: 4.6, vmax: 295, kg: 1430, fuel: "Benzin", u: [] },
            { name: "Carrera S (991.2)", motor: "3,0-l-Boxer, Biturbo", ccm: 2981, ps: 420, acc: 4.3, vmax: 308, kg: 1440, fuel: "Benzin", u: [] },
            { name: "GT3 (991.2)", motor: "4,0-l-Boxer, Sauger, 9000/min", ccm: 3996, ps: 500, acc: 3.4, vmax: 318, kg: 1430, fuel: "Benzin", u: [] },
            { name: "Turbo S (991.2)", motor: "3,8-l-Boxer, Biturbo", ccm: 3800, ps: 580, acc: 2.9, vmax: 330, kg: 1600, fuel: "Benzin", u: [] },
            { name: "GT2 RS", motor: "3,8-l-Boxer, Biturbo", ccm: 3800, ps: 700, acc: 2.8, vmax: 340, kg: 1470, fuel: "Benzin", u: [] }
          ],
          colors: [
            { name: "Miamiblau", hex: "#2ea7d8" }, { name: "Lavaorange", hex: "#e5591b" },
            { name: "Racinggelb", hex: "#f3c300" }, { name: "Saphirblau", hex: "#1f2c4f" },
            { name: "Achatgrau", hex: "#5d6061" }, { name: "Carraraweiß", hex: "#f1efe9" }
          ],
          variants: [
            { name: "Targa", text: "Ab 2014 wieder mit dem klassischen Targa-Bügel – elektrisch öffnendes Dach." },
            { name: "GT3 / GT3 RS / Touring", text: "Der Touring ohne großen Flügel, wahlweise mit Handschaltung." },
            { name: "911 R", text: "2016, Saugmotor mit Handschaltung, 991 Stück." },
            { name: "GT2 RS", text: "Nürburgring-Rekord für Serienautos 2017 (6:47,3 min)." },
            { name: "Carrera T", text: "Puristische Variante mit weniger Gewicht und kürzerer Übersetzung." }
          ],
          facts: [
            "Der 991 brachte das erste Siebengang-Schaltgetriebe in einem Serien-Pkw.",
            "Mit dem 991.2 wurden die normalen Carrera-Modelle erstmals turbogeladen.",
            "2017 lief der einmillionste 911 vom Band – ein 991 in Irischgrün."
          ]
        },
        {
          id: "911-992", name: "992", code: "992", from: 2019, to: null,
          photo: "2020 Porsche 911 992 Carrera S.jpg",
          photoSearch: "Porsche 992 Carrera S coupe",
          design: [
            "Alle Modelle mit breiter Karosserie",
            "Durchgehendes Leuchtenband am Heck",
            "Bündig versenkte, elektrisch ausfahrende Türgriffe",
            "Digitales Cockpit, aber der Drehzahlmesser bleibt analog in der Mitte"
          ],
          engines: [
            { name: "Carrera (992.1)", motor: "3,0-l-Boxer, Biturbo", ccm: 2981, ps: 385, acc: 4.2, vmax: 293, kg: 1505, fuel: "Benzin", u: [] },
            { name: "Carrera S (992.1)", motor: "3,0-l-Boxer, Biturbo", ccm: 2981, ps: 450, acc: 3.7, vmax: 308, kg: 1515, fuel: "Benzin", u: [] },
            { name: "GT3", motor: "4,0-l-Boxer, Sauger", ccm: 3996, ps: 510, acc: 3.4, vmax: 318, kg: 1435, fuel: "Benzin", u: [] },
            { name: "GT3 RS", motor: "4,0-l-Boxer, Sauger", ccm: 3996, ps: 525, acc: 3.2, vmax: 296, kg: 1450, fuel: "Benzin", u: [] },
            { name: "Turbo S (992.1)", motor: "3,7-l-Boxer, Biturbo", ccm: 3745, ps: 650, acc: 2.7, vmax: 330, kg: 1640, fuel: "Benzin", u: [] },
            { name: "Carrera GTS T-Hybrid (992.2)", motor: "3,6-l-Boxer, E-Turbo + E-Motor", ccm: 3591, ps: 541, acc: 3.0, vmax: 312, kg: 1595, fuel: "Hybrid", u: ["kg"] },
            { name: "Turbo S T-Hybrid (992.2)", motor: "3,7-l-Boxer, zwei E-Turbos + E-Motor", ccm: 3745, ps: 711, acc: 2.5, vmax: 322, kg: 1720, fuel: "Hybrid", u: ["kg", "vmax", "acc"] }
          ],
          colors: [
            { name: "Gentianblau metallic", hex: "#2a3d78" }, { name: "Kreide", hex: "#cfcbc2" },
            { name: "Pythongrün", hex: "#6fa53a" }, { name: "Haiblau", hex: "#1d6fd2" },
            { name: "Eisgrau metallic", hex: "#8f9496" }, { name: "Indischrot", hex: "#c8102e" }
          ],
          variants: [
            { name: "Turbo S", text: "Die Allzweckwaffe – Supersportwagen-Leistung mit Alltagskomfort." },
            { name: "GT3 RS", text: "Mit riesigem Schwanenhals-Flügel und DRS-Funktion wie in der Formel 1." },
            { name: "S/T", text: "2023 zum 60. Geburtstag: GT3-RS-Motor, Handschaltung, ohne Flügel – 1963 Stück." },
            { name: "Dakar", text: "Höhergelegter Offroad-911 als Hommage an den Rallye-Sieg 1984." },
            { name: "Targa 4", text: "Klassischer Bügel, elektrisches Dach." },
            { name: "Carrera GTS T-Hybrid", text: "Seit 2024 der erste 911 mit Hybridantrieb." }
          ],
          facts: [
            "Mit dem 992.2 (2024) bekam der 911 erstmals einen Hybridantrieb – den T-Hybrid im GTS.",
            "Der 992 hat einen Nass-Modus, der Wasser auf der Straße erkennt und den Fahrer warnt.",
            "Der 992.2 hat ein komplett digitales Kombiinstrument – der Startknopf ersetzt den Zündschlüssel."
          ]
        }
      ]
    },

    /* ================================================================ */
    {
      id: "718", name: "718", fullName: "Boxster & Cayman", group: "Modellreihen",
      tagline: "Mittelmotor-Sportwagen – offen als Boxster, geschlossen als Cayman.",
      generations: [
        {
          id: "718-986", name: "Boxster 986", code: "986", from: 1996, to: 2004,
          photo: "Porsche Boxster 986.jpg", photoSearch: "Porsche Boxster 986",
          design: ["Mittelmotor-Roadster mit Stoffverdeck", "Spiegelei-Scheinwerfer, später auch im 996"],
          engines: [
            { name: "Boxster 2.5", motor: "2,5-l-Sechszylinder-Boxer", ccm: 2480, ps: 204, acc: 6.9, vmax: 240, kg: 1250, fuel: "Benzin", u: [] },
            { name: "Boxster S 3.2", motor: "3,2-l-Boxer", ccm: 3179, ps: 252, acc: 5.9, vmax: 260, kg: 1295, fuel: "Benzin", u: [] }
          ],
          colors: [{ name: "Speedgelb", hex: "#ffd000" }, { name: "Arktissilber", hex: "#b8bcbf" }, { name: "Indischrot", hex: "#c8102e" }],
          variants: [{ name: "Boxster S", text: "Ab 1999 mit 3,2-l-Motor." }],
          facts: ["Der Boxster rettete Porsche Ende der 90er-Jahre wirtschaftlich."]
        },
        {
          id: "718-987", name: "Boxster / Cayman 987", code: "987", from: 2004, to: 2012,
          photo: null, photoSearch: "Porsche Cayman S 987",
          design: ["Ovale Scheinwerfer wie beim 997", "Ab 2005 erstmals als Coupé: der Cayman"],
          engines: [
            { name: "Boxster 2.7", motor: "2,7-l-Boxer", ccm: 2687, ps: 240, acc: 6.2, vmax: 256, kg: 1295, fuel: "Benzin", u: ["acc", "kg"] },
            { name: "Cayman S 3.4", motor: "3,4-l-Boxer", ccm: 3387, ps: 295, acc: 5.4, vmax: 275, kg: 1340, fuel: "Benzin", u: ["kg"] },
            { name: "Cayman R", motor: "3,4-l-Boxer", ccm: 3436, ps: 330, acc: 5.0, vmax: 282, kg: 1295, fuel: "Benzin", u: ["acc"] }
          ],
          colors: [{ name: "Peridot metallic", hex: "#6b8f3a" }, { name: "GT-Silber", hex: "#b4b6b7" }],
          variants: [{ name: "Cayman R / Boxster Spyder", text: "Leichtere, puristische Topmodelle." }],
          facts: ["Der Cayman war das erste Porsche-Coupé mit Mittelmotor in Großserie."]
        },
        {
          id: "718-981", name: "Boxster / Cayman 981", code: "981", from: 2012, to: 2016,
          photo: null, photoSearch: "Porsche 981 Cayman GT4",
          design: ["Längerer Radstand, schärfere Linien", "Große Seitenlufteinlässe"],
          engines: [
            { name: "Boxster 2.7", motor: "2,7-l-Boxer", ccm: 2706, ps: 265, acc: 5.8, vmax: 264, kg: 1310, fuel: "Benzin", u: [] },
            { name: "Cayman GT4", motor: "3,8-l-Boxer", ccm: 3800, ps: 385, acc: 4.4, vmax: 295, kg: 1340, fuel: "Benzin", u: [] }
          ],
          colors: [{ name: "Racinggelb", hex: "#f3c300" }, { name: "Saphirblau", hex: "#1f2c4f" }],
          variants: [{ name: "Cayman GT4", text: "Erster GT-Ableger des Cayman, mit 911-Motor." }],
          facts: ["Viele Fans sehen den 981 als letzte Generation mit dem schönen Sechszylinder-Sound im Basismodell."]
        },
        {
          id: "718-982", name: "718 (982)", code: "982", from: 2016, to: 2025, uYears: true,
          photo: "Porsche 718 Cayman GT4 RS (982).jpg", photoSearch: "Porsche 718 Cayman 982",
          design: ["Neuer Name „718“ als Verweis auf den Rennwagen 718 der 50er", "Rückleuchtenband mit Porsche-Schriftzug"],
          engines: [
            { name: "718 Cayman", motor: "2,0-l-Vierzylinder-Boxer, Turbo", ccm: 1988, ps: 300, acc: 5.1, vmax: 275, kg: 1335, fuel: "Benzin", u: [] },
            { name: "718 Cayman S", motor: "2,5-l-Vierzylinder-Boxer, Turbo", ccm: 2497, ps: 350, acc: 4.6, vmax: 285, kg: 1355, fuel: "Benzin", u: [] },
            { name: "718 Cayman GTS 4.0", motor: "4,0-l-Sechszylinder-Boxer", ccm: 3995, ps: 400, acc: 4.5, vmax: 293, kg: 1405, fuel: "Benzin", u: [] },
            { name: "718 Cayman GT4 RS", motor: "4,0-l-Boxer aus dem GT3", ccm: 3996, ps: 500, acc: 3.4, vmax: 315, kg: 1415, fuel: "Benzin", u: [] }
          ],
          colors: [{ name: "Pythongrün", hex: "#6fa53a" }, { name: "Haiblau", hex: "#1d6fd2" }, { name: "Kreide", hex: "#cfcbc2" }],
          variants: [{ name: "GT4 RS", text: "Mit dem GT3-Motor und Ansauggeräusch direkt hinter den Köpfen." }, { name: "Boxster 25 Jahre", text: "Jubiläumsmodell 2021." }],
          facts: ["Die Benzin-Produktion lief 2025 aus; ein elektrischer Nachfolger ist angekündigt (Stand: unsicher)."]
        }
      ]
    },

    /* ================================================================ */
    {
      id: "taycan", name: "Taycan", group: "Modellreihen",
      tagline: "Der erste vollelektrische Porsche.",
      generations: [
        {
          id: "taycan-j1", name: "Taycan (J1)", code: "J1", from: 2019, to: null,
          photo: "Porsche Taycan Turbo S (48769113873).jpg", photoSearch: "Porsche Taycan Turbo S",
          design: ["Flache Limousine mit vier markanten LED-Leuchten vorne", "Leuchtband am Heck", "Gebogenes 16,8-Zoll-Display"],
          engines: [
            { name: "Taycan 4S", motor: "Zwei E-Motoren, Allrad", ccm: null, ps: 571, acc: 4.0, vmax: 250, kg: 2140, fuel: "Elektro", u: ["ps", "kg"] },
            { name: "Taycan Turbo S", motor: "Zwei E-Motoren, Allrad (Overboost)", ccm: null, ps: 761, acc: 2.8, vmax: 260, kg: 2295, fuel: "Elektro", u: [] },
            { name: "Taycan Turbo GT (2024)", motor: "Zwei E-Motoren (Overboost)", ccm: null, ps: 1108, acc: 2.2, vmax: 305, kg: 2220, fuel: "Elektro", u: ["acc", "kg"] }
          ],
          colors: [{ name: "Frozenblue metallic", hex: "#7fa9c9" }, { name: "Kreide", hex: "#cfcbc2" }, { name: "Vulkangrau", hex: "#6b6a66" }],
          variants: [{ name: "Cross Turismo / Sport Turismo", text: "Kombi-Versionen, Cross Turismo mit Offroad-Optik." }, { name: "Turbo GT", text: "Ab 2024 Topmodell, mit Weissach-Paket ohne Rücksitze." }],
          facts: ["„Turbo“ steht beim Taycan nur für die Leistungsstufe – Turbolader gibt es natürlich keine.", "Das 800-Volt-System ermöglicht sehr schnelles Laden."]
        }
      ]
    },

    /* ================================================================ */
    {
      id: "macan", name: "Macan", group: "Modellreihen",
      tagline: "Das kompakte Sport-SUV.",
      generations: [
        {
          id: "macan-95b", name: "Macan (95B)", code: "95B", from: 2014, to: 2024,
          photo: "Porsche Macan (2015) from Stuttgart.JPG", photoSearch: "Porsche Macan 95B",
          design: ["Kompaktes SUV mit flacher, coupéhafter Dachlinie", "Ab 2019 durchgehendes Leuchtenband hinten"],
          engines: [
            { name: "Macan 2.0", motor: "2,0-l-Vierzylinder, Turbo", ccm: 1984, ps: 252, acc: 6.7, vmax: 229, kg: 1795, fuel: "Benzin", u: ["acc", "kg"] },
            { name: "Macan S", motor: "3,0-l-V6, Biturbo", ccm: 2995, ps: 340, acc: 5.4, vmax: 254, kg: 1865, fuel: "Benzin", u: ["acc", "kg"] },
            { name: "Macan Turbo", motor: "3,6-l-V6, Biturbo", ccm: 3604, ps: 400, acc: 4.8, vmax: 266, kg: 1925, fuel: "Benzin", u: ["kg"] }
          ],
          colors: [{ name: "Papayametallic", hex: "#e2782f" }, { name: "Mambagrün", hex: "#4b7a3f" }, { name: "Kreide", hex: "#cfcbc2" }],
          variants: [{ name: "GTS", text: "Die sportlichste Abstimmung." }],
          facts: ["Der Macan war jahrelang der meistverkaufte Porsche."]
        },
        {
          id: "macan-xab", name: "Macan Electric", code: "XAB", from: 2024, to: null,
          photo: "Porsche Macan (XAB) IMG 2425.jpg", photoSearch: "Porsche Macan Electric",
          design: ["Neue elektrische Plattform PPE", "Zweiteilige Scheinwerfer, flache Front"],
          engines: [
            { name: "Macan 4", motor: "Zwei E-Motoren, Allrad", ccm: null, ps: 408, acc: 5.2, vmax: 220, kg: 2330, fuel: "Elektro", u: ["kg"] },
            { name: "Macan Turbo", motor: "Zwei E-Motoren (Overboost)", ccm: null, ps: 639, acc: 3.3, vmax: 260, kg: 2405, fuel: "Elektro", u: ["kg"] }
          ],
          colors: [{ name: "Provence", hex: "#8b7fa8" }, { name: "Frozenblue metallic", hex: "#7fa9c9" }],
          variants: [{ name: "Macan 4S / GTS", text: "Zwischenstufen, später ergänzt." }],
          facts: ["Erster Porsche auf der PPE-Plattform, die mit Audi entwickelt wurde."]
        }
      ]
    },

    /* ================================================================ */
    {
      id: "cayenne", name: "Cayenne", group: "Modellreihen",
      tagline: "Das große SUV, das Porsche neu erfunden hat.",
      generations: [
        {
          id: "cayenne-e1", name: "Cayenne (9PA)", code: "E1", from: 2002, to: 2010,
          photo: "2003-06 Porsche Cayenne.JPG", photoSearch: "Porsche Cayenne 9PA",
          design: ["Front im Stil des 911", "Gemeinsame Plattform mit dem VW Touareg"],
          engines: [
            { name: "Cayenne S", motor: "4,5-l-V8", ccm: 4511, ps: 340, acc: 7.2, vmax: 242, kg: 2245, fuel: "Benzin", u: ["kg"] },
            { name: "Cayenne Turbo", motor: "4,5-l-V8, Biturbo", ccm: 4511, ps: 450, acc: 5.6, vmax: 266, kg: 2355, fuel: "Benzin", u: ["kg"] }
          ],
          colors: [{ name: "Kristallsilber", hex: "#b9bbbd" }, { name: "Basaltschwarz", hex: "#1c1d1f" }],
          variants: [{ name: "Turbo S / GTS / Transsyberia", text: "Vom Rennsport bis zur Rallye durch Russland." }],
          facts: ["Die Fans waren empört – doch das SUV finanzierte Porsches Zukunft."]
        },
        {
          id: "cayenne-e2", name: "Cayenne (92A)", code: "E2", from: 2010, to: 2017,
          photo: null, photoSearch: "Porsche Cayenne 92A",
          design: ["Leichter und eleganter als der Vorgänger"],
          engines: [
            { name: "Cayenne S Hybrid", motor: "3,0-l-V6 + E-Motor", ccm: 2995, ps: 380, acc: 6.5, vmax: 242, kg: 2240, fuel: "Hybrid", u: ["kg"] },
            { name: "Cayenne Turbo", motor: "4,8-l-V8, Biturbo", ccm: 4806, ps: 500, acc: 4.7, vmax: 278, kg: 2170, fuel: "Benzin", u: ["kg"] }
          ],
          colors: [{ name: "Mahagoni metallic", hex: "#4a2a24" }, { name: "Weiß", hex: "#f3f3f1" }],
          variants: [{ name: "S E-Hybrid", text: "Ab 2014 als Plug-in-Hybrid." }],
          facts: ["Der erste Porsche mit Hybridantrieb in Serie (2010)."]
        },
        {
          id: "cayenne-e3", name: "Cayenne (9YA)", code: "E3", from: 2017, to: null,
          photo: null, photoSearch: "Porsche Cayenne 2018 9YA",
          design: ["Leuchtband am Heck", "Ab 2019 auch als Cayenne Coupé"],
          engines: [
            { name: "Cayenne", motor: "3,0-l-V6, Turbo", ccm: 2995, ps: 340, acc: 6.2, vmax: 245, kg: 1985, fuel: "Benzin", u: [] },
            { name: "Cayenne Turbo", motor: "4,0-l-V8, Biturbo", ccm: 3996, ps: 550, acc: 4.1, vmax: 286, kg: 2175, fuel: "Benzin", u: [] },
            { name: "Turbo E-Hybrid (Facelift)", motor: "4,0-l-V8 + E-Motor", ccm: 3996, ps: 739, acc: 3.7, vmax: 295, kg: 2560, fuel: "Hybrid", u: ["kg"] }
          ],
          colors: [{ name: "Kreide", hex: "#cfcbc2" }, { name: "Montegoblau", hex: "#253a63" }],
          variants: [{ name: "Turbo GT", text: "Coupé mit Rekordrunde auf der Nordschleife für SUVs (2021)." }],
          facts: ["Seit 2025 gibt es parallel einen vollelektrischen Cayenne (Daten noch nicht erfasst)."]
        }
      ]
    },

    /* ================================================================ */
    {
      id: "panamera", name: "Panamera", group: "Modellreihen",
      tagline: "Der viertürige Gran Turismo.",
      generations: [
        {
          id: "panamera-970", name: "Panamera (970)", code: "970", from: 2009, to: 2016,
          photo: null, photoSearch: "Porsche Panamera 970",
          design: ["Viertürer mit Fließheck und 911-Anklängen"],
          engines: [
            { name: "Panamera S", motor: "4,8-l-V8", ccm: 4806, ps: 400, acc: 5.4, vmax: 283, kg: 1770, fuel: "Benzin", u: ["kg"] },
            { name: "Panamera Turbo", motor: "4,8-l-V8, Biturbo", ccm: 4806, ps: 500, acc: 4.2, vmax: 303, kg: 1970, fuel: "Benzin", u: ["kg"] },
            { name: "Panamera S E-Hybrid", motor: "3,0-l-V6 + E-Motor", ccm: 2995, ps: 416, acc: 5.5, vmax: 270, kg: 2095, fuel: "Hybrid", u: ["kg"] }
          ],
          colors: [{ name: "Karbongrau", hex: "#3d4144" }, { name: "Carraraweiß", hex: "#f1efe9" }],
          variants: [{ name: "Turbo S", text: "Bis zu 570 PS." }],
          facts: ["Der Name leitet sich von der Rallye Carrera Panamericana ab."]
        },
        {
          id: "panamera-971", name: "Panamera (971)", code: "971", from: 2016, to: 2023,
          photo: "Porsche 971 Panamera Turbo 1X7A6496.jpg", photoSearch: "Porsche Panamera 971",
          design: ["Flachere Dachlinie, schlankere Proportionen", "Ab 2017 auch als Sport Turismo"],
          engines: [
            { name: "Panamera 4S", motor: "2,9-l-V6, Biturbo", ccm: 2894, ps: 440, acc: 4.4, vmax: 289, kg: 1870, fuel: "Benzin", u: ["kg"] },
            { name: "Panamera Turbo", motor: "4,0-l-V8, Biturbo", ccm: 3996, ps: 550, acc: 3.8, vmax: 306, kg: 1995, fuel: "Benzin", u: ["kg"] },
            { name: "Turbo S E-Hybrid", motor: "4,0-l-V8 + E-Motor", ccm: 3996, ps: 680, acc: 3.4, vmax: 310, kg: 2310, fuel: "Hybrid", u: ["kg"] }
          ],
          colors: [{ name: "Mambagrün", hex: "#4b7a3f" }, { name: "Kreide", hex: "#cfcbc2" }],
          variants: [{ name: "Sport Turismo", text: "Shooting-Brake-Variante." }],
          facts: ["Der Turbo S E-Hybrid war damals der stärkste Porsche im Programm."]
        },
        {
          id: "panamera-976", name: "Panamera (976)", code: "976", from: 2023, to: null,
          photo: null, photoSearch: "Porsche Panamera 2024",
          design: ["Neue Front mit „Flyline“", "Aktives Fahrwerk Active Ride"],
          engines: [
            { name: "Turbo E-Hybrid", motor: "4,0-l-V8 + E-Motor", ccm: 3996, ps: 680, acc: 3.2, vmax: 315, kg: 2360, fuel: "Hybrid", u: ["kg", "acc"] },
            { name: "Turbo S E-Hybrid", motor: "4,0-l-V8 + E-Motor", ccm: 3996, ps: 782, acc: 2.9, vmax: 325, kg: 2410, fuel: "Hybrid", u: ["kg"] }
          ],
          colors: [{ name: "Provence", hex: "#8b7fa8" }, { name: "Vulkangrau", hex: "#6b6a66" }],
          variants: [{ name: "4 E-Hybrid", text: "Einstiegs-Plug-in-Hybrid." }],
          facts: ["Das Active-Ride-Fahrwerk kann die Karosserie in Kurven aktiv nach innen neigen."]
        }
      ]
    },

    /* ================================================================ */
    {
      id: "356", name: "356", group: "Klassiker",
      tagline: "Der erste Porsche – hier begann alles.",
      generations: [
        {
          id: "356-pre-a", name: "356 (Pre-A)", code: "356", from: 1948, to: 1955,
          photo: "Porsche 356 1100 Alu Coupé 1951.jpg", photoSearch: "Porsche 356 Pre-A",
          design: ["Geteilte Frontscheibe in den ersten Jahren", "Runde Form, VW-Technik als Basis"],
          engines: [
            { name: "356 1100", motor: "1,1-l-Vierzylinder-Boxer", ccm: 1086, ps: 40, acc: null, vmax: 140, kg: 770, fuel: "Benzin", u: ["kg", "vmax"] },
            { name: "356 1500 S", motor: "1,5-l-Boxer", ccm: 1488, ps: 70, acc: null, vmax: 175, kg: 830, fuel: "Benzin", u: ["kg", "vmax"] }
          ],
          colors: [{ name: "Fischsilbergrau", hex: "#9aa0a2" }, { name: "Pascha-Rot", hex: "#7f1f1f" }],
          variants: [{ name: "Gmünd-Coupé", text: "Die ersten Autos mit Alu-Karosserie aus Gmünd in Kärnten." }, { name: "Speedster", text: "Ab 1954 für den US-Markt." }],
          facts: ["Die ersten 356 entstanden 1948 im österreichischen Gmünd in Kärnten.", "Für Beschleunigungswerte gibt es kaum verlässliche Werksangaben – darum hier leer."]
        },
        {
          id: "356-a", name: "356 A", code: "356 A", from: 1955, to: 1959,
          photo: "Porsche 356-A Coupé 1956 Frontview.JPG", photoSearch: "Porsche 356 A coupe",
          design: ["Gewölbte, einteilige Frontscheibe"],
          engines: [
            { name: "356 A 1600", motor: "1,6-l-Boxer", ccm: 1582, ps: 60, acc: 14.5, vmax: 160, kg: 850, fuel: "Benzin", u: ["acc", "kg"] },
            { name: "356 A Carrera", motor: "1,5-l-Boxer, Königswellen", ccm: 1498, ps: 100, acc: 11.0, vmax: 200, kg: 850, fuel: "Benzin", u: ["acc", "kg", "vmax"] }
          ],
          colors: [{ name: "Elfenbein", hex: "#e9e0c9" }, { name: "Aquamarinblau", hex: "#6aa1b0" }],
          variants: [{ name: "Carrera", text: "Mit dem komplexen Königswellen-Motor von Ernst Fuhrmann." }],
          facts: ["„Carrera“ wurde hier zum ersten Mal als Modellname verwendet."]
        },
        {
          id: "356-bc", name: "356 B / C", code: "356 B / C", from: 1959, to: 1965,
          photo: "Porsche 356 Coupe (1964) p1.JPG", photoSearch: "Porsche 356 C coupe",
          design: ["Höher gesetzte Scheinwerfer und Stoßstangen", "356 C mit Scheibenbremsen rundum"],
          engines: [
            { name: "356 C 1600 SC", motor: "1,6-l-Boxer", ccm: 1582, ps: 95, acc: 10.0, vmax: 185, kg: 935, fuel: "Benzin", u: ["acc", "kg"] },
            { name: "Carrera 2", motor: "2,0-l-Boxer, Königswellen", ccm: 1966, ps: 130, acc: 9.0, vmax: 200, kg: 1010, fuel: "Benzin", u: ["acc", "kg"] }
          ],
          colors: [{ name: "Signalrot", hex: "#b3261e" }, { name: "Slate-Grau", hex: "#6c7175" }],
          variants: [{ name: "Carrera 2", text: "Spitzenmodell mit 2,0-l-Königswellenmotor." }],
          facts: ["Insgesamt wurden rund 78.000 Porsche 356 gebaut."]
        }
      ]
    },

    /* ================================================================ */
    {
      id: "912", name: "912", group: "Klassiker",
      tagline: "Der 911 mit dem Vierzylinder.",
      generations: [
        {
          id: "912-1", name: "912", code: "912", from: 1965, to: 1969,
          photo: "Porsche 912 Coupe in the Porsche-Museum (2009) IMG 2730.jpg", photoSearch: "Porsche 912 coupe",
          design: ["911-Karosserie, aber mit schlichterer Ausstattung", "Anfangs drei statt fünf Rundinstrumente"],
          engines: [{ name: "912 1.6", motor: "1,6-l-Vierzylinder-Boxer aus dem 356", ccm: 1582, ps: 90, acc: 11.9, vmax: 185, kg: 970, fuel: "Benzin", u: ["acc", "kg"] }],
          colors: [{ name: "Elfenbein", hex: "#e9e0c9" }, { name: "Polorot", hex: "#b52a2a" }],
          variants: [{ name: "912 E", text: "1976 für die USA mit 2,0-l-Motor aus dem VW-Porsche 914." }],
          facts: ["In den ersten Jahren verkaufte sich der 912 besser als der 911."]
        }
      ]
    },

    /* ================================================================ */
    {
      id: "914", name: "914", group: "Klassiker",
      tagline: "Der VW-Porsche mit Mittelmotor.",
      generations: [
        {
          id: "914-1", name: "914", code: "914", from: 1969, to: 1976,
          photo: "1973 Porsche 914 1.7 in Silver, front left side.jpg", photoSearch: "Porsche 914",
          design: ["Kantige Form mit Klappscheinwerfern", "Herausnehmbares Targa-Dach"],
          engines: [
            { name: "914/4 1.7", motor: "1,7-l-Vierzylinder-Boxer (VW)", ccm: 1679, ps: 80, acc: 13.0, vmax: 177, kg: 900, fuel: "Benzin", u: ["acc", "kg"] },
            { name: "914/6", motor: "2,0-l-Sechszylinder-Boxer (aus dem 911 T)", ccm: 1991, ps: 110, acc: 9.9, vmax: 201, kg: 940, fuel: "Benzin", u: ["acc", "kg"] }
          ],
          colors: [{ name: "Signalorange", hex: "#e2652a" }, { name: "Lindgrün", hex: "#8fbf5a" }],
          variants: [{ name: "914/8", text: "Zwei Prototypen mit Achtzylinder-Rennmotor." }],
          facts: ["Gemeinsames Projekt von VW und Porsche – in Europa als VW-Porsche verkauft."]
        }
      ]
    },

    /* ================================================================ */
    {
      id: "924", name: "924", group: "Klassiker",
      tagline: "Frontmotor, Transaxle – der Einstieg in die Porsche-Welt.",
      generations: [
        {
          id: "924-1", name: "924", code: "924", from: 1976, to: 1988,
          photo: "1976 Porsche 924.jpg", photoSearch: "Porsche 924",
          design: ["Klappscheinwerfer und große Glas-Heckklappe", "Transaxle: Motor vorn, Getriebe hinten"],
          engines: [
            { name: "924 2.0", motor: "2,0-l-Reihenvierzylinder", ccm: 1984, ps: 125, acc: 9.6, vmax: 204, kg: 1080, fuel: "Benzin", u: ["acc", "kg"] },
            { name: "924 Turbo", motor: "2,0-l-Reihenvierzylinder, Turbo", ccm: 1984, ps: 170, acc: 7.8, vmax: 225, kg: 1180, fuel: "Benzin", u: ["acc", "kg"] },
            { name: "924 Carrera GT", motor: "2,0-l-Turbo mit Ladeluftkühler", ccm: 1984, ps: 210, acc: 6.9, vmax: 240, kg: 1180, fuel: "Benzin", u: ["acc", "kg"] }
          ],
          colors: [{ name: "Alpinweiß", hex: "#f2f2ee" }, { name: "Marsrot", hex: "#a5261e" }],
          variants: [{ name: "Carrera GT", text: "Homologationsmodell mit ausgestellten Kotflügeln." }],
          facts: ["Ursprünglich als VW-Sportwagen entwickelt – dann übernahm Porsche das Projekt."]
        }
      ]
    },

    /* ================================================================ */
    {
      id: "928", name: "928", group: "Klassiker",
      tagline: "Der V8-Gran-Turismo, der den 911 ersetzen sollte.",
      generations: [
        {
          id: "928-1", name: "928", code: "928", from: 1977, to: 1995,
          photo: "Porsche 928 S4 side left.jpg", photoSearch: "Porsche 928",
          design: ["Klappscheinwerfer, die aufgeklappt nach oben schauen", "Karosseriefarbene, integrierte Stoßfänger"],
          engines: [
            { name: "928 4.5", motor: "4,5-l-V8", ccm: 4474, ps: 240, acc: 7.0, vmax: 230, kg: 1450, fuel: "Benzin", u: ["acc", "kg"] },
            { name: "928 S4", motor: "5,0-l-V8, 32 Ventile", ccm: 4957, ps: 320, acc: 5.9, vmax: 270, kg: 1580, fuel: "Benzin", u: ["acc", "kg"] },
            { name: "928 GTS", motor: "5,4-l-V8", ccm: 5397, ps: 350, acc: 5.7, vmax: 275, kg: 1600, fuel: "Benzin", u: ["acc", "kg"] }
          ],
          colors: [{ name: "Guards Red", hex: "#c8102e" }, { name: "Grand-Prix-Weiß", hex: "#efece3" }],
          variants: [{ name: "928 S / S4 / GT / GTS", text: "Stetig mehr Hubraum und Leistung." }],
          facts: ["Bis heute der einzige Sportwagen, der zum „Auto des Jahres“ in Europa gewählt wurde (1978)."]
        }
      ]
    },

    /* ================================================================ */
    {
      id: "944", name: "944", group: "Klassiker",
      tagline: "Der muskulöse Transaxle-Sportwagen der 80er.",
      generations: [
        {
          id: "944-1", name: "944", code: "944", from: 1982, to: 1991,
          photo: "1987 Porsche 944 Turbo.JPG", photoSearch: "Porsche 944",
          design: ["Ausgestellte Kotflügel im Stil des 924 Carrera GT", "Klappscheinwerfer"],
          engines: [
            { name: "944 2.5", motor: "2,5-l-Reihenvierzylinder", ccm: 2479, ps: 163, acc: 8.4, vmax: 220, kg: 1180, fuel: "Benzin", u: ["acc", "kg"] },
            { name: "944 Turbo", motor: "2,5-l-Vierzylinder, Turbo", ccm: 2479, ps: 220, acc: 6.3, vmax: 245, kg: 1280, fuel: "Benzin", u: ["kg"] },
            { name: "944 S2", motor: "3,0-l-Vierzylinder, 16V", ccm: 2990, ps: 211, acc: 6.9, vmax: 240, kg: 1310, fuel: "Benzin", u: ["acc", "kg"] }
          ],
          colors: [{ name: "Guards Red", hex: "#c8102e" }, { name: "Zermattsilber", hex: "#b7b9ba" }],
          variants: [{ name: "Turbo S", text: "250 PS, später Serie im Turbo." }, { name: "S2 Cabriolet", text: "Ab 1989 auch offen." }],
          facts: ["Der 3,0-l-Vierzylinder des S2 war einer der größten Vierzylinder in einem Serienauto."]
        }
      ]
    },

    /* ================================================================ */
    {
      id: "959", name: "959", group: "Klassiker",
      tagline: "Der Technologieträger der 80er.",
      generations: [
        {
          id: "959-1", name: "959", code: "959", from: 1986, to: 1988,
          photo: "Porsche 959 (front).jpg", photoSearch: "Porsche 959",
          design: ["911-Silhouette, aber komplett aerodynamisch überarbeitet", "Kevlar- und Aluminium-Karosserie"],
          engines: [{ name: "959", motor: "2,85-l-Boxer, Registeraufladung (2 Turbos)", ccm: 2849, ps: 450, acc: 3.7, vmax: 317, kg: 1450, fuel: "Benzin", u: ["kg"] }],
          colors: [{ name: "Silber", hex: "#c5c7c8" }, { name: "Weiß", hex: "#f2f2ee" }],
          variants: [{ name: "Sport", text: "Leichter, ohne Rücksitze – rund 30 Stück (Anzahl unsicher)." }],
          facts: ["1986 gewann ein 959 die Rallye Paris–Dakar.", "Der Allradantrieb verteilte die Kraft variabel – damals revolutionär.", "Bill Gates musste jahrelang warten, bis sein 959 in den USA zugelassen wurde."]
        }
      ]
    },

    /* ================================================================ */
    {
      id: "carrera-gt", name: "Carrera GT", group: "Klassiker",
      tagline: "Der V10-Supersportwagen mit Rennmotor.",
      generations: [
        {
          id: "carrera-gt-1", name: "Carrera GT", code: "980", from: 2003, to: 2006,
          photo: "Porsche Carrera GT (4859291713).jpg", photoSearch: "Porsche Carrera GT",
          design: ["Offener Supersportwagen mit zwei Dachschalen", "Schaltknauf aus Buchenholz"],
          engines: [{ name: "Carrera GT", motor: "5,7-l-V10, Sauger", ccm: 5733, ps: 612, acc: 3.9, vmax: 330, kg: 1380, fuel: "Benzin", u: [] }],
          colors: [{ name: "GT-Silber", hex: "#b4b6b7" }, { name: "Guards Red", hex: "#c8102e" }],
          variants: [],
          facts: ["Der V10 stammt aus einem nie eingesetzten Le-Mans-Projekt.", "Gebaut wurden 1270 Exemplare in Leipzig.", "Die Keramik-Kupplung (PCCC) machte das Anfahren berüchtigt schwierig."]
        }
      ]
    },

    /* ================================================================ */
    {
      id: "918", name: "918 Spyder", group: "Klassiker",
      tagline: "Der Hybrid-Hypercar.",
      generations: [
        {
          id: "918-1", name: "918 Spyder", code: "918", from: 2013, to: 2015,
          photo: "Porsche 918 Spyder IAA 2013.jpg", photoSearch: "Porsche 918 Spyder",
          design: ["Top-Pipes: Auspuff oben hinter den Sitzen", "Weissach-Paket mit Magnesiumfelgen"],
          engines: [{ name: "918 Spyder", motor: "4,6-l-V8 + zwei E-Motoren", ccm: 4593, ps: 887, acc: 2.6, vmax: 345, kg: 1674, fuel: "Hybrid", u: [] }],
          colors: [{ name: "Liquid Metal Silver", hex: "#c9cdd0" }, { name: "Acid Green (Akzente)", hex: "#b4e000" }],
          variants: [{ name: "Weissach-Paket", text: "Rund 40 kg leichter, mit Martini- oder Salzburg-Design." }],
          facts: ["Genau 918 Exemplare wurden gebaut.", "2013 erster Serienwagen unter 7 Minuten auf der Nordschleife (6:57 min)."]
        }
      ]
    }
  ]
};
