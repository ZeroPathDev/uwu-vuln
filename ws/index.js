const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8080 });

// RCE
wss.on('connection', ws => {
  ws.on('message', () => {
    ws.close(1008, 'Message processing is disabled');
  });
});

console.log('WS vuln on port 8080');