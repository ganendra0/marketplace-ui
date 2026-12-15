import { products } from '../data/products'
import Hero from '../components/home/Hero'
import CategoryGrid from '../components/home/CategoryGrid'
import CampaignBanner from '../components/home/CampaignBanner'
import BrandStory from '../components/home/BrandStory'
import Newsletter from '../components/home/Newsletter'
import ProductGrid from '../components/product/ProductGrid'
import SectionHeading from '../components/common/SectionHeading'
import { LinkButton } from '../components/common/Button'
export default function Home() {
  return <>
    <Hero /><CategoryGrid />
    <section className="wrap section-bottom"><SectionHeading title="New Arrivals" subtitle="Discover the latest pieces from Naylareza." action={<LinkButton to="/shop/New" variant="outline">View all</LinkButton>} /><ProductGrid products={products.filter((p) => p.isNew).slice(0, 4)} /></section>
    <CampaignBanner />
    <section className="wrap section-y"><SectionHeading title="Most Loved Pieces" /><ProductGrid products={products.filter((p) => p.isBestseller).slice(0, 4)} /></section>
    <BrandStory /><Newsletter /></>
}
