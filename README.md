# MyPortfolio

Personal portfolio of Daan Hertveldt, built with React and Vite and deployed to GitHub Pages
at https://daanhertveldt.github.io/MyPortfolio/.

## Run it locally

```bash
npm install
npm run dev
```

Then open the link Vite prints (usually http://localhost:5173/MyPortfolio/).

## Updating content

- **New project:** add an image to `public/images/projects/` and an entry to `src/data/projects.jsx`.
  Set `featured: true` to show it as a case study (with `lede`, `role`, `problem`, `approach`, `result`);
  otherwise it appears as a compact row with its `description`.
- **New skill:** add it to the stack table in `src/data/skills.js`, with the ids of the projects where you used it.
- **New blog post:** write the body as HTML in `src/content/blog/<slug>.html` and add an entry to `src/data/blog.js`.

## Deploying

Every push to `main` runs `.github/workflows/static.yml`, which builds the site and publishes the `dist` folder.

## Design

Fonts are Archivo (headings, interface) and Source Serif 4 (reading text), bundled through `@fontsource-variable`.
All colours are CSS variables at the top of `src/styles.css`, with a separate palette for dark mode.
