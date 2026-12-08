# For Kitty ♡ — Digital Love Letter

A beginner-friendly romantic website built with plain HTML, CSS, and JavaScript.

## Folder structure

```text
for_kitty_love_letter/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Open in VS Code

1. Extract `for_kitty_love_letter.zip`.
2. Open VS Code.
3. Choose **File → Open Folder**.
4. Select the extracted `for_kitty_love_letter` folder.
5. Open `index.html`.
6. To preview, double-click `index.html` in File Explorer, or use the VS Code Live Server extension.

No build tools or package installation are required. An internet connection is used only for the Google Fonts import; the rest of the page works locally.

## Personalize the letter

Open `index.html` and find the `<div class="letter-copy" id="letterCopy">` section. Edit the paragraphs and the signature to make the letter sound like you.

You can change the name “Kitty” by searching for `Kitty` in `index.html` and replacing it.

## Change the colors

Open `css/style.css` and edit the color variables near the top:

```css
:root {
  --pink: #f4a9c4;
  --pink-deep: #d96d9b;
  --pink-light: #ffe8f0;
  --cream: #fffaf8;
}
```

## Publish with GitHub Pages

1. Sign in to GitHub and create a **new public repository**, for example `for-kitty`.
2. In the repository, choose **Add file → Upload files**.
3. Upload the contents of the extracted project folder (upload `index.html`, plus the `css` and `js` folders). Do not upload only the ZIP file.
4. Commit the files to the `main` branch.
5. Open the repository's **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Choose branch **main** and folder **/(root)**, then click **Save**.
8. Wait a minute or two. GitHub will show the published website address in the Pages section. Open it to test, then send that link to Kitty.

The site entry file must be named `index.html` and must be at the repository root.

## Notes

- The music button creates a gentle synthesized chime using the browser's Web Audio API. Browsers require a user click before audio can start.
- The letter text is a starter draft. Make it personal before sharing.
- You can update the project later by editing files and committing the changes to GitHub.
