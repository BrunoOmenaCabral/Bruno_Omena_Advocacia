import { useCaminhos } from '../contexto'
import { site } from '../data/site'

export const Logo = ({ className, sizes }: { className?: string; sizes: string }) => {
  const { arquivo } = useCaminhos()
  return (
    <img
      src={arquivo('img/logo-480.webp')}
      srcSet={`${arquivo('img/logo-480.webp')} 480w, ${arquivo('img/logo-960.webp')} 960w`}
      sizes={sizes}
      width={960}
      height={306}
      alt={site.nome}
      className={className}
    />
  )
}
