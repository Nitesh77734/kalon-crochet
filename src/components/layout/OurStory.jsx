import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useStoreSettings } from '../../context/useStoreSettings'
import { useParallax } from '../../hooks/useScrollEffects'
import { Reveal, SafeImage } from '../common/Motion'

function OurStory() {
  const { settings } = useStoreSettings()
  const frameParallax = useParallax(0.09, 36)
  const quoteParallax = useParallax(-0.14, 34)

  return (
    <section className="overflow-hidden bg-oat/70 px-4 py-20 sm:px-6 md:py-28 lg:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-12 md:gap-14">
        {/* Image Side */}
        <div className="relative md:col-span-6">
          <div ref={frameParallax} className="relative">
            <Reveal variant="curtain">
              <div className="image-zoom aspect-[4/5] overflow-hidden rounded-sm bg-sand shadow-[0_28px_60px_-28px_rgba(31,26,23,0.38)]">
                <SafeImage
                  src={settings.story_image_url}
                  alt="Handmade crochet craftsmanship at Kalon"
                  fallbackVariant="decor"
                  fallbackLabel="Every Stitch"
                  fallbackSublabel="Has a story to tell"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </div>

          {/* Parallax Floating Quote */}
          <div
            ref={quoteParallax}
            className="absolute -bottom-6 right-2 z-10 max-w-[230px] rounded-sm border border-linen bg-ivory p-5 shadow-[0_20px_40px_-20px_rgba(31,26,23,0.32)] sm:-right-6 sm:p-6"
          >
            <p className="font-heading text-2xl italic leading-tight text-espresso sm:text-[26px]">
              Made slowly.
            </p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-terracotta">
              Loved forever.
            </p>
          </div>
        </div>

        {/* Copy Side */}
        <Reveal variant="right" className="md:col-span-6 md:pl-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-terracotta">
            A Little About Us
          </p>

          <h2 className="mt-5 font-heading text-4xl font-normal leading-[1.08] text-espresso sm:text-5xl lg:text-6xl">
            Every Stitch Carries{' '}
            <span className="italic text-terracotta">Warmth</span> &amp;
            Patience.
          </h2>

          <p className="mt-6 text-sm leading-8 text-taupe sm:text-[15px]">
            At Kalon Crochet, we believe the most beautiful objects are
            never rushed. Every loop, knot, and finishing edge is shaped
            by hand — giving each creation a gentle character that no
            machine could ever imitate.
          </p>

          <p className="mt-4 text-sm leading-8 text-taupe sm:text-[15px]">
            From everyday totes to intimate home accents, our pieces are
            designed to feel personal from the very first touch.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6 border-y border-linen/90 py-5">
            <div>
              <p className="font-heading text-2xl italic text-espresso">
                Small Batch
              </p>
              <p className="mt-1 text-xs text-taupe">
                Crafted thoughtfully to reduce waste
              </p>
            </div>
            <div>
              <p className="font-heading text-2xl italic text-espresso">
                Gift Ready
              </p>
              <p className="mt-1 text-xs text-taupe">
                Packed with care and handwritten warmth
              </p>
            </div>
          </div>

          <Link
            to="/about"
            className="btn-luxury mt-8 inline-flex items-center gap-3 rounded-full bg-espresso px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta"
          >
            Discover Our Story
            <ArrowUpRight size={15} />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

export default OurStory
