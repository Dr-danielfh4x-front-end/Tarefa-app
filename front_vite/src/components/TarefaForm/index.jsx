import "./style.css"

const TarefaForm = () => {
    return(
        <form className="formContainer">
            <h3>Cadastro de tarefas</h3>

            <label htmlFor="tituloTarefa">Titulo da tarefa</label>
            <input type="text"
            id="tituloTarefa"
            name="tituloTarefa"
            placeholder="Ex..: Estudar JavaScript"
            />

            <label htmlFor="descricaoTarefa">Descreva sua Tarefa bb</label>
            <textarea
                  name="descricaoTarefa"
                id="descricaoTarefa"
                placeholder="O que é preciso para realizar a tarefa">
                
            </textarea>

            <label htmlFor="dataPrazo">Defina a data de previsão!</label>

            <input 
            type="date"
            name="dataPrazo"
            id="dataPrazo" />

            <input type="submit" value="Cadastrar" />

        </form>
    )
}

export default TarefaForm