const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const albums = [
    { id: 1, title: "Antyradio Rock", artist: "Różni wykonawcy" },
    { id: 2, title: "Greatest Hits", artist: "Classic Rock" }
];

app.get('/api/albums', (req, res) => {
    res.json(albums);
});

app.listen(port, () => {
    console.log(`Serwer działa na http://localhost:${port}`);
});