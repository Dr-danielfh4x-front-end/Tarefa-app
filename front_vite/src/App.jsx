import React from "react"
import './index.css'
import './App.css'
import Header from './components/ui/Header'
import TarefaForm from "./components/TarefaForm"

const App = () => {
  return (
    <div className="container">
      <Header/>
      
      <main>
       <TarefaForm/>
      </main>

    </div>
  )
}

export default App
