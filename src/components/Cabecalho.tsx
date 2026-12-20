import { useEffect, useState } from 'react'
import { useCaminhos } from '../contexto'
import { navegacao, type ItemDoMenu } from '../data/site'
import { useSecaoAtiva } from '../hooks/useSecaoAtiva'
import { Logo } from './Logo'

export function Cabecalho() {
  const [rolou, setRolou] = useState(false)
  const [menuAberto, setMenuAberto] = useState(false)
  const { menu, secao } = useCaminhos()
  const secaoAtiva = useSecaoAtiva()
  const ativa = menu ?? secaoAtiva

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 24)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  useEffect(() => {
    if (!menuAberto) return
    const aoTeclar = (e: KeyboardEvent) => e.key === 'Escape' && setMenuAberto(false)
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [menuAberto])

  const solido = rolou || menuAberto

  const item = (dados: ItemDoMenu) => (
    <li key={dados.id}>
      <a
        href={secao(dados.id)}
        aria-current={ativa === dados.id ? 'location' : undefined}
        className="relative block py-2 text-[0.9375rem] text-slate transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-500 after:ease-soft hover:text-ink hover:after:scale-x-100 aria-[current]:text-ink aria-[current]:after:scale-x-100"
      >
        {dados.rotulo}
      </a>
    </li>
  )

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-500 ${
        solido ? 'border-line bg-white/95 backdrop-blur-md' : 'border-transparent'
      }`}
    >
      <nav
        aria-label="Principal"
        className={`wrap grid grid-cols-[1fr_auto_1fr] items-center transition-[padding] duration-500 ease-soft ${
          solido ? 'py-2.5' : 'py-3 lg:py-5'
        }`}
      >
        <ul className="hidden justify-end gap-7 pr-9 xl:gap-10 xl:pr-14 lg:flex">{navegacao.slice(0, 2).map(item)}</ul>

        <a href={secao('inicio')} className="col-start-2" onClick={() => setMenuAberto(false)}>
          <Logo
            sizes="(min-width: 64rem) 250px, 180px"
            className={`w-auto transition-[height] duration-500 ease-soft ${solido ? 'h-12 lg:h-14' : 'h-13 lg:h-19'}`}
          />
        </a>

        <ul className="hidden gap-7 pl-9 xl:gap-10 xl:pl-14 lg:flex">{navegacao.slice(2).map(item)}</ul>

        <button
          type="button"
          aria-expanded={menuAberto}
          aria-controls="menu-celular"
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMenuAberto((v) => !v)}
          className="relative -mr-2.5 size-11 justify-self-end lg:hidden"
        >
          <span
            className={`absolute inset-x-2.5 h-[1.5px] bg-ink transition-all duration-300 ${menuAberto ? 'top-[21px] rotate-45' : 'top-[17px]'}`}
          />
          <span
            className={`absolute inset-x-2.5 h-[1.5px] bg-ink transition-all duration-300 ${menuAberto ? 'top-[21px] -rotate-45' : 'top-[25px]'}`}
          />
        </button>
      </nav>

      <div id="menu-celular" className="painel lg:hidden" data-aberto={menuAberto}>
        <ul className="wrap overflow-hidden">
          {navegacao.map((dados) => (
            <li key={dados.id} className="border-t border-line">
              <a
                href={secao(dados.id)}
                onClick={() => setMenuAberto(false)}
                className="block py-4 font-display text-xl"
              >
                {dados.rotulo}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
