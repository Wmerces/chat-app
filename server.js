// server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Servir arquivos estáticos da pasta 'public'
app.use(express.static('public'));

// Quando um usuário se conecta
io.on('connection', (socket) => {
  console.log('Usuário conectado');

  socket.on('chat message', (msg) => {
    console.log('Mensagem recebida:', msg);
    io.emit('chat message', msg); // envia a mensagem para todos os conectados
  });

  socket.on('disconnect', () => {
    console.log('Usuário desconectado');
  });
});

// Iniciar o servidor
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
