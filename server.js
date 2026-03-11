const WebSocket = require('ws');

const port = process.env.PORT || 8081;

const wss = new WebSocket.Server({ port });

wss.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`\n❌ Port ${port} is already in use.`);
        console.error(`   Run this to fix it:  taskkill /IM node.exe /F`);
        console.error(`   Then restart the server: node server.js\n`);
    } else {
        console.error('WebSocket server error:', err);
    }
    process.exit(1);
});

wss.on('listening', () => {
    console.log(`✅ WebSocket server running on port ${port}`);
});

wss.on('connection', function connection(ws) {

    console.log("New client connected");

    ws.on('message', function incoming(message) {
        console.log("received:", message.toString());

        // broadcast message to all clients
        wss.clients.forEach(function each(client) {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message.toString());
            }
        });
    });

    ws.on('close', () => {
        console.log("Client disconnected");
    });

    ws.send("Connected to chat server");
});