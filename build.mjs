// npm run build -> dist/index.html + dist/app.js + dist/assets/*
import * as esbuild from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';

const globals = { react: 'React', 'react-dom/client': 'ReactDOM' };
const outdir = 'dist';
rmSync(outdir, { recursive: true, force: true });
mkdirSync(outdir, { recursive: true });

await esbuild.build({
  entryPoints: ['src/main.jsx'],
  bundle: true,
  outdir,
  entryNames: 'app',
  assetNames: 'assets/[name]-[hash]',
  publicPath: './',
  format: 'iife',
  charset: 'utf8',
  loader: { '.jpg': 'file', '.jpeg': 'file', '.png': 'file', '.webp': 'file' },
  plugins: [{ name: 'cdn-react', setup(b) {
    b.onResolve({ filter: /^react(-dom\/client)?$/ }, (a) => ({ path: a.path, namespace: 'g' }));
    b.onLoad({ filter: /.*/, namespace: 'g' }, (a) => ({ contents: `module.exports = window.${globals[a.path]};` }));
  } }],
});

const css = readFileSync('src/styles.css', 'utf8');
const cdn = 'https://cdnjs.cloudflare.com/ajax/libs';
writeFileSync(`${outdir}/index.html`, `<!doctype html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Кейтеринговое меню</title>
<meta name="description" content="Электронное меню: каталог блюд, технологические карты и КБЖУ.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Playfair+Display:wght@600&family=Noto+Sans:wght@400;600;700&family=Noto+Serif+Display:wght@600&display=swap">
<style>${css}</style>
</head>
<body>
<div id="root"><p style="padding:24px">Загрузка меню…</p></div>
<script src="${cdn}/react/18.3.1/umd/react.production.min.js"></script>
<script src="${cdn}/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
<script src="./app.js"></script>
</body>
</html>`);
