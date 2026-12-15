export default function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return <img src={src} alt={alt} loading="lazy" referrerPolicy="no-referrer" className={`h-full w-full bg-champagne object-cover ${className}`} />
}
