import { useEffect, useState } from 'react'
import { navegacao } from '../data/site'

/** Retorna o id da seção que ocupa o centro da tela, para destacar o item do menu. */
export function useSecaoAtiva() {
  const [ativa, setAtiva] = useState<string>(navegacao[0].id)
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => e.isIntersecting && setAtiva(e.target.id)),
      { rootMargin: '-45% 0px -54% 0px' },
    )
    navegacao.forEach(({ id }) => {
      const secao = document.getElementById(id)
      if (secao) observador.observe(secao)
    })
    return () => observador.disconnect()
  }, [])
  return ativa
}
