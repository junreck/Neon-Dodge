const http = require('http');
const fs = require('fs');
const path = require('path');

const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2'
};

const server = http.createServer((req, res) => {
  // Decode URL to handle spaces/special characters
  const decodedUrl = decodeURIComponent(req.url.split('?')[0]);
  let filePath = path.join(__dirname, decodedUrl === '/' ? 'index.html' : decodedUrl);
  
  fs.readFile(filePath, (err, content) => {
    if (err) {
      const ext = path.extname(filePath).toLowerCase();
      if (ext === '.woff2') {
        const baseName = path.basename(filePath);
        const fallbackPath = path.join(__dirname, 'assets', 'fonts', baseName);
        fs.readFile(fallbackPath, (errFallback, contentFallback) => {
          if (errFallback) {
            console.log(`[404] ${req.url}`);
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('File not found');
          } else {
            console.log(`[200] (Fallback) ${req.url} -> assets/fonts/${baseName}`);
            res.writeHead(200, { 
              'Content-Type': 'font/woff2',
              'Cache-Control': 'no-cache',
              'Access-Control-Allow-Origin': '*'
            });
            res.end(contentFallback);
          }
        });
      } else {
        console.log(`[404] ${req.url}`);
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('File not found');
      }
    } else {
      const ext = path.extname(filePath).toLowerCase();
      const contentType = mimeTypes[ext] || 'application/octet-stream';
      console.log(`[200] ${req.url} - ${contentType}`);
      res.writeHead(200, { 
        'Content-Type': contentType,
        'Cache-Control': 'no-cache',
        'Access-Control-Allow-Origin': '*'
      });
      res.end(content);
    }
  });
});

server.listen(8080, '0.0.0.0', () => {
  console.log('Node.js static server running at http://0.0.0.0:8080/');
});

