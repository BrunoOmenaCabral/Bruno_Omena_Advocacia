import { site } from '../data/site'

export const Advogado = () => (
  <section id="advogado" className="py-20 lg:py-32">
    <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-10">
      <h2 className="reveal text-3xl leading-tight sm:text-4xl lg:col-span-5 lg:text-[2.75rem]">
        Atuação jurídica com estratégia e responsabilidade.
      </h2>
      <div className="reveal space-y-5 text-[1.0625rem] leading-relaxed text-slate lg:col-span-6 lg:col-start-7 lg:pt-2 lg:text-lg">
        <p>
          Bruno Omena é advogado e desenvolve sua atuação nas áreas de Direito à Saúde, Direito Médico, Direito Civil e
          Direito do Consumidor, prestando assessoria jurídica a pessoas físicas e jurídicas.
        </p>
        <p>
          Sua atuação compreende a análise individualizada de questões jurídicas, a estruturação de soluções preventivas
          e a condução estratégica de demandas judiciais e extrajudiciais.
        </p>
        <p className="flex items-center gap-4 pt-4 text-ink">
          <span className="font-display text-xl">{site.advogado}</span>
          <span aria-hidden="true" className="h-5 w-px bg-silver" />
          <span className="text-base">{site.oab}</span>
        </p>
      </div>
    </div>
  </section>
)
