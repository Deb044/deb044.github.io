import { spawn } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const [directory] = process.argv.slice(2);
if (!directory) {
  console.error('Usage: npm run dev:learn -- "<path to your Learning checkout>"');
  process.exit(1);
}

const learningRoot = resolve(directory);
if (!existsSync(learningRoot) || !statSync(learningRoot).isDirectory()) {
  console.error(`Learning directory not found: ${learningRoot}`);
  process.exit(1);
}

const astro = fileURLToPath(new URL('../node_modules/astro/bin/astro.mjs', import.meta.url));
const child = spawn(process.execPath, [astro, 'dev', '--host', '127.0.0.1'], {
  env: { ...process.env, ASTRO_LEARNING_ROOT: learningRoot },
  stdio: 'inherit',
});

child.on('error', (error) => {
  console.error(error.message);
  process.exitCode = 1;
});
child.on('exit', (code) => {
  process.exitCode = code ?? 0;
});
