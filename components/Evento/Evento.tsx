'use client'

import { useState } from 'react'

export default function Evento() {
  const [visivel, setVisivel] = useState(false)

  return (
    <div className="mt-4">
      <button
        className="bg-blue-500 text-white px-3 py-1 rounded-lg"
        onClick={() => setVisivel(!visivel)}
      >
        {visivel ? 'Esconder' : 'Mostrar'} mensagem
      </button>
      {visivel && <p>React e Next.js são muito fixes!</p>}
    </div>
  )
}