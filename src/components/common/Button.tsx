import { Link, type LinkProps } from 'react-router-dom'
import type { ButtonHTMLAttributes } from 'react'
type V = 'dark' | 'outline' | 'rose'
const cls = (v: V) => `inline-flex items-center justify-center gap-2 border px-7 py-3 text-center transition-colors ${v === 'dark' ? 'border-espresso bg-espresso text-white hover:border-rosewood hover:bg-rosewood' : v === 'rose' ? 'border-rosewood bg-rosewood text-white hover:border-mocha hover:bg-mocha' : 'border-espresso text-espresso hover:bg-espresso hover:text-white'}`
export function Button({ variant = 'rose', className = '', ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: V }) { return <button className={`${cls(variant)} ${className}`} {...p} /> }
export function LinkButton({ variant = 'rose', className = '', ...p }: LinkProps & { variant?: V }) { return <Link className={`${cls(variant)} ${className}`} {...p} /> }
