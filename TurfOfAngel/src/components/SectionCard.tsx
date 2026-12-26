import type { PropsWithChildren } from 'react'
import { motion } from 'framer-motion'

type Props = PropsWithChildren<{
  id: string
  index: number
  title: string
  html: string
  active: boolean
}>

export function SectionCard({
  id,
  index,
  title,
  html,
  active,
  children,
}: Props) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      whileHover={{ y: -4, rotateX: 1.4, rotateY: -1.4 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`glass-panel scroll-mt-24 rounded-[2rem] border p-6  transition sm:p-8 ${
        active
          ? 'current-chapter '
          : 'border-white/[0.18] '
      }`}
    >


      <div className="mb-5 flex items-start gap-4">
        <div className="flex items-center gap-4">
          <div className="chapter-number flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-200/[0.38]  text-lg font-black text-teal-950 ">
            {index}
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-teal-950  sm:text-[1.85rem]">
            {title}
          </h2>
        </div>
      </div>

      <div className="prose-shell relative z-10 max-w-prose text-[15px] leading-8 text-teal-950 sm:text-base">
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </div>

      {children ? <div className="mt-6">{children}</div> : null}
    </motion.section>
  )
}
