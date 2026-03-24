const express = require('express');
const router = express.Router();
const db = require('./database');

// ===== HORÁRIOS =====
router.post('/horarios', async (req, res) => {
    try {
        const { nome, tipo, hora } = req.body;
        
        if (!nome || !tipo || !hora) {
            return res.status(400).json({ erro: 'Campos obrigatórios faltando' });
        }

        await db.criarHorario(nome, tipo, hora);
        res.json({ mensagem: 'Horário adicionado com sucesso!' });
    } catch (error) {
        console.error('Erro:', error);
        res.status(500).json({ erro: error.message });
    }
});

router.get('/horarios', async (req, res) => {
    try {
        const horarios = await db.obterHorarios();
        res.json(horarios);
    } catch (error) {
        console.error('Erro:', error);
        res.status(500).json({ erro: error.message });
    }
});

router.delete('/horarios/:id', async (req, res) => {
    try {
        await db.deletarHorario(req.params.id);
        res.json({ mensagem: 'Horário deletado!' });
    } catch (error) {
        console.error('Erro:', error);
        res.status(500).json({ erro: error.message });
    }
});

// ===== NOTAS =====
router.post('/notas', async (req, res) => {
    try {
        const { conteudo } = req.body;
        
        if (!conteudo) {
            return res.status(400).json({ erro: 'Conteúdo da nota é obrigatório' });
        }

        await db.criarNota(conteudo);
        res.json({ mensagem: 'Nota adicionada com sucesso!' });
    } catch (error) {
        console.error('Erro:', error);
        res.status(500).json({ erro: error.message });
    }
});

router.get('/notas', async (req, res) => {
    try {
        const notas = await db.obterNotas();
        res.json(notas);
    } catch (error) {
        console.error('Erro:', error);
        res.status(500).json({ erro: error.message });
    }
});

router.delete('/notas/:id', async (req, res) => {
    try {
        await db.deletarNota(req.params.id);
        res.json({ mensagem: 'Nota deletada!' });
    } catch (error) {
        console.error('Erro:', error);
        res.status(500).json({ erro: error.message });
    }
});

// ===== TAREFAS =====
router.post('/tarefas', async (req, res) => {
    try {
        const { nome, tipo, concluida } = req.body;
        
        if (!nome || !tipo) {
            return res.status(400).json({ erro: 'Campos obrigatórios faltando' });
        }

        await db.criarTarefa(nome, tipo, concluida || false);
        res.json({ mensagem: 'Tarefa adicionada com sucesso!' });
    } catch (error) {
        console.error('Erro:', error);
        res.status(500).json({ erro: error.message });
    }
});

router.get('/tarefas', async (req, res) => {
    try {
        const tarefas = await db.obterTarefas();
        res.json(tarefas);
    } catch (error) {
        console.error('Erro:', error);
        res.status(500).json({ erro: error.message });
    }
});

router.put('/tarefas/:id/toggle', async (req, res) => {
    try {
        await db.toggleTarefa(req.params.id);
        res.json({ mensagem: 'Tarefa atualizada!' });
    } catch (error) {
        console.error('Erro:', error);
        res.status(500).json({ erro: error.message });
    }
});

router.delete('/tarefas/:id', async (req, res) => {
    try {
        await db.deletarTarefa(req.params.id);
        res.json({ mensagem: 'Tarefa deletada!' });
    } catch (error) {
        console.error('Erro:', error);
        res.status(500).json({ erro: error.message });
    }
});

module.exports = router;