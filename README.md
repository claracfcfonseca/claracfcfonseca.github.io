# Clara Fonseca — Portfólio

Mobile-first portfolio built with **Vite + React** (plain CSS, no UI framework).

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera /dist
npm run preview  # serve o build
```

> Vite 5 is pinned because this machine runs Node 18. On Node 20.19+ you can upgrade to Vite 6/7.

## Editar conteúdo

All text lives in `src/data/cv.js`:

- **Projetos**: replace the placeholder entries. Optional fields: `image` (put files in `public/`, e.g. `/projeto-1.jpg`) and `href` (link to a case study, Behance, Figma, etc.). Remove `placeholder: true`.
- **Telefone**: hidden by default because the site is public. Set `showPhone: true` to show it.

## Deploy

`npm run build` produces static files in `dist/`. Deploy them to Vercel, Netlify or GitHub Pages; each detects Vite automatically.
