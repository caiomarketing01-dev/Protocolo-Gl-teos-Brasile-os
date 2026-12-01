import { defineConfig } from 'vite';
import fs from 'node:fs';

// O quiz clonado vive em public/q. No build, o CSS e o JS são embutidos direto no index.html:
// a página abre com 1 requisição só (sem esperar app.css e app.js).
const inlineQuiz = () => ({
  name: 'inline-quiz',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html) {
      const css = fs.readFileSync('public/q/app.css', 'utf8');
      const js = fs.readFileSync('public/q/app.js', 'utf8').replace(/<\/script/gi, '<\\/script');
      const cssTag = '<link rel="stylesheet" href="/q/app.css" />';
      const jsTag = '<script src="/q/app.js" defer></script>';
      if (!html.includes(cssTag) || !html.includes(jsTag)) throw new Error('inline-quiz: tags não encontradas no index.html');
      return html.replace(cssTag, () => `<style>${css}</style>`).replace(jsTag, () => `<script>${js}</script>`);
    },
  },
});

export default defineConfig({
  plugins: [inlineQuiz()],
  build: { outDir: 'dist' },
});
