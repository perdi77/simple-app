const express = require('express');
const app = express();
const port = process.env.PORT || 8080;

app.get('/', (req, res) => {
    res.send(`
        <h1>Aplikasi Sederhana Berjalan 🚀</h1>
        <p>Ini aplikasi Node.js sederhana untuk proyek System Integrator.</p>
    `);
});

app.listen(port, () => console.log(`Server running on port ${port}`));
