const localtunnel = require('localtunnel');
const fs = require('fs');
const path = require('path');

(async () => {
  try {
    console.log("Initializing tunnel client...");
    const tunnel = await localtunnel({ port: 8080, subdomain: 'neon-arcade-' + Math.floor(Math.random() * 900000 + 100000) });

    console.log("Tunnel URL established:", tunnel.url);
    const targetPath = path.join(__dirname, 'tunnel_url.txt');
    fs.writeFileSync(targetPath, tunnel.url, "utf-8");

    tunnel.on('close', () => {
      console.log("Tunnel closed");
    });
  } catch (err) {
    console.error("Tunnel error:", err);
    const targetPath = path.join(__dirname, 'tunnel_url.txt');
    fs.writeFileSync(targetPath, "ERROR: " + err.message, "utf-8");
  }
})();
