import { motion } from 'framer-motion'
import type { StoreContent, Locale } from '../types'
import { commonAssetPath } from '../lib/assets'

type Props = {
  content: StoreContent
  locale: Locale
}

export function StoreStrip({ content, locale }: Props) {
  return (
    <motion.section
      id="download"
      aria-label={content.ariaLabel}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      className="glass-panel scroll-mt-24 mt-8 overflow-hidden rounded-[2rem] border-white/[0.24]  p-6 sm:p-8"
    >


      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-teal-950">{locale === 'ja' ? 'ダウンロード' : 'Download'}</p>
          <h2 className="mt-2 text-2xl font-black text-teal-950 sm:text-3xl">{content.title}</h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={content.appStoreHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[1.3rem] border border-white/[0.22] bg-white/[0.14] p-2 transition hover:-translate-y-0.5 hover:border-cyan-200/[0.56] hover:bg-white/[0.2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/[0.8]"
          >
            <img
              src={commonAssetPath('/appstore_badge.svg')}
              alt={content.appStoreAlt}
              className="h-12 w-auto sm:h-[3.35rem]"
            />
          </a>
          <a
            href={content.playStoreHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[1.3rem] border border-white/[0.22] bg-white/[0.14] p-2 transition hover:-translate-y-0.5 hover:border-cyan-200/[0.56] hover:bg-white/[0.2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/[0.8]"
          >
            <img
              src={commonAssetPath(locale === 'en' ? '/Google_Play_Badge_EN.png' : '/Google_Play_Badge_JA.svg')}
              alt={content.playStoreAlt}
              className="h-12 w-auto sm:h-[3.35rem]"
            />
          </a>
        </div>
      </div>
    </motion.section>
  )
}
