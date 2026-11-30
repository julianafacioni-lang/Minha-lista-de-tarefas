const tarefas = [];

function Enviar() {
    const campoNome = document.getElementById("nome");
    const campoDesc = document.getElementById("desc");

    const nome = campoNome.value.trim();
    const descricao = campoDesc.value.trim();

    if (nome === "") {
        alert("Informe o nome da atividade.");
        campoNome.focus();
        return;
    }

    tarefas.push({ nome: nome, descricao: descricao });

    campoNome.value = "";
    campoDesc.value = "";
    campoNome.focus();

    listarAtividades();
}

function listarAtividades() {
    const lista = obterLista();
    lista.innerHTML = "";

    if (tarefas.length === 0) {
        const item = document.createElement("li");
        item.textContent = "Nenhuma tarefa cadastrada.";
        lista.appendChild(item);
        return;
    }

    
    const ordenadas = [...tarefas].sort((a, b) =>
        a.nome.localeCompare(b.nome, "pt-BR")
    );

    ordenadas.forEach((tarefa) => {
        const item = document.createElement("li");
        item.textContent = tarefa.descricao
            ? `${tarefa.nome} - ${tarefa.descricao}`
            : tarefa.nome;
        lista.appendChild(item);
    });
}

function removerUltimo() {
    if (tarefas.length === 0) {
        alert("Não há tarefas para remover.");
        return;
    }

    tarefas.pop();
    listarAtividades();
}

function obterLista() {
    let lista = document.getElementById("listaTarefas");

    if (!lista) {
        lista = document.createElement("ul");
        lista.id = "listaTarefas";
        const secoes = document.querySelectorAll("body > div");
        const destino = secoes[secoes.length - 1] || document.body;
        destino.appendChild(lista);
    }

    return lista;
}