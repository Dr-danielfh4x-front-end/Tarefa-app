import { tarefaModel } from "./tarefaModel.js";

export const cadastrarTarefa = async (req, res, next) => {
  const {tituloTarefa, descricaoTarefa, dataPrazo} = req.body

  try {
    if(!tituloTarefa){

      const err = new Error("O campo titulo é obrigatorio!")
      err.statusCode = 400
      throw err;

    }
    if(!descricaoTarefa){
      const err = new Error("O campo da descricao é obrigatorio!")
      err.statusCode = 400
      throw err;

    }
    if(!dataPrazo){
      const err = new Error("O campo do prazo é obrigatorio!")
      err.statusCode = 400
      throw err;
    }
    await tarefaModel.create({tituloTarefa, descricaoTarefa, dataPrazo})
    res.status(201).json({
      success: true,
      statusCode: 201,
      message: "Tarefa cadastrada!"
    })
  } catch (error) {
    next(error)
  }
}
