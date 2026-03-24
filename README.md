# 📅 Meu Sistema - Organizar Dia a Dia

Um sistema web completo para organizar seus horários de estudo, treino, refeições, notas e tarefas com backend em Node.js e banco de dados MySQL.

## 💡 Ideia

Sistema minimalista e focado que funciona como sua agenda pessoal com:

- **📚 Horários**: Organize estudo, treino e refeições
- **📝 Notas**: Bloco de notas para anotações rápidas
- **✅ Tarefas**: Check list de tarefas pessoais e escolares

## 🛠️ Tecnologias

- **Front-end**: HTML, CSS, JavaScript
- **Back-end**: Node.js + Express
- **Banco de Dados**: MySQL 8.0+
- **API**: REST com CORS

## 📋 Requisitos

- Node.js v14+
- MySQL 8.0+
- Git (opcional)

## ⚡ Instalação Rápida

### 1. Criar Banco de Dados

```sql
CREATE DATABASE IF NOT EXISTS meu_sistema;
USE meu_sistema;

CREATE TABLE horarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    tipo ENUM('estudo', 'treino', 'refeicao') NOT NULL,
    hora TIME NOT NULL,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE notas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    conteudo LONGTEXT NOT NULL,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tarefas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    tipo ENUM('pessoal', 'escolar') NOT NULL,
    concluida BOOLEAN DEFAULT FALSE,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);