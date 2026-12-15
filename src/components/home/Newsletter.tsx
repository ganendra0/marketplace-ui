import { useState } from 'react'
import { useToast } from '../../context/ToastContext'
import { Button } from '../common/Button'
export default function Newsletter() {
  const [email, setEmail] = useState(''), toast = useToast()
  return <section className="section-y bg-champagne text-center"><div className="wrap"><h2 className="text-3xl md:text-4xl">Stay in the Loop</h2>
    <p className="mx-auto mt-3 max-w-xl text-sm text-warm sm:text-base">Be the first to discover our latest collections, exclusive offers, and special announcements.</p>
    <form className="mx-auto mt-6 flex max-w-md" onSubmit={(e) => { e.preventDefault(); toast(`Thank you — ${email} is subscribed`); setEmail('') }}>
      <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" aria-label="Email" className="field min-w-0 flex-1" /><Button>Subscribe</Button></form></div></section>
}
