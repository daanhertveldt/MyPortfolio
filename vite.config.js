import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is served from https://daanhertveldt.github.io/MyPortfolio/
export default defineConfig({
  base: '/MyPortfolio/',
  plugins: [react()],
});
