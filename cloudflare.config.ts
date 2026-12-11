// Set CLOUDFLARE_WORKER_NAME when deploying to an existing Worker.
export default {
  worker: { name: process.env.CLOUDFLARE_WORKER_NAME ?? 'zaha-showcase', compatibilityDate: '2026-12-10' },
};
