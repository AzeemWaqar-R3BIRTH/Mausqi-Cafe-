import express from 'express';
import fs from 'node:fs';
import path from 'node:path';

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const rootDir = import.meta.dirname;
const distDir = path.resolve(rootDir, 'dist');
const hasDist = fs.existsSync(path.join(distDir, 'index.html'));
const useViteDev = process.env.FORCE_VITE_DEV === 'true' || (process.env.NODE_ENV !== 'production' && !hasDist);

async function startServer() {
  const app = express();

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', app: 'mausqi-cafe-proposal' });
  });

  if (useViteDev) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir, { index: 'index.html' }));
    app.use((req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        return next();
      }
      if (!fs.existsSync(path.join(distDir, 'index.html'))) {
        return res.status(503).send('Application build not found. Run npm run build first.');
      }
      return res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
