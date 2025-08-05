const fs = require('fs');
const path = require('path');

const XML_FILE = path.join(__dirname, 'cot_example.xml');

// Replace these with your actual client, CLIENT_PORT, and CLIENT_HOST definitions
// Example:
const dgram = require('dgram');
const client = dgram.createSocket('udp4');
const CLIENT_PORT = 4349;
const CLIENT_HOST = '192.168.15.6';

client.on('message', (msg, rinfo) => {
  console.log(`Received message from ${rinfo.address}:${rinfo.port}:`);
  console.log(msg.toString());
});

const sendPayload = () => {
  fs.readFile(XML_FILE, (err, data) => {
    if (err) {
      console.error('File read error:', err.message);
      return;
    }
    client.send(data, 0, data.length, CLIENT_PORT, CLIENT_HOST, (err) => {
      if (err) {
        console.error('Send error:', err.message);
        client.close();
      }
    });
  });
};

setInterval(sendPayload, 100);
