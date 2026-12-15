import { Link } from 'react-router-dom'
import { Logo } from './Header'
export default function Footer() {
  const col = (t: string, items: [string, string][]) => <div><h4 className="mb-3 font-sans text-base font-medium text-white">{t}</h4>{items.map(([l, to]) => to.startsWith('http') ? <a key={l} href={to} target="_blank" rel="noreferrer" className="block py-1">{l}</a> : <Link key={l} to={to} className="block py-1">{l}</Link>)}</div>
  return <footer className="bg-espresso py-16 text-sm text-champagne"><div className="wrap">
    <div className="grid grid-cols-2 gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]"><div className="col-span-2 md:col-span-1"><div className="text-white"><Logo light /></div><p className="mt-4 max-w-xs">Graceful, Bold, &amp; Always On the Move. Modest fashion from Indonesia.</p></div>
      {col('Customer Service', [['Order tracking', '/account'], ['Shipping & Returns', '/cart'], ['Shopping Information', '/shop']])}{col('About Us', [['Shop all', '/shop'], ['New Arrivals', '/shop/New']])}
      {col('Contact', [['hello@naylareza.id', '/'], ['Instagram', 'https://instagram.com/naylareza.hijab'], ['TikTok', 'https://tiktok.com']])}</div>
    <p className="mt-11 border-t border-mocha pt-5 text-champagne">© 2026 Naylareza Hijab. Prototype with sample data.</p></div></footer>
}
