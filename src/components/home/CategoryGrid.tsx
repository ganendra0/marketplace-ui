import { Link } from 'react-router-dom'
import { CATEGORIES, CATEGORY_IMAGE } from '../../data/products'
import SectionHeading from '../common/SectionHeading'
import Photo from '../common/Photo'
export default function CategoryGrid() {
  return <section className="wrap section-y"><SectionHeading title="Explore Our Collections" subtitle="Find your perfect expression of elegance." />
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">{CATEGORIES.map((c) => <Link key={c} to={`/shop/${c}`} className="group relative aspect-[3/4] overflow-hidden">
      <Photo src={CATEGORY_IMAGE[c]} alt={`${c} collection`} className="transition-transform duration-700 group-hover:scale-105" />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/60 to-transparent px-5 pb-4 pt-12 font-serif text-3xl text-white">{c}</span></Link>)}</div></section>
}
