// CONTROLLER: recebe da rota, chama o service e devolve a resposta.

const categoriaService = require("../services/categoriaService");

async function listar(req, res, next) {
  try {
    const categorias = await categoriaService.listarCategorias();
    res.status(200).json(categorias);
  } catch (err) {
    next(err);
  }
}

async function buscarPorId(req, res, next) {
  try {
    const categoria = await categoriaService.buscarCategoriaPorId(req.params.id);
    if (!categoria) {
      res.status(404).json({ erro: "Categoria nao encontrada" });
      return;
    }
    res.status(200).json(categoria);
  } catch (err) {
    next(err);
  }
}

async function criar(req, res, next) {
  try {
    const erro = categoriaService.validarCategoria(req.body);
    if (erro) {
      res.status(400).json({ erro });
      return;
    }

    const novaCategoria = await categoriaService.criarCategoria(req.body);
    res.status(201).json(novaCategoria);
  } catch (err) {
    next(err);
  }
}

async function atualizar(req, res, next) {
  try {
    const erro = categoriaService.validarCategoria(req.body);
    if (erro) {
      res.status(400).json({ erro });
      return;
    }

    const categoriaAtualizada = await categoriaService.atualizarCategoria(
      req.params.id,
      req.body
    );
    if (!categoriaAtualizada) {
      res.status(404).json({ erro: "Categoria nao encontrada" });
      return;
    }
    res.status(200).json(categoriaAtualizada);
  } catch (err) {
    next(err);
  }
}

async function deletar(req, res, next) {
  try {
    const resultado = await categoriaService.deletarCategoria(req.params.id);
    if (resultado === "CONFLITO") {
      res.status(409).json({ erro: "Categoria possui tarefas associadas" });
      return;
    }
    if (!resultado) {
      res.status(404).json({ erro: "Categoria nao encontrada" });
      return;
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

// Exporta as funcoes do controller
module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  deletar,
};