const express = require('express');
const path = require('path');

const app = express();
const PORT = 8080;

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'home.html'));
});

app.get('/about', (req, res)=> {
    res.sendFile(path.join(__dirname, 'contact.html'));
});


app.listen(PORT, () => {
    console.log(`app is running on http://localhost:${PORT}`);
});