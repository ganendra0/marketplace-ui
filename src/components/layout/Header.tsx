import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import { CATEGORIES } from '../../data/products'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
const NAV = [['Home', '/'], ['Shop', '/shop'], ['Hijab', '/shop/Hijab'], ['Pashmina', '/shop/Pashmina'], ['Mukena', '/shop/Mukena'], ['New Arrivals', '/shop/New'], ['Sale', '/shop/Sale']] as const
export const Logo = ({ light = false, className = '' }: { light?: boolean; className?: string }) => <Link to="/" className={`flex items-center gap-2 font-serif text-xl font-semibold sm:text-2xl ${className}`}><span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-[1.5px] text-base sm:h-[34px] sm:w-[34px] ${light ? 'border-white' : 'border-espresso'}`}>N</span>Naylareza</Link>
const Badge = ({ n }: { n: number }) => n ? <b className="absolute -right-2 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-rosewood px-1 text-[10px] font-medium text-white">{n}</b> : null
export default function Header() {
  const [menu, setMenu] = useState(false), [search, setSearch] = useState(false), [q, setQ] = useState('')
  const nav = useNavigate(), { count } = useCart(), { ids } = useWishlist()
  const link = ({ isActive }: { isActive: boolean }) => `relative py-1.5 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-charcoal after:transition-opacity hover:after:opacity-100 ${isActive ? 'after:opacity-100' : 'after:opacity-0'}`
  return <>
    <div className="bg-blush/70 py-2 text-center text-xs">Discover Our New Collection — Elevate Your Everyday Style</div>
    <header className="sticky top-0 z-20 border-b border-line bg-ivory/95 backdrop-blur"><div className="wrap grid h-[68px] grid-cols-[auto_1fr_auto] items-center gap-3 lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
      <button aria-label="Open menu" className="grid h-10 w-10 place-items-center rounded-full hover:bg-blush/40 lg:hidden" onClick={() => setMenu(true)}><Menu size={21} /></button>
      <Logo className="justify-self-start" />
      <nav className="hidden items-center gap-5 xl:gap-7 lg:flex lg:justify-self-center">{NAV.map(([n, to]) => n === 'Shop'
        ? <div key={n} className="group relative flex items-center"><NavLink to={to} end className={link}>Shop</NavLink><div className="invisible absolute -left-4 top-full min-w-40 border border-line bg-white px-4 py-2 opacity-0 transition group-hover:visible group-hover:opacity-100">{CATEGORIES.map((c) => <Link key={c} to={`/shop/${c}`} className="block py-1.5">{c}</Link>)}</div></div>
        : <NavLink key={n} to={to} end className={link}>{n}</NavLink>)}</nav>
      <div className="flex items-center justify-self-end gap-1 sm:gap-2">
        <button aria-label="Search" className="grid h-10 w-10 place-items-center rounded-full hover:bg-blush/40" onClick={() => setSearch(true)}><Search size={20} strokeWidth={1.5} /></button>
        <Link aria-label="Account" to="/account" className="hidden h-10 w-10 place-items-center rounded-full hover:bg-blush/40 sm:grid"><User size={20} strokeWidth={1.5} /></Link>
        <Link aria-label="Wishlist" to="/wishlist" className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-blush/40"><Heart size={20} strokeWidth={1.5} /><Badge n={ids.length} /></Link>
        <Link aria-label="Shopping bag" to="/cart" className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-blush/40"><ShoppingBag size={20} strokeWidth={1.5} /><Badge n={count} /></Link></div></div></header>
    {menu && <div role="dialog" aria-modal="true" aria-label="Main menu" className="fixed inset-0 z-40 overflow-y-auto bg-ivory px-6 pb-8 pt-20 sm:px-8" onClick={() => setMenu(false)}><button aria-label="Close menu" className="absolute right-6 top-5 grid h-10 w-10 place-items-center rounded-full hover:bg-blush/40"><X /></button>
      {[...NAV, ['Account', '/account']].map(([n, to]) => <Link key={n} to={to} className="block border-b border-line py-3 font-serif text-2xl sm:text-3xl">{n}</Link>)}</div>}
    {search && <div className="fixed inset-0 z-50 bg-ivory/97 px-7 pt-24"><button aria-label="Close search" onClick={() => setSearch(false)} className="absolute right-7 top-6"><X /></button>
      <form onSubmit={(e) => { e.preventDefault(); setSearch(false); nav(`/shop?q=${encodeURIComponent(q)}`) }}><input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search hijab, pashmina, mukena…" aria-label="Search" className="mx-auto block w-full max-w-3xl border-b border-charcoal bg-transparent py-2 font-serif text-4xl outline-none" /></form></div>}
  </>
}
