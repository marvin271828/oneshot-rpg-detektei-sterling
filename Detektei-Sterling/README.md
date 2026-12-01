# Detektei Sterling · Session 0

Entpacke den Projektordner. Öffne darin ein Terminal. Du brauchst Node.js mit npm.

1. Führe einmal `npm install` aus, um Reveal.js 5.2.1 zu installieren. Dafür brauchst du Internet.
2. Öffne `index.html` per Doppelklick. Nach Änderungen an den Quelldateien genügt es, die Seite im Browser neu zu laden.
3. Mit `npm run build` erzeugst du die eigenständige Präsentation in `dist/Detektei-Sterling-Session-0.html`. Diese einzelne Datei kannst du kopieren und auf einem anderen Rechner offline öffnen.

## Was bearbeite ich?

| Datei | Inhalt |
| --- | --- |
| index.html | Texte und Reihenfolge. Jeder section-Block ist eine Folie. |
| style.css | Grüntöne, Schriften, Abstände und Layout. |
| main.js | Reveal.js-Einstellungen, darunter die Übergänge. |
| assets/voltis.webp | Titelbild. Du kannst es durch ein anderes WebP-Bild unter demselben Namen ersetzen. |
| build.mjs | Baut die Offline-Datei aus den Folien, dem Titelbild und den lokalen CSS- und JavaScript-Dateien. |

Die Titelfolie verwendet data-background-image und data-background-size="cover". Dadurch füllt das Bild das Fenster. Je nach Bildschirmformat wird es an den Seiten oder oben und unten beschnitten. Im Präsentationsmodus blätterst du mit den Pfeiltasten. F schaltet in den Vollbildmodus.
