# The Last Saturday of the 90s

A nostalgic 90s football trivia game built as a simple static website.

## How to use

Open `index.html` locally, or upload the whole folder to GitHub Pages, Netlify, Vercel, or any static hosting platform.

## GitHub Pages setup

1. Create a new GitHub repository.
2. Upload these files:
   - `index.html`
   - `style.css`
   - `script.js`
   - `questions.js`
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Save.

Your game will be available at:

`https://YOUR-USERNAME.github.io/YOUR-REPOSITORY-NAME/`

## Editing questions

Open `questions.js` and add/edit questions.

Multiple choice format:

```js
{
  round: "Football Italia",
  type: "mc",
  q: "Which UK channel made Football Italia famous?",
  options: ["BBC Two", "ITV", "Channel 4", "Sky One"],
  answer: "Channel 4"
}
```

Typed answer format:

```js
{
  round: "Complete The Lineup",
  type: "text",
  q: "Yorke and ______",
  answer: "Andy Cole",
  aliases: ["Cole"]
}
```
