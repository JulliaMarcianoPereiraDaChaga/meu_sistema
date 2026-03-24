const mysql = require('mysql2/promise');
const dbConfig = require('../config/database.config');

let pool;

async function initializePool() {
    try {
        pool = mysql.createPool(dbConfig);
        console.log('✅ Conexão com MySQL estabelecida!');
        return pool;
    } catch (error) {
        console.error('❌ Erro ao conectar MySQL:', error);
        process.exit(1);
    }
}

async function getConnection() {
    if (!pool) {
        await initializePool();
    }
    return pool.getConnection();
}

// HORÁRIOS
async function criarHorario(nome, tipo, hora) {
    const connection = await getConnection();
    try {
        const query = 'INSERT INTO horarios (nome, tipo, hora) VALUES (?, ?, ?)';
        const [result] = await connection.execute(query, [nome, tipo, hora]);
        return result;
    } finally {
        connection.release();
    }
}

async function obterHorarios() {
    const connection = await getConnection();
    try {
        const query = 'SELECT * FROM horarios ORDER BY hora ASC';
        const [rows] = await connection.execute(query);
        return rows;
    } finally {
        connection.release();
    }
}

async function deletarHorario(id) {
    const connection = await getConnection();
    try {
        const query = 'DELETE FROM horarios WHERE id = ?';
        const [result] = await connection.execute(query, [id]);
        return result;
    } finally {
        connection.release();
    }
}

// NOTAS
async function criarNota(conteudo) {
    const connection = await getConnection();
    try {
        const query = 'INSERT INTO notas (conteudo) VALUES (?)';
        const [result] = await connection.execute(query, [conteudo]);
        return result;
    } finally {
        connection.release();
    }
}

async function obterNotas() {
    const connection = await getConnection();
    try {
        const query = 'SELECT * FROM notas ORDER BY data_criacao DESC';
        const [rows] = await connection.execute(query);
        return rows;
    } finally {
        connection.release();
    }
}

async function deletarNota(id) {
    const connection = await getConnection();
    try {
        const query = 'DELETE FROM notas WHERE id = ?';
        const [result] = await connection.execute(query, [id]);
        return result;
    } finally {
        connection.release();
    }
}

// TAREFAS
async function criarTarefa(nome, tipo, concluida) {
    const connection = await getConnection();
    try {
        const query = 'INSERT INTO tarefas (nome, tipo, concluida) VALUES (?, ?, ?)';
        const [result] = await connection.execute(query, [nome, tipo, concluida ? 1 : 0]);
        return result;
    } finally {
        connection.release();
    }
}

async function obterTarefas() {
    const connection = await getConnection();
    try {
        const query = 'SELECT * FROM tarefas ORDER BY data_criacao DESC';
        const [rows] = await connection.execute(query);
        return rows;
    } finally {
        connection.release();
    }
}

async function toggleTarefa(id) {
    const connection = await getConnection();
    try {
        const query = 'UPDATE tarefas SET concluida = NOT concluida WHERE id = ?';
        const [result] = await connection.execute(query, [id]);
        return result;
    } finally {
        connection.release();
    }
}

async function deletarTarefa(id) {
    const connection = await getConnection();
    try {
        const query = 'DELETE FROM tarefas WHERE id = ?';
        const [result] = await connection.execute(query, [id]);
        return result;
    } finally {
        connection.release();
    }
}

module.exports = {
    initializePool,
    // Horários
    criarHorario,
    obterHorarios,
    deletarHorario,
    // Notas
    criarNota,
    obterNotas,
    deletarNota,
    // Tarefas
    criarTarefa,
    obterTarefas,
    toggleTarefa,
    deletarTarefa
};