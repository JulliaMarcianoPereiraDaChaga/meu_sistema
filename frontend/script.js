const API = 'http://localhost:3001/api';

// ===== MUDANÇA DE ABAS =====
function mudarAba(abaId) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
    document.getElementById(abaId).classList.add('active');
    event.target.classList.add('active');
    
    if (abaId === 'horarios') carregarHorarios();
    if (abaId === 'notas') carregarNotas();
    if (abaId === 'tarefas') carregarTarefas();
}

// ===== HORÁRIOS =====
async function adicionarHorario() {
    const nome = document.getElementById('nomeHorario').value;
    const tipo = document.getElementById('tipoHorario').value;
    const hora = document.getElementById('horaHorario').value;

    if (!nome || !hora) {
        alert('Preencha todos os campos!');
        return;
    }

    try {
        const response = await fetch(`${API}/horarios`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome, tipo, hora })
        });
        
        if (response.ok) {
            document.getElementById('nomeHorario').value = '';
            document.getElementById('horaHorario').value = '';
            carregarHorarios();
        } else {
            alert('Erro ao adicionar horário');
        }
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro de conexão com o servidor');
    }
}

async function carregarHorarios() {
    try {
        const response = await fetch(`${API}/horarios`);
        const horarios = await response.json();
        const lista = document.getElementById('listaHorarios');
        lista.innerHTML = '';

        if (horarios.length === 0) {
            lista.innerHTML = '<p style="text-align: center; color: #999;">Nenhum horário adicionado</p>';
            return;
        }

        horarios.forEach(h => {
            const emojis = { estudo: '📚', treino: '💪', refeicao: '🍽️' };
            lista.innerHTML += `
                <div class="item">
                    <div class="item-content">
                        <div class="item-titulo">${h.nome}</div>
                        <div class="item-detalhes">
                            <span class="item-tipo">${emojis[h.tipo]} ${h.tipo}</span>
                            <span class="item-hora">⏰ ${h.hora}</span>
                        </div>
                    </div>
                    <div class="item-acoes">
                        <button class="btn-deletar" onclick="deletarHorario(${h.id})">Deletar</button>
                    </div>
                </div>
            `;
        });
    } catch (error) {
        console.error('Erro:', error);
    }
}

async function deletarHorario(id) {
    if (!confirm('Tem certeza?')) return;
    try {
        await fetch(`${API}/horarios/${id}`, { method: 'DELETE' });
        carregarHorarios();
    } catch (error) {
        console.error('Erro:', error);
    }
}

// ===== NOTAS =====
async function adicionarNota() {
    const conteudo = document.getElementById('conteudoNota').value;

    if (!conteudo) {
        alert('Escreva algo na nota!');
        return;
    }

    try {
        const response = await fetch(`${API}/notas`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ conteudo })
        });
        
        if (response.ok) {
            document.getElementById('conteudoNota').value = '';
            carregarNotas();
        } else {
            alert('Erro ao adicionar nota');
        }
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro de conexão com o servidor');
    }
}

async function carregarNotas() {
    try {
        const response = await fetch(`${API}/notas`);
        const notas = await response.json();
        const lista = document.getElementById('listaNotas');
        lista.innerHTML = '';

        if (notas.length === 0) {
            lista.innerHTML = '<p style="text-align: center; color: #999;">Nenhuma nota adicionada</p>';
            return;
        }

        notas.forEach(n => {
            const data = new Date(n.data_criacao).toLocaleDateString('pt-BR');
            const conteudoPreview = n.conteudo.substring(0, 100) + (n.conteudo.length > 100 ? '...' : '');
            lista.innerHTML += `
                <div class="item">
                    <div class="item-content">
                        <div class="item-titulo">📝 Nota</div>
                        <div class="item-detalhes">${conteudoPreview}</div>
                        <div class="item-detalhes" style="margin-top: 8px; color: #bbb;">${data}</div>
                    </div>
                    <div class="item-acoes">
                        <button class="btn-deletar" onclick="deletarNota(${n.id})">Deletar</button>
                    </div>
                </div>
            `;
        });
    } catch (error) {
        console.error('Erro:', error);
    }
}

async function deletarNota(id) {
    if (!confirm('Tem certeza?')) return;
    try {
        await fetch(`${API}/notas/${id}`, { method: 'DELETE' });
        carregarNotas();
    } catch (error) {
        console.error('Erro:', error);
    }
}

// ===== TAREFAS =====
async function adicionarTarefa() {
    const nome = document.getElementById('nomeTarefa').value;
    const tipo = document.getElementById('tipoTarefa').value;

    if (!nome) {
        alert('Escreva uma tarefa!');
        return;
    }

    try {
        const response = await fetch(`${API}/tarefas`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome, tipo, concluida: false })
        });
        
        if (response.ok) {
            document.getElementById('nomeTarefa').value = '';
            carregarTarefas();
        } else {
            alert('Erro ao adicionar tarefa');
        }
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro de conexão com o servidor');
    }
}

async function carregarTarefas() {
    try {
        const response = await fetch(`${API}/tarefas`);
        const tarefas = await response.json();
        const lista = document.getElementById('listaTarefas');
        lista.innerHTML = '';

        if (tarefas.length === 0) {
            lista.innerHTML = '<p style="text-align: center; color: #999;">Nenhuma tarefa adicionada</p>';
            return;
        }

        tarefas.forEach(t => {
            const emojis = { pessoal: '👤', escolar: '🎓' };
            const classe = t.concluida ? 'completado' : '';
            lista.innerHTML += `
                <div class="item ${classe}">
                    <div class="item-content">
                        <div class="item-titulo">${t.nome}</div>
                        <div class="item-detalhes">
                            <span class="item-tipo">${emojis[t.tipo]} ${t.tipo}</span>
                        </div>
                    </div>
                    <div class="item-acoes">
                        <button class="btn-check ${t.concluida ? 'checked' : ''}" onclick="toggleTarefa(${t.id})">
                            ${t.concluida ? '✓ Feito' : 'Fazer'}
                        </button>
                        <button class="btn-deletar" onclick="deletarTarefa(${t.id})">Deletar</button>
                    </div>
                </div>
            `;
        });
    } catch (error) {
        console.error('Erro:', error);
    }
}

async function toggleTarefa(id) {
    try {
        const response = await fetch(`${API}/tarefas/${id}/toggle`, { method: 'PUT' });
        if (response.ok) carregarTarefas();
    } catch (error) {
        console.error('Erro:', error);
    }
}

async function deletarTarefa(id) {
    if (!confirm('Tem certeza?')) return;
    try {
        await fetch(`${API}/tarefas/${id}`, { method: 'DELETE' });
        carregarTarefas();
    } catch (error) {
        console.error('Erro:', error);
    }
}

// Carrega dados ao abrir
window.addEventListener('load', () => {
    carregarHorarios();
    carregarNotas();
    carregarTarefas();
});