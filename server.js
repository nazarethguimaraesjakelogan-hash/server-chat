const http = require('http');
const { WebSocketServer, WebSocket } = require('ws');
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Rediscovered Maps — servidor de chat ativo.');
});
const chat = new WebSocketServer({ server });
let nextGuest = 1;
const recent = [];
function broadcast(message) {
  const data = JSON.stringify(message);
  for (const client of chat.clients) {
    if (client.readyState === WebSocket.OPEN) client.send(data);
  }
}
chat.on('connection', client => {
  const name = 'Jogador ' + nextGuest++;
  client.send(JSON.stringify({ type: 'welcome', name, messages: recent }));
  client.on('message', raw => {
    let message;
    try { message = JSON.parse(raw.toString()); } catch { return; }
    if (message.type !== 'chat' || typeof message.text !== 'string') return;
    const text = message.text.trim().slice(0, 240);
    if (!text) return;
    const entry = { name, text, time: Date.now() };
    recent.push(entry);
    if (recent.length > 60) recent.shift();
    broadcast({ type: 'message', entry });
  });
});
server.listen(process.env.PORT || 3000, '0.0.0.0');
