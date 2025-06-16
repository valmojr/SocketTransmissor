const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const XML_FILE = path.join(__dirname, 'cot_example.xml');

client.on('message', (msg, rinfo) => {
  console.log(`Received message from ${rinfo.address}:${rinfo.port}:`);
  console.log(msg.toString());
});

rl.on('line', () => {
  fs.readFile(XML_FILE, (err, data) => {
    if (err) {
      console.error('File read error:', err.message);
      rl.prompt();
      return;
    }
    client.send(data, 0, data.length, CLIENT_PORT, CLIENT_HOST, (err) => {
      if (err) {
        console.error('Send error:', err.message);
        rl.close();
        client.close();
      }
      rl.prompt();
    });
  });
});
