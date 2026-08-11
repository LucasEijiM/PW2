const express = require('express');
const rotasUsuarios = require('./routes/rotasUsuarios');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.json({ mensagem: 'Servidor rodando' });
});

app.use('/api', rotasUsuarios);
app.use(rotasUsuarios);

app.use((req, res) => {
    res.status(404).json({ erro: 'Rota não encontrada' });
});

app.listen(3000, () => {
    console.log('Servidor modularizado rodando na porta 3000');
});