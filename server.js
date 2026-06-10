#!/usr/bin/env node
const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const path = require('path');
const os = require('os');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

app.use(express.static(path.join(__dirname, 'public')));

// Only one broadcaster and one receiver at a time
let peers = { broadcaster: null, receiver: null };
let deviceInfo = {};

wss.on('connection', (ws) => {
  let role = null;
  let keepAliveInterval;

  ws.on('message', (raw) => {
    try {
      const msg = JSON.parse(raw);

      if (msg.type === 'join') {
        role = msg.role;
        peers[role] = ws;
        
        if (msg.device) {
          deviceInfo[role] = msg.device;
          console.log(`[${role}] connected - ${msg.device.userAgent.substring(0, 50)}...`);
        } else {
          console.log(`[${role}] connected`);
        }

        // Start keep-alive ping to prevent disconnects
        keepAliveInterval = setInterval(() => {
          if (ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({ type: 'ping' }));
          }
        }, 30000); // ping every 30 seconds

        // If both sides are connected, tell broadcaster to start and send device info
        if (peers.broadcaster && peers.receiver) {
          console.log('Both connected! Signaling broadcaster to start streaming...');
          peers.broadcaster.send(JSON.stringify({ type: 'start', device: deviceInfo.receiver }));
        }
        return;
      }

      // Relay everything else to the other peer
      const other = role === 'broadcaster' ? peers.receiver : peers.broadcaster;
      if (!other) {
        console.warn(`[${role}] No ${role === 'broadcaster' ? 'receiver' : 'broadcaster'} connected for relay`);
        return;
      }
      if (other.readyState !== WebSocket.OPEN) {
        console.warn(`[${role}] Peer exists but is not OPEN (${other.readyState})`);
        return;
      }
      console.log(`[${role}] relaying message type=${msg.type}`);
      other.send(raw.toString());
    } catch (err) {
      console.error('Message error:', err);
    }
  });

  ws.on('close', () => {
    if (keepAliveInterval) {
      clearInterval(keepAliveInterval);
    }
    if (role) {
      peers[role] = null;
      console.log(`[${role}] disconnected`);
    }
  });
});

function getLocalIP() {
  for (const ifaces of Object.values(os.networkInterfaces())) {
    for (const iface of ifaces) {
      if (iface.family === 'IPv4' && !iface.internal) return iface.address;
    }
  }
  return 'YOUR-PC-IP';
}

const PORT = 3000;
server.listen(PORT, '0.0.0.0', () => {
  const ip = getLocalIP();
  console.log('\n✓ Server started\n');
  console.log(`  PC (broadcaster) → http://localhost:${PORT}/broadcast.html`);
  console.log(`  Phone (receiver) → http://${ip}:${PORT}/receive.html\n`);
});
