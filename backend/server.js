const express = require('express');
const cors = require('cors');
const http = require('http');
const { simulateStep } = require('./networkSimulator');

const app = express();
const server = http.createServer(app);
const io = require('socket.io')(server, {
  cors: {
    origin: '*'
  }
});

app.use(cors());

io.on('connection', (socket) => {
  console.log('✅ Client connected');
});

// Run simulation every second
setInterval(() => {
  simulateStep(io);
}, 1000);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
