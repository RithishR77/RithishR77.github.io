# Rithish R — Personal Portfolio Website

A responsive, GitHub Pages-ready personal portfolio built with pure **HTML5, CSS3, and JavaScript** featuring:
- **Hero & Profile Overview** (with dark/light mode toggle and resume modal)
- **Featured Projects** with filter tabs, case-study modals, and a live interactive demo of **LearnLoop**
- **Verified Certifications** with inline PDF previews (**AWS Cloud Practitioner Essentials** & **MATLAB Onramp**)
- **Achievements** (**First Prize — Project Expo**, Dept. of Science and Humanities, KPRIET)
- **Technical Skills, Education Timeline, and Contact Section** (one-click copy & email composer)

## Folder Structure

```text
Rithish-Portfolio/
├── index.html
├── css/styles.css
├── js/script.js
├── assets/
│   └── Rithish-R-Resume.jpg
├── certificates/
│   ├── aws-cloud-practitioner-essentials.pdf
│   └── matlab-onramp.pdf
├── demos/
│   └── learnloop/            # Working live demo hosted directly on GitHub Pages
└── .nojekyll
```

## How to Publish on GitHub Pages (No Git Required — 2 Minutes)

1. Go to [github.com/new](https://github.com/new) and sign in.
2. Name your repository **`portfolio`** (or **`<your-username>.github.io`** for a root domain URL).
3. Keep it **Public**, leave everything else default, and click **Create repository**.
4. On the new repository page, click **uploading an existing file**.
5. Open `Rithish-Portfolio`, select **all files and folders inside it** (`index.html`, `css`, `js`, `assets`, `certificates`, `demos`, `.nojekyll`, `README.md`), and drag them into GitHub.
   - Wait for the upload to finish, then click **Commit changes**.
   - *(Note: GitHub's drag-and-drop uploader works best with nested folders; if any subfolder doesn't upload properly, make sure `css/`, `js/`, `assets/`, `certificates/`, and `demos/learnloop/` appear with the same structure.)*
6. Go to **Settings → Pages**.
7. Under **Build and deployment → Source**, choose **Deploy from a branch**.
8. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
9. Wait 1–2 minutes and refresh — your live URL will appear at:
   - `https://<your-username>.github.io/portfolio/` (if repo is named `portfolio`)
   - or `https://<your-username>.github.io/` (if repo is named `<your-username>.github.io`)

## How to Preview Locally

Double-click `index.html` to open it in any browser, or run a local server for testing.

## Updating Your Portfolio Later

- **Add a new certificate:** drop the PDF into `certificates/`, add a card in `index.html`, and add an entry to `CERTS` in `js/script.js`.
- **Add a new project:** add a card inside `.projects-grid` in `index.html` and add its modal details to `PROJECTS` in `js/script.js`.
