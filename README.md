# Brainworks – K–9 Practice & Quiz

A free practice and quiz app for kindergarten through 9th grade: math, reading, science, STEM thinking, and Spanish. It runs entirely in the browser. There are no accounts, no server, and no tracking; progress is saved on each device.

The app is one file (`index.html`). It loads nothing from the internet: the questions, pictures, and font are all inside it.

## Put it online (GitHub Pages, one time)

1. Create a new **public** repository (for example `brainworks`).
2. Click **Add file → Upload files** and drag in every file from this folder:
   `index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `README.md`.
   Click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, set **Source: Deploy from a branch**, **Branch: main**, folder **/(root)**, and click **Save**.
4. After a minute the page shows your address, like `https://yourname.github.io/brainworks/`.

## Use it in airplane mode

`sw.js` saves a copy of the app on the device the first time it opens. After that the app opens with no internet.

**iPad / iPhone**
1. On Wi‑Fi, open your address in **Safari**.
2. Tap **Share → Add to Home Screen → Add**.
3. Open Brainworks **from the new icon** once while still on Wi‑Fi. The icon keeps its own saved copy, separate from Safari.
4. Scroll to the bottom of the home screen. Wait until it says **✈️ Ready for airplane mode**.
5. Check it: turn on Airplane Mode, swipe the app closed, and open the icon again.

**Android / Fire tablet (Chrome)**
1. On Wi‑Fi, open your address in Chrome.
2. Tap **⋮ → Install app** (or **Add to Home screen**).
3. Open it once from the icon, wait for **✈️ Ready for airplane mode** at the bottom, then test in Airplane Mode.

**Where to look:** the line at the bottom of the home screen, and **Parent view → Settings → Airplane mode**, always show one of these:

| It says | What it means |
|---|---|
| ✈️ Ready for airplane mode | A copy is saved on this device. It opens with no internet. |
| ⏳ Saving a copy for airplane mode | Stay online for a few seconds. |
| 🌐 This link needs internet | This address cannot save itself (for example a Google Apps Script link or a claude.ai link). Use the GitHub Pages address instead. |

**Important on iPad:** the home-screen app keeps its own progress, separate from Safari. Set up each kid from the icon. To bring over progress from another copy, use **Progress → Save backup** there and **Restore → Merge** in the installed app.

**Reading aloud offline:** the voice is the tablet's own built-in voice, so it works in airplane mode too. Check that the tablet is not muted.

## Updating

Upload the new `index.html` (and `sw.js` if it changed) over the old files and commit. A tablet picks up the new version the next time it opens the app with internet; offline it keeps using the last saved version. Progress is never affected by updates. **Parent view → Settings → Airplane mode** shows the app version so you can confirm which one a tablet has.

## Credits and licenses

App code: free to use and modify for non-commercial purposes.
Built-in question sets keep their own licenses and credits, shown on the Import screen:
Core Knowledge Language Arts readers (CC BY-NC-SA 3.0; based on an original work of the Core Knowledge® Foundation, which does not endorse this app),
FairytaleQA (Apache 2.0), GSM8K (MIT), SVAMP (MIT), ASDiv (CC BY-NC 4.0), Aesop's Fables (public domain),
NAEP sample questions (public domain), Dolch sight words (public domain).
Kindergarten and grade 1 practice questions are either calculated by the app or come from short fact lists written for this app; their topics were checked against the Maryland Early Learning Standards.
Font: Nunito, © The Nunito Project Authors, SIL Open Font License 1.1 (embedded in `index.html`).
Because some content is non-commercial and share-alike, this repository as a whole is for non-commercial use.
