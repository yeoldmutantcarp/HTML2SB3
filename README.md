# HTML2SB3 Studio

A browser-based HTML-to-Scratch 3 converter. It packages a Scratch project as an .sb3 ZIP containing project.json and SVG costume/backdrop assets.

## Publish on GitHub Pages
1. Open Settings → Pages in this repository.
2. Under Build and deployment, choose Deploy from a branch.
3. Select main and /(root), then Save.
4. Wait for the deployment and visit the Pages URL shown there.

## Use
Open the site, import an HTML file or paste code, preview it, click Convert to SB3, review diagnostics, then download the project and open it in Scratch.

## Supported
- Visible text, headings, basic containers, buttons, links, labels, and common form controls as sprites.
- Basic computed colours, borders, rounded corners, font styling, dimensions and approximate positions.
- Buttons, links and common controls become Scratch sprite-click events.
- Local validation checks Scratch targets, block references, costumes and generated ZIP contents before download.

## Limitations
HTML/CSS/JavaScript and Scratch are different runtimes. Arbitrary JavaScript, browser APIs, canvas, video, audio playback, complex animations, forms and all CSS behavior cannot be translated automatically. JavaScript is not executed during conversion. Unsupported features are listed in the report. Pages are scaled to fit Scratch's 480×360 stage and the export is capped at 120 detected elements.

## Files
- index.html — app interface
- styles.css — responsive interface styling
- src/analyzer.js — HTML sanitizing and DOM analysis
- src/scratch.js — SB3 project generation and validation
- src/app.js — import, preview, packaging and download

## Dependencies
JSZip and SparkMD5 are loaded from their public CDNs.
