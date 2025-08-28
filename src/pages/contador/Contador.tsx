import { useState } from "react"

function Contador() {
  const [valor, setValor] = useState(0);

  function handleClick() {
    setValor(valor + 1);
  }


  return (
    <>
      <div>Componente Contador</div>
      <p>O valor inicial é {valor}</p>
      <button onClick={handleClick}>Adicionar 1</button>
    </>
  )
}

export default Contador