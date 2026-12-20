import { links, site } from '../data/site'
import { Logo } from './Logo'

const link = 'inline-block py-1.5 transition-colors duration-300 hover:text-ink'

export const Rodape = () => (
  <footer className="pt-12 pb-28 text-[0.9375rem] text-slate lg:pt-16 lg:pb-12">
    <div className="wrap">
      <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left">
        <Logo sizes="220px" className="h-17 w-auto" />
        <p className="leading-relaxed">
          <span className="text-ink">{site.advogado}</span>, advogado
          <br />
          {site.oab}
        </p>
        <address className="not-italic">
          <a href={links.telefone} className={link}>
            {site.telefone}
          </a>
          <br />
          <a href={links.email} className={link}>
            {site.email}
          </a>
        </address>
      </div>
      <p className="mt-10 border-t border-line pt-6 text-center text-sm lg:text-left">
        © {new Date().getFullYear()} {site.nome}. Todos os direitos reservados.
      </p>
    </div>
  </footer>
)
