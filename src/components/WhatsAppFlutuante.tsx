import { links } from '../data/site'
import { IconeWhatsApp } from './Icones'

export const WhatsAppFlutuante = () => (
  <a
    href={links.whatsapp}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Conversar pelo WhatsApp"
    className="fixed right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-30 grid size-14 place-items-center rounded-full bg-blue text-white shadow-[0_6px_20px_rgb(14_19_40/0.28)] ring-2 ring-white transition-transform duration-300 ease-soft hover:scale-105 lg:right-8 lg:bottom-8"
  >
    <IconeWhatsApp className="size-7" />
  </a>
)
