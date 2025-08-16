import app from './app';
import http from 'http';
import { Server } from 'socket.io';
import { config } from 'dotenv';

// Load environment variables from .env file
config();

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// WebSocket setup for real-time communication
io.on('connection', (socket) => {
  console.log('New WebSocket connection');
  // Handle WebSocket events here
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});