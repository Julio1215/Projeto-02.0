import { useEffect } from "react";
import { useState, useEffect } from 'react';
import './App.css'

function App() {

  useEffect(() => {
    console.log('Componente Montado')
  })
  const [contador, setContador] = useState(0);
  const [lista, setLista] = useState(["Alex", "João Boiolão", "Hector", "Bianca"]);
  const [aluno, setAluno] = useState("");

  const enviarFormulario = (e) => {
    e.preventDefault();

    setLista([...lista, aluno])
    setAluno("");
  };
  return (
    <>
      <div>
        <label>Contador</label>
        <p>{contador}</p>
        <button onClick={() => setContador(contador + 1)}>+</button>
        <button onClick={() => setContador(contador - 1)}>-</button>
      </div>
      <hr />
      <div>
        <form onSubmit={enviarFormulario}>
          <label>Alunos</label>
          <input
          value={aluno}
          type="text"
          placeholder='Digite o nome do aluno'
          onChange={(e) => setAluno(e.target.value)} />
          <button type='submit'>Adicionar</button>
        </form>

        <h2>Lista de Alunos</h2>
        <ul>
          {lista.map((aluno, index) => (
            <li key={index}>{aluno}</li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default App
