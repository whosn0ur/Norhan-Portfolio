# Norhan Hazem · Portfolio

My data analyst portfolio, built with React + Vite.

## Run it on your computer

You need [Node.js](https://nodejs.org) (version 20 or newer).

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Put it online (Vercel, free)

1. Create a GitHub repository and upload everything in this folder to it.
2. Go to https://vercel.com, sign in with GitHub and click **Add New → Project**.
3. Pick the repository and click **Deploy**. Vercel detects Vite by itself
   (build command `npm run build`, output folder `dist`).

`vercel.json` is already set up so links like `/projects` work when someone
opens or refreshes them directly.

## Where to change things

- `src/data.js` – all the text: projects, experience, skills, education, links.
- `public/Norhan_Hazem_CV.pdf` – the CV behind every "My CV" button. Replace it with
  a new file of the same name to update it.
- `src/scene/City.jsx` – the city drawing on the home page.
