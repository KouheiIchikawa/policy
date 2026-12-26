import { assetPath } from '../lib/assets'
import { smoothScrollToId } from '../lib/dom'

type Props = {
  content: {
    badge: string
    title: string
    subtitle: string
    description: string
    ctaPrimary: string
    ctaSecondary: string
  }
  introHtml: string
}

export function Hero({ content, introHtml }: Props) {
  return (
    <section className="meadow">
      <img className="ranch-art" src={assetPath('/images/ic_launcher_foreground.png')} alt="" fetchPriority="high" />
      <div className="ranch-copy">
        <h1>{content.title}</h1>
        <p className="ranch-tagline">{content.subtitle}</p>
        <p>{content.description}</p>
        <div className="ranch-actions">
          <button type="button" onClick={() => smoothScrollToId('section-1')}>{content.ctaPrimary}</button>
          <button type="button" onClick={() => smoothScrollToId('download')}>{content.ctaSecondary}</button>
        </div>
      </div>
      <div className="prose-shell ranch-note" dangerouslySetInnerHTML={{ __html: introHtml }} />
    </section>
  )
}
