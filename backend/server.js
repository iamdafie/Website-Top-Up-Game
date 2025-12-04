const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Backend Vincenzostore berjalan!');
});

app.post('/topup', (req, res) => {
    const { username, game, diamond } = req.body;
    res.json({ success: true, message: `${diamond} diamond untuk ${game} berhasil ditambahkan ke ${username}` });
});

app.listen(PORT () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
