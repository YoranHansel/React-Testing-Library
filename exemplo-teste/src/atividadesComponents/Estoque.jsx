import { useState } from 'react'

function Estoque() {
  const [n, setN] = useState(6)
  const faixa = n <= 5 ? 'Estoque baixo' : 'Normal'
  return (
    <div>
      <p>Em estoque: {n}</p>
      <p>{faixa}</p>
      <button onClick={() => setN(n - 1)}>Vender</button>
    </div>
  )
}
export default Estoque
