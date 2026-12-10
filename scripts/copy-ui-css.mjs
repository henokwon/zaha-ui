import { copyFile, mkdir } from 'node:fs/promises';
await mkdir('packages/zaha-ui/dist', { recursive: true });
await copyFile('packages/zaha-ui/src/styles.css', 'packages/zaha-ui/dist/styles.css');
