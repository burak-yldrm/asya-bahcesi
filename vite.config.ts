import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Relative base ensures assets, audio, and PWA work seamlessly on both root domains and GitHub Pages subpaths
export default defineConfig({
  base: './',
  plugins: [react()],
});
