import { useCaminhos } from '../contexto'
import type { Tema } from '../data/temas'
import { BotaoWhatsApp } from './BotaoWhatsApp'

export function PaginaDoTema({ tema }: { tema: Tema }) {
  const { arquivo, secao } = useCaminhos()
  const { area } = tema
  return (
    <main id="conteudo" className="wrap grid gap-x-10 gap-y-16 pt-28 pb-20 lg:grid-cols-12 lg:pt-44 lg:pb-32">
      <article className="lg:order-2 lg:col-span-8 lg:col-start-5 xl:col-span-7 xl:col-start-5">
        <a
          href={secao(`area-${area.id}`)}
          className="inline-block py-2 text-[0.9375rem] text-slate underline decoration-silver underline-offset-4 hover:text-ink"
        >
          Voltar para {area.nome}
        </a>
        <h1 className="mt-3 text-[clamp(1.75rem,8vw,2.125rem)] leading-[1.18] lg:text-[2.75rem]">{tema.nome}</h1>

        <div className="prosa mt-8">
          {tema.secoes.map(({ titulo, html }) => (
            <section key={titulo}>
              <h2>{titulo}</h2>
              <div dangerouslySetInnerHTML={{ __html: html }} />
            </section>
          ))}
        </div>

        <div className="mt-12 grid gap-8 bg-haze p-7 sm:grid-cols-2 lg:p-9">
          {tema.apoio.map(({ titulo, html }) => (
            <section key={titulo} className="prosa prosa-apoio">
              <h2>{titulo}</h2>
              <div dangerouslySetInnerHTML={{ __html: html }} />
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
          <BotaoWhatsApp tom="escuro">Fale diretamente com o advogado</BotaoWhatsApp>
          <p className="text-sm leading-relaxed text-slate">
            Conteúdo informativo, revisado em dezembro de 2026. Não substitui a análise individual de cada situação.
          </p>
        </div>
      </article>

      <nav aria-labelledby="outros-temas" className="lg:order-1 lg:col-span-4 lg:row-start-1 lg:pr-6 xl:col-span-3">
        <div className="lg:sticky lg:top-28">
          <h2 id="outros-temas" className="text-xl">
            {area.nome}
          </h2>
          <ul className="mt-3 border-t border-line">
            {area.servicos.map(({ nome, slug }) => (
              <li key={slug} className="border-b border-line">
                <a
                  href={arquivo(`${area.pasta}/${slug}.html`)}
                  aria-current={slug === tema.slug ? 'page' : undefined}
                  className="block py-3 text-[0.9375rem] leading-snug text-slate transition-colors duration-300 hover:text-ink aria-[current]:font-medium aria-[current]:text-ink"
                >
                  {nome}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </main>
  )
}
