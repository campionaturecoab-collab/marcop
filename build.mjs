import { cpSync, mkdirSync, rmSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
for (const file of ['index.html', 'app.js', 'styles.css', 'tiles.css', 'manifest.webmanifest', 'guida.html']) {
  cpSync(file, `dist/${file}`);
}
