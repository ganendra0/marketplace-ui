import { CAMPAIGN_IMAGE } from '../../data/products'
import { LinkButton } from '../common/Button'
import Photo from '../common/Photo'
export default function CampaignBanner() {
  return <section className="bg-blush"><div className="wrap grid items-center gap-6 py-8 md:grid-cols-[0.9fr_1.1fr] md:gap-10 md:py-10"><div className="md:px-8"><h2 className="mb-4 text-[clamp(2.25rem,4.8vw,4rem)] font-normal italic">Flowers Collection</h2><p className="mb-6 text-base sm:text-lg">Soft Details, Timeless Elegance.</p><LinkButton to="/shop/Scarf">Discover the Collection</LinkButton></div>
    <div className="h-[300px] overflow-hidden sm:h-[380px] md:h-[500px]"><Photo src={CAMPAIGN_IMAGE} alt="Woman in a floral hijab outdoors" /></div></div></section>
}
