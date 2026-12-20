import type { ReactNode, SVGProps } from 'react'
import type { AreaId } from '../data/areas'

type Props = SVGProps<SVGSVGElement>

/** Monograma "B" vetorizado a partir da logomarca. */
export const Monograma = (props: Props) => (
  <svg viewBox="40 40 1180 1610" fill="currentColor" aria-hidden="true" {...props}>
    <path
      fillRule="evenodd"
      d="M45 45H480C740 45 908 170 908 345C908 490 800 585 675 642C700 640 730 640 760 640C1020 640 1216 850 1216 1100C1216 1420 960 1645 600 1645C440 1645 340 1600 212 1520C310 1548 400 1560 495 1560C830 1560 1035 1360 1035 1085C1035 870 880 688 640 688C480 688 385 820 340 935C305 1025 285 1098 185 1098H45ZM203 138V925C255 790 370 690 510 630C640 570 750 500 750 350C750 210 650 132 480 132C380 132 290 138 203 138Z"
    />
  </svg>
)

export const IconeWhatsApp = (props: Props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

const Traco = ({ children, ...props }: Props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
)

export const IconeEmail = (props: Props) => (
  <Traco {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </Traco>
)

export const IconeMais = (props: Props) => (
  <Traco {...props}>
    <path d="M12 5v14M5 12h14" />
  </Traco>
)

/** Ícones das áreas: traço em azul-marinho sobre uma forma prateada deslocada. */
const desenhos: Record<AreaId, ReactNode> = {
  // Cruz de assistência envolvida por um arco de proteção
  saude: (
    <>
      <path className="fundo" d="M30 23h10v9h9v10h-9v9H30v-9h-9V32h9z" />
      <path d="M27 20h10v9h9v10h-9v9H27v-9h-9V29h9z" />
      <path d="M49 15a25.5 25.5 0 1 1-17-6.5" />
    </>
  ),
  // Estetoscópio
  medico: (
    <>
      <circle className="fundo" cx="53" cy="33" r="7" />
      <path d="M18 8h-5v15a12 12 0 0 0 24 0V8h-5" />
      <path d="M25 35v8a12.5 12.5 0 0 0 25 0v-7" />
      <circle cx="50" cy="30" r="6" />
    </>
  ),
  // Contrato com assinatura
  civil: (
    <>
      <path className="fundo" d="M18 13h22l11 11v34H18z" />
      <path d="M14 8h22l11 11v35H14z" />
      <path d="M36 8v11h11M22 27h17M22 34h17" />
      <path d="M22 46c3-5 5-5 5-1s3 3 5-1 3 2 7 1" />
    </>
  ),
  // Relação de consumo: sacola com marca de verificação
  consumidor: (
    <>
      <path className="fundo" d="M17 24h34l4 34H13z" />
      <path d="M14 20h34l4 34H10z" />
      <path d="M22 27V17a9 9 0 0 1 18 0v10" />
      <path d="m23 39 6 6 11-11" />
    </>
  ),
}

export const IconeArea = ({ id }: { id: AreaId }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="size-14 shrink-0 [&_.fundo]:fill-[#d3d8e5] [&_.fundo]:stroke-none [&_.fundo]:transition-transform [&_.fundo]:duration-500 [&_.fundo]:ease-soft group-hover:[&_.fundo]:-translate-x-[3px] group-hover:[&_.fundo]:-translate-y-[3px]"
  >
    {desenhos[id]}
  </svg>
)
