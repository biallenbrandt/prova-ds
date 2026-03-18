const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.static('public'));

class HardwareEngine {
    gerarDados() {
        return {
            cpu: Math.floor(Math.random() * 101),
            ram: Math.floor(Math.random() * 17),
            temp: Math.floor(Math.random() * (90 - 30 + 1)) + 30
        };
    }
}

const engine = new HardwareEngine();

app.get('/api/status', (req, res) => {
    res.json(engine.gerarDados());
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});