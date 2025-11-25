const express = require('express');
const app = express();
const PORT = 5000;

app.get('/', (req, res) => {
    res.send('Test Server Running');
});

app.listen(PORT, () => {
    console.log(`Test Server running on port ${PORT}`);
});
