import Image from 'next/image'
import tecnologias from '@/app/data/tecnologias.json'

type Tecnologia = {
  title: string
  image: string
  description: string
  rating: number
}

export default function Page() {

  //
  // C. Transformação/processamento de Dados
  const lista: Tecnologia[] = JSON.parse(JSON.stringify(tecnologias))


  //
  // G. Renderização
  return (
    <>
      <h2>Tecnologias Exploradas</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        {lista.map((tec, i) => {
          return (
            <div key={i} className="bg-white p-4 rounded-xl shadow flex flex-col items-center gap-2">
              <Image
                src={`/tecnologias/${tec.image}`}
                alt={`Logotipo de ${tec.title}`}
                width={80}
                height={80}
              />
              <h3 className="font-bold">{tec.title}</h3>
              <p className="text-sm text-center">{tec.description}</p>
              <p>{'⭐'.repeat(tec.rating)}</p>
            </div>
          )
        })}
      </div>
    </>
  )
}