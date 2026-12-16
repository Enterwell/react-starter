import svgr from 'vite-plugin-svgr';
import { defineConfig } from 'vite';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [svgr({ include: '**/public/icons/*.svg' })]
});
