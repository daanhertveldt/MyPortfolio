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
- **New skill:** add it to `src/data/skills.js` with an Iconify icon name (find one at https://icon-sets.iconify.design),
  then run `npm run icons` once. Icons are bundled into the site, nothing is loaded from an icon API.
- **New blog post:** write the body as HTML in `src/content/blog/<slug>.html` and add an entry to `src/data/blog.js`.

## Deploying

Every push to `main` runs `.github/workflows/static.yml`, which builds the site and publishes the `dist` folder.
