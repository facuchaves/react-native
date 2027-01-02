const { spawn, spawnSync } = require('child_process');
const net = require('net');
const path = require('path');

const PORT = 18099;

function portOpen() {
  return new Promise(resolve => {
    const socket = net.connect({ host: '127.0.0.1', port: PORT }, () => {
      socket.end();
      resolve(true);
    });
    socket.on('error', () => resolve(false));
  });
}

async function ensureDeviceServer() {
  spawnSync('pkill', ['-f', 'device-server.js']);
  await new Promise(resolve => setTimeout(resolve, 100));

  const child = spawn(process.execPath, [path.join(__dirname, 'device-server.js')], {
    detached: true,
    stdio: 'ignore',
    env: process.env,
  });
  child.unref();

  for (let attempt = 0; attempt < 20; attempt += 1) {
    if (await portOpen()) {
      return;
    }
    await new Promise(resolve => setTimeout(resolve, 50));
  }

  throw new Error('No arrancó el helper rápido del dispositivo');
}

module.exports = { ensureDeviceServer, PORT };
