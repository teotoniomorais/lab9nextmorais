'use client'

import { useState } from 'react'

export default function Evento() {

  //
  // A. Gestão de Estados
  const [visivel, setVisivel] = useState(false)


  //
  // E. Handlers (interação do utilizador)
  function alternarMensagem() {
    setVisivel(!visivel)
  }


  //
  // G. Renderização
  return (
    <div className="mt-4">
      <button
        className="bg-blue-500 text-white px-3 py-1 rounded-lg"
        onClick={alternarMensagem}
      >
        {visivel ? 'Esconder' : 'Mostrar'} mensagem
      </button>
      {visivel && <p>React e Next.js são muito fixes!</p>}
    </div>
  )
}