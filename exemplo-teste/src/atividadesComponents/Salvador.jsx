import { useState } from 'react'

function Salvador() {
  const [salvo, setSalvo] = useState(false)
  return (
    <div>
      <button onClick={() => setSalvo(true)}>Salvar</button>
      {salvo && <span>Salvo!</span>}
    </div>
  )
}
export default Salvador
