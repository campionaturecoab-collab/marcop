import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { build } from 'esbuild';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
for (const file of ['index.html', 'app.js', 'styles.css', 'tiles.css', 'manifest.webmanifest', 'guida.html']) {
  cpSync(file, `dist/${file}`);
}
await build({ entryPoints: ['identity-recovery.js'], outfile: 'dist/identity-recovery.js', bundle: true, format: 'esm', platform: 'browser', target: 'es2020' });
