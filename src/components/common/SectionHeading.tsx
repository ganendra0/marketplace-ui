import type { ReactNode } from 'react'
export default function SectionHeading({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return <div className="mb-7 flex items-end justify-between gap-4 sm:mb-8 sm:gap-5"><div><h2 className="text-3xl md:text-4xl">{title}</h2>{subtitle && <p className="mt-2 max-w-xl text-sm text-warm sm:text-base">{subtitle}</p>}</div>{action}</div>
}
