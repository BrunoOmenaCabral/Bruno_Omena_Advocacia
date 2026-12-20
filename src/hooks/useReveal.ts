import { useEffect } from 'react'

/** Marca os elementos .reveal como visíveis quando entram na tela. */
export function useReveal() {
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue
          // Atributo, e não classe: o React reescreve className quando um card é aberto.
          entrada.target.setAttribute('data-visivel', '')
          observador.unobserve(entrada.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => observador.observe(el))
    return () => observador.disconnect()
  }, [])
}
