import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
await mkdir('packages/zaha-ui/dist', { recursive: true });
await copyFile('packages/zaha-ui/src/styles.css', 'packages/zaha-ui/dist/styles.css');

const declarations = 'packages/zaha-ui/dist/index.d.ts';
await writeFile(declarations, (await readFile(declarations, 'utf8')).replaceAll('./dialog.tsx', './dialog.js').replaceAll('./navigation.tsx', './navigation.js'));
