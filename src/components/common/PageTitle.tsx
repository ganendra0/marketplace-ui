import { Link } from 'react-router-dom'
export default function PageTitle({ title, crumbs = [], text }: { title: string; crumbs?: string[]; text?: string }) {
  return <>
    <nav className="py-4 text-[13px] text-warm"><Link to="/" className="hover:text-espresso">Home</Link>{crumbs.map((c) => <span key={c}> / {c}</span>)}</nav>
    <div className="pb-7 pt-2"><h1 className="text-4xl md:text-5xl">{title}</h1>{text && <p className="mt-3 max-w-xl text-warm">{text}</p>}</div></>
}
