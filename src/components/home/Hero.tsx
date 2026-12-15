import { HERO_IMAGE } from '../../data/products'
import { LinkButton } from '../common/Button'
import Photo from '../common/Photo'
export default function Hero() {
  return <section className="overflow-hidden bg-ivory"><div className="wrap grid items-center gap-8 py-8 sm:py-10 md:grid-cols-[1.05fr_1fr] md:gap-6 md:py-0 md:min-h-[600px]">
    <div className="relative z-10 self-center"><h1 className="mb-5 max-w-[12ch] text-[clamp(3rem,5.5vw,4.5rem)] font-normal leading-[0.98]">Elegance in <em>Every</em> Layer</h1>
      <p className="mb-8 max-w-sm">Discover timeless modest essentials, thoughtfully curated for your everyday elegance.</p>
      <div className="flex flex-wrap gap-3"><LinkButton to="/shop">Explore Collection</LinkButton><LinkButton to="/shop/Pashmina" variant="outline">Discover More</LinkButton></div></div>
    <div className="h-[360px] overflow-hidden rounded-t-[160px] bg-blush sm:h-[440px] sm:rounded-t-[220px] md:mt-8 md:h-[540px] md:rounded-t-[280px]"><Photo src={HERO_IMAGE} alt="Woman wearing an ivory hijab" /></div></div></section>
}
