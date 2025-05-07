// server.js
const express = require('express');
const fs = require('fs');
const app = express();

app.get('/log', (req, res) => {
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    console.log("IP reçue :", ip);

    fs.appendFileSync('ips.txt', ip + '\n');
    res.send('<h1>Merci pour ta visite !</h1>');
});

app.listen(3000, () => {
    console.log('Serveur lancé sur http://localhost:3000');
});
