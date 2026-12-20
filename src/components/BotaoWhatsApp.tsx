import type { ReactNode } from 'react'
import { links } from '../data/site'
import { IconeWhatsApp } from './Icones'

const estilos = {
  escuro: 'bg-ink text-white hover:bg-blue',
  claro: 'bg-white text-ink hover:bg-mist focus-visible:outline-white',
}

export const BotaoWhatsApp = ({ tom, children }: { tom: keyof typeof estilos; children: ReactNode }) => (
  <a
    href={links.whatsapp}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex min-h-14 items-center justify-center gap-2.5 rounded-sm px-4 text-base font-medium min-[360px]:whitespace-nowrap sm:gap-3 sm:px-7 transition-colors duration-300 ${estilos[tom]}`}
  >
    <IconeWhatsApp className="size-5 shrink-0" />
    {children}
  </a>
)
