const socketIo = require('socket.io');

let io;

exports.initSocket = (server) => {
  io = socketIo(server, {
    cors: {
      origin: process.env.FRONTEND_URL || "http://localhost:5173",
      methods: ["GET", "POST"]
    }
  });

  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    socket.on('join-vessel-updates', (vesselId) => {
      socket.join(`vessel-${vesselId}`);
    });

    socket.on('join-cargo-updates', (cargoId) => {
      socket.join(`cargo-${cargoId}`);
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });
  });

  return io;
};

exports.getIO = () => {
  if (!io) {
    throw new Error('Socket.io not initialized');
  }
  return io;
}; 