import { useState } from 'react'
import Photo from '../common/Photo'
export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0)
  return <div className="grid min-w-0 gap-3 md:grid-cols-[72px_minmax(0,1fr)]">
    <div className="order-2 flex gap-2.5 overflow-x-auto md:order-1 md:flex-col md:overflow-visible">
      {images.map((s, j) => <button key={s + j} aria-label={`Photo ${j + 1}`} onClick={() => setI(j)} className={`relative aspect-[3/4] w-16 shrink-0 overflow-hidden border sm:w-[72px] md:w-full ${i === j ? 'border-espresso' : 'border-transparent opacity-60'}`}><Photo src={s} alt={`${name} thumbnail ${j + 1}`} className="absolute inset-0" /></button>)}</div>
    <div className="relative order-1 aspect-square min-w-0 overflow-hidden bg-champagne md:order-2 md:aspect-[4/5]"><Photo src={images[i]} alt={`${name} photo ${i + 1}`} className="absolute inset-0" /></div></div>
}
