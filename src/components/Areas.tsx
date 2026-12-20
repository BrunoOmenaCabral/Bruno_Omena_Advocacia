import { Fragment, useEffect, useState, type CSSProperties } from 'react'
import { useCaminhos } from '../contexto'
import { areas, type AreaId } from '../data/areas'
import { IconeArea, IconeMais } from './Icones'

const linhaDe = (id: AreaId) => Math.floor(areas.findIndex((a) => a.id === id) / 2)

export function Areas() {
  const { arquivo } = useCaminhos()
  const [abertas, setAbertas] = useState<AreaId[]>([])

  // Ao voltar de um tema (endereço terminado em #area-...), reabre a área de origem.
  useEffect(() => {
    const area = areas.find(({ id }) => location.hash === `#area-${id}`)
    if (area) setAbertas([area.id])
  }, [])

  const alternar = (id: AreaId) =>
    setAbertas((atuais) => {
      if (atuais.includes(id)) return atuais.filter((a) => a !== id)
      // Em duas colunas, os cards da mesma linha compartilham o espaço do painel: abre-se um por vez.
      const duasColunas = window.matchMedia('(min-width: 48rem)').matches
      const mantidas = duasColunas ? atuais.filter((a) => linhaDe(a) !== linhaDe(id)) : atuais
      return [...mantidas, id]
    })

  return (
    <section id="areas" className="border-t border-line bg-haze py-20 lg:py-32">
      <div className="wrap">
        <h2 className="reveal text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">Áreas de atuação</h2>

        <div className="mt-6 grid gap-x-6 md:grid-cols-2 lg:mt-8">
          {areas.map((area, i) => {
            const aberta = abertas.includes(area.id)
            const ordem = { '--ordem-celular': i * 2, '--linha': linhaDe(area.id) * 2 } as CSSProperties
            return (
              <Fragment key={area.id}>
                <article
                  id={`area-${area.id}`}
                  style={ordem}
                  className={`areas-card reveal group relative scroll-mt-16 mt-4 flex flex-col border bg-white p-7 md:mt-6 lg:p-10 ${
                    aberta ? 'border-ink' : 'border-line hover:border-silver'
                  }`}
                >
                  <IconeArea id={area.id} />
                  <h3 className="mt-7 text-2xl leading-snug lg:text-[1.75rem]">{area.nome}</h3>
                  <p className="mt-3 mb-7 leading-relaxed text-slate">{area.resumo}</p>
                  <button
                    type="button"
                    aria-expanded={aberta}
                    aria-controls={`servicos-${area.id}`}
                    onClick={() => alternar(area.id)}
                    className="mt-auto flex w-fit cursor-pointer items-center gap-2.5 font-medium after:absolute after:inset-0"
                  >
                    {aberta ? 'Recolher' : 'Saiba mais'} <span className="sr-only">sobre {area.nome}</span>
                    <IconeMais
                      className={`size-5 text-blue transition-transform duration-500 ease-soft ${aberta ? 'rotate-45' : 'group-hover:rotate-90'}`}
                    />
                  </button>
                </article>

                <div
                  id={`servicos-${area.id}`}
                  role="region"
                  aria-label={`Serviços em ${area.nome}`}
                  data-aberto={aberta}
                  className="painel areas-painel"
                  style={ordem}
                >
                  <div className="overflow-hidden">
                    <ul className="gap-x-16 bg-ink px-7 py-3 md:columns-2 lg:px-10 lg:py-6">
                      {area.servicos.map(({ nome, explicacao, slug }) => (
                        <li key={slug} className="break-inside-avoid border-b border-white/12 py-5">
                          <h4 className="font-medium text-white">{nome}</h4>
                          <p className="mt-1 text-[0.9375rem] leading-relaxed text-white/75">{explicacao}</p>
                          <a
                            href={arquivo(`${area.pasta}/${slug}.html`)}
                            className="mt-1 inline-block py-1.5 text-[0.9375rem] text-white underline decoration-white/40 underline-offset-4 transition-colors duration-300 hover:decoration-white focus-visible:outline-white"
                          >
                            Conheça mais<span className="sr-only"> sobre {nome}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Fragment>
            )
          })}
        </div>
      </div>
    </section>
  )
}
