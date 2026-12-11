// GitHub Pages has no SPA routing. Serving the app as 404.html lets links like
// /MyPortfolio/blog/some-post load the React app, which then shows the right page.
import { copyFileSync } from 'node:fs';

copyFileSync('dist/index.html', 'dist/404.html');
console.log('Copied dist/index.html to dist/404.html');
