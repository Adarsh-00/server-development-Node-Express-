const express = require('express');

const app = express();
const PORT = 8080;

app.get('/', (req, res) => {
  res.send('welcome to the Express server!, Home page');
});

app.get('/about', (req, res) => {
    res.send('lcome to the Express server!, About page');
});

app.listen(PORT, () => {
    console.log(`app is running on http://localhost:${PORT}`);
});