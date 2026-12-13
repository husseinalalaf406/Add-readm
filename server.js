const express = require('express');
const path = require('path');
const fs = require('fs');
const setupProxy = require('./src/setupProxy');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

// Health check endpoint
app.get('/healthz', (req, res) => {
  res.status(200).json({ ok: true });
});

// Mount server-side TMDB & AI proxy routes
setupProxy(app);

// Serve built production bundle (build/ or dist/)
const buildDir = fs.existsSync(path.join(__dirname, 'build', 'index.html'))
  ? path.join(__dirname, 'build')
  : path.join(__dirname, 'dist');

app.use(express.static(buildDir));

// SPA fallback for client-side React Router routes
app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return next();
  }
  const indexPath = path.join(buildDir, 'index.html');
  if (fs.existsSync(indexPath)) {
    return res.sendFile(indexPath);
  }
  return res.status(404).send('Production build not found. Run npm run build first.');
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
