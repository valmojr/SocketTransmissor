const net = require('net');
const fs = require('fs');
const path = require('path');

const HOST = '192.168.15.100';
const PORT = 8088;
const PAYLOAD_PATH = path.join(__dirname, 'cot_server.xml');

function sendPayload(socket, payload) {
  socket.write(payload, (err) => {
    if (err) {
      console.error('Error sending payload:', err);
    } else {
      console.log('Payload sent');
    }
  });
}

fs.readFile(PAYLOAD_PATH, 'utf8', (err, payload) => {
  if (err) {
    console.error('Failed to read cot_example.xml:', err);
    process.exit(1);
  }

  const client = new net.Socket();

  client.connect(PORT, HOST, () => {
    console.log(`Connected to ${HOST}:${PORT}`);
    setInterval(() => sendPayload(client, payload), 1000);
  });

  client.on('error', (err) => {
    console.error('Socket error:', err);
    client.destroy();
  });

  client.on('close', () => {
    console.log('Connection closed');
    process.exit(0);
  });
});