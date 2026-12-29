const express = require('express');
const app = express();

app.get('/api/health', (req, res) => {
    res.json({
        status: 'UP',
        service: 'nginx-portfolio-backend'
    });
});

app.listen(5000, '127.0.0.1', () => {
    console.log('Backend running on port 5000');
});
