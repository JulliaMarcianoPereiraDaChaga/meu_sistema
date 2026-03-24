const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./database');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Inicializar pool de conexões
db.initializePool().then(() => {
    console.log('✅ Pool de conexões MySQL inicializado!');
});

// Rotas
app.use('/api', routes);

// Rota de teste
app.get('/health', (req, res) => {
    res.json({ status: '✅ Servidor funcionando!' });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    console.log(`📊 Banco de dados: MySQL`);
});