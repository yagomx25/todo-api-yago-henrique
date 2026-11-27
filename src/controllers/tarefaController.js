// CONTROLLER: recebe da rota, chama o service e devolve a resposta.

const tarefaService = require("../services/tarefaService");

const PRIORIDADES = ["baixa", "media", "alta"];
const STATUS = ["a_fazer", "fazendo", "feita"];

function validarTarefa(dados, parcial = false) {
  if (!parcial || dados.titulo !== undefined) {
    if (!dados.titulo || typeof dados.titulo !== "string" || dados.titulo.trim() === "") {
      return "O titulo e obrigatorio";
    }
  }
  if (!parcial || dados.prioridade !== undefined) {
    if (!PRIORIDADES.includes(dados.prioridade)) {
      return "Prioridade invalida. Use: baixa, media ou alta";
    }
  }
  if (!parcial || dados.status !== undefined) {
    if (!STATUS.includes(dados.status)) {
      return "Status invalido. Use: a_fazer, fazendo ou feita";
    }
  }
  return null;
}

async function listar(req, res) {
  const tarefas = await tarefaService.listarTarefas(req.query);
  res.status(200).json(tarefas);
}

async function buscarPorId(req, res) {
  const tarefa = await tarefaService.buscarTarefaPorId(req.params.id);
  if (!tarefa) {
    res.status(404).json({ erro: "Tarefa nao encontrada" });
    return;
  }
  res.status(200).json(tarefa);
}

async function criar(req, res) {
  const erro = validarTarefa(req.body, false);
  if (erro) {
    res.status(400).json({ erro });
    return;
  }
  const novaTarefa = await tarefaService.criarTarefa(req.body);
  res.status(201).json(novaTarefa);
}

async function atualizar(req, res) {
  const erro = validarTarefa(req.body, false);
  if (erro) {
    res.status(400).json({ erro });
    return;
  }
  const tarefa = await tarefaService.atualizarTarefa(req.params.id, req.body);
  if (!tarefa) {
    res.status(404).json({ erro: "Tarefa nao encontrada" });
    return;
  }
  res.status(200).json(tarefa);
}

async function atualizarParcial(req, res) {
  const erro = validarTarefa(req.body, true);
  if (erro) {
    res.status(400).json({ erro });
    return;
  }
  const tarefa = await tarefaService.atualizarParcialTarefa(req.params.id, req.body);
  if (!tarefa) {
    res.status(404).json({ erro: "Tarefa nao encontrada" });
    return;
  }
  res.status(200).json(tarefa);
}

async function deletar(req, res) {
  const apagou = await tarefaService.deletarTarefa(req.params.id);
  if (!apagou) {
    res.status(404).json({ erro: "Tarefa nao encontrada" });
    return;
  }
  res.status(204).send();
}

module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  atualizarParcial,
  deletar,
};
