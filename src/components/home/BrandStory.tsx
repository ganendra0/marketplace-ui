import { STORY_IMAGE } from '../../data/products'
import { useToast } from '../../context/ToastContext'
import { Button } from '../common/Button'
import Photo from '../common/Photo'
export default function BrandStory() {
  const toast = useToast()
  return <section className="wrap section-y grid items-center gap-8 md:grid-cols-2 md:gap-16"><div className="aspect-[4/5] overflow-hidden bg-champagne"><Photo src={STORY_IMAGE} alt="Woman in a hijab and jacket" /></div>
    <div><h2 className="mb-5 text-3xl md:text-5xl">Graceful, Bold, &amp; Always On the Move.</h2><p className="mb-7 max-w-md text-base">At Naylareza, we believe that elegance is found in every detail. Our collections are thoughtfully curated to complement your individuality and accompany you through every moment.</p>
      <Button variant="outline" onClick={() => toast('Our story page is coming soon')}>Discover Our Story</Button></div></section>
}
