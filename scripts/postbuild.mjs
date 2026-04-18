import { copyFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const rootDir = fileURLToPath(new URL('..', import.meta.url));
const distWebComponentDir = resolve(rootDir, 'dist', 'web-component');

await mkdir(distWebComponentDir, { recursive: true });
await copyFile(
	resolve(rootDir, 'web-component', 'JetBrainsMono.ttf'),
	resolve(distWebComponentDir, 'JetBrainsMono.ttf'),
);
