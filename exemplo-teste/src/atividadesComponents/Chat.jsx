import { useState } from 'react'

function Chat() {
  const [msg, setMsg] = useState('')
  return (
    <div>
      <label>
        Mensagem
        <input value={msg} onChange={e => setMsg(e.target.value)} />
      </label>
    </div>
  )
}
export default Chat
