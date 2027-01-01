import { spawn } from 'node:child_process';
import { createTarotServer, getLanUrls } from '../server.js';

const port = Number(process.env.PORT || 3456);
const host = process.env.HOST || '0.0.0.0';
let publicUrl = '';

const server = createTarotServer({ getPublicUrl: () => publicUrl });

await new Promise((resolve) => server.listen(port, host, resolve));
console.log(`Local: http://127.0.0.1:${port}`);
for (const u of getLanUrls(port)) {
  console.log(`Wi-Fi/LAN: ${u}`);
}

const cfPaths = [
  'cloudflared',
  'C:\\Program Files (x86)\\cloudflared\\cloudflared.exe',
  'C:\\Program Files\\cloudflared\\cloudflared.exe'
];

function startTunnel(binIdx = 0) {
  if (binIdx >= cfPaths.length) {
    console.log('Khong tim thay cloudflared, chi chay Local + Wi-Fi/LAN.');
    return;
  }
  const child = spawn(cfPaths[binIdx], ['tunnel', '--no-autoupdate', '--url', `http://127.0.0.1:${port}`], {
    stdio: ['ignore', 'pipe', 'pipe']
  });

  const scan = (chunk) => {
    const txt = chunk.toString('utf8');
    const m = txt.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/i);
    if (m && !publicUrl) {
      publicUrl = m[0];
      console.log(`Public 4G/Internet URL: ${publicUrl}`);
    }
  };
  child.stdout.on('data', scan);
  child.stderr.on('data', scan);
  child.on('error', () => startTunnel(binIdx + 1));

  process.on('SIGINT', () => {
    child.kill();
    process.exit(0);
  });
}

startTunnel(0);
