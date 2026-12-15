import { LinkButton } from './Button'
export default function EmptyState({ title, text, cta = 'Start shopping' }: { title: string; text: string; cta?: string }) {
  return <div className="py-24 text-center"><h2 className="mb-3 text-4xl md:text-5xl">{title}</h2><p className="mb-6 text-warm">{text}</p><LinkButton to="/shop">{cta}</LinkButton></div>
}
