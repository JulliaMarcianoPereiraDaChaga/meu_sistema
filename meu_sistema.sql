-- Criar banco de dados
CREATE DATABASE IF NOT EXISTS meu_sistema;
USE meu_sistema;

-- Tabela de Horários
CREATE TABLE horarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    tipo ENUM('estudo', 'treino', 'refeicao') NOT NULL,
    hora TIME NOT NULL,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Notas
CREATE TABLE notas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    conteudo LONGTEXT NOT NULL,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Tarefas
CREATE TABLE tarefas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    tipo ENUM('pessoal', 'escolar') NOT NULL,
    concluida BOOLEAN DEFAULT FALSE,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);