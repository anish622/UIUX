import { useState } from 'react'

function App() {
  const [name, setName] = useState('')   // stores what you type

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <h1>Hello, {name || 'Stranger'}!</h1>
    </div>
  )
}

export default App