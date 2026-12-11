import { mkdir, readFile, writeFile } from 'node:fs/promises';
await mkdir('packages/zaha-ui/dist', { recursive: true });
const tokens = await readFile('packages/zaha-core/tokens.css', 'utf8');
const components = await readFile('packages/zaha-core/components.css', 'utf8');
await writeFile('packages/zaha-ui/dist/styles.css', tokens + components);

const declarations = 'packages/zaha-ui/dist/index.d.ts';
await writeFile(declarations, (await readFile(declarations, 'utf8')).replaceAll('./dialog.tsx', './dialog.js').replaceAll('./navigation.tsx', './navigation.js'));
