import { useCaminhos } from '../contexto'
import { site } from '../data/site'
import { BotaoWhatsApp } from './BotaoWhatsApp'
import { Monograma } from './Icones'

const larguras = [560, 840, 1200, 1680]

export function Hero() {
  const { arquivo } = useCaminhos()
  return (
    <section
      id="inicio"
      className="hero relative overflow-hidden pt-28 lg:flex lg:min-h-[min(100svh,56rem)] lg:items-center"
    >
      <div className="wrap relative z-10 lg:pb-16">
        <div className="lg:max-w-[30rem] xl:max-w-[37rem]">
          <h1 className="text-[clamp(1.75rem,8.7vw,2.125rem)] leading-[1.16] sm:text-5xl lg:text-[2.75rem] xl:max-w-[33rem] xl:text-[3.125rem]">
            Assessoria jurídica estratégica para proteger direitos e orientar decisões.
          </h1>
          <p className="mt-5 max-w-[31rem] text-[1.0625rem] leading-relaxed text-slate lg:mt-7 lg:text-lg">
            Atuação jurídica nas áreas de Direito à Saúde, Direito Médico, Direito Civil e Direito do Consumidor, com
            abordagem técnica, estratégica e individualizada.
          </p>
          <div className="mt-8 flex flex-col gap-x-8 gap-y-3 sm:flex-row sm:items-center lg:mt-10 lg:flex-col lg:items-start xl:flex-row xl:items-center">
            <BotaoWhatsApp tom="escuro">Fale diretamente com o advogado</BotaoWhatsApp>
            <a
              href="#areas"
              className="self-center py-3 text-base font-medium whitespace-nowrap underline lg:self-auto decoration-silver decoration-1 underline-offset-8 transition-colors duration-300 hover:decoration-ink"
            >
              Conheça as áreas de atuação
            </a>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-6 w-full max-w-[40rem] lg:absolute lg:right-[max(0rem,calc(50vw-42rem))] lg:bottom-0 lg:mt-0 lg:w-[50vw] lg:max-w-[42rem]">
        <Monograma className="absolute top-[-4%] left-1/2 h-[118%] -translate-x-[38%] text-white/55 lg:top-[-16%] lg:h-[128%]" />
        <img
          src={arquivo('img/bruno-omena-840.webp')}
          srcSet={larguras.map((l) => `${arquivo(`img/bruno-omena-${l}.webp`)} ${l}w`).join(', ')}
          sizes="(min-width: 84rem) 672px, (min-width: 64rem) 50vw, (min-width: 40rem) 640px, 100vw"
          width={1680}
          height={1507}
          fetchPriority="high"
          alt={`${site.advogado}, advogado, de terno azul e gravata azul-marinho`}
          className="relative block h-auto w-full"
        />
      </div>
    </section>
  )
}
