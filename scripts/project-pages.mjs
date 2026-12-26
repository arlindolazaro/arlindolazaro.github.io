// GitHub Pages não conhece as rotas: cria um index.html por projecto e um 404.html
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';

const data = readFileSync('src/data/projectData.tsx', 'utf8');
for (const [, slug] of data.matchAll(/slug: '([a-z0-9-]+)'/g)) {
  mkdirSync(`dist/projectos/${slug}`, { recursive: true });
  copyFileSync('dist/index.html', `dist/projectos/${slug}/index.html`);
}
copyFileSync('dist/index.html', 'dist/404.html');
