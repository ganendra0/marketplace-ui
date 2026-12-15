import { Minus, Plus } from 'lucide-react'
export default function QtyStepper({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return <div className="inline-flex items-center border border-line bg-white">
    <button aria-label="Decrease quantity" className="grid h-10 w-9 place-items-center" onClick={() => onChange(Math.max(1, value - 1))}><Minus size={14} /></button>
    <span className="w-9 text-center">{value}</span>
    <button aria-label="Increase quantity" className="grid h-10 w-9 place-items-center" onClick={() => onChange(value + 1)}><Plus size={14} /></button></div>
}
