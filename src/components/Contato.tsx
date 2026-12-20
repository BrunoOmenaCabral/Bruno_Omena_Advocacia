import { links, site } from '../data/site'
import { BotaoWhatsApp } from './BotaoWhatsApp'
import { IconeEmail, Monograma } from './Icones'

export const Contato = () => (
  <section id="contato" className="relative overflow-hidden bg-ink py-20 text-white lg:py-32">
    <Monograma className="absolute top-1/2 right-[-4rem] hidden h-[170%] -translate-y-[42%] text-white/[0.035] lg:block" />
    <div className="wrap relative">
      <div className="reveal max-w-[42rem]">
        <h2 className="text-[2rem] leading-tight sm:text-5xl lg:text-[3.25rem]">Precisa de orientação jurídica?</h2>
        <p className="mt-5 max-w-[34rem] text-[1.0625rem] leading-relaxed text-white/75 lg:text-lg">
          Entre em contato para apresentar sua demanda e obter informações sobre a atuação jurídica adequada ao seu
          caso.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <BotaoWhatsApp tom="claro">WhatsApp {site.telefone}</BotaoWhatsApp>
          <a
            href={links.email}
            className="inline-flex min-h-14 items-center justify-center gap-3 rounded-sm border border-white/30 px-4 sm:px-6 transition-colors duration-300 hover:border-white focus-visible:outline-white"
          >
            <IconeEmail className="size-5 shrink-0" />
            <span className="sr-only">E-mail:</span> {site.email}
          </a>
        </div>
      </div>
    </div>
  </section>
)
