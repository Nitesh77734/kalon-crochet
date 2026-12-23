import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Star } from 'lucide-react'
import { useStoreSettings } from '../../context/useStoreSettings'
import { useParallax } from '../../hooks/useScrollEffects'
import { SafeImage } from '../common/Motion'

function Hero() {
  const { settings } = useStoreSettings()
  const imageParallax = useParallax(0.08, 42)
  const badgeParallax = useParallax(-0.14, 34)
  const ringParallax = useParallax(0.18, 48)

  return (
    <section className="linen-texture relative overflow-hidden bg-alabaster">
      {/* Subtle Ambient Warmth */}
      <div className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-sand/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-28 bottom-10 h-96 w-96 rounded-full bg-terracotta/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 md:grid-cols-12 md:gap-10 md:pb-24 md:pt-14 lg:px-10">
        {/* Left Editorial Column */}
        <div className="relative z-10 md:col-span-6 lg:col-span-6">
          <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-linen bg-ivory/90 px-4 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-cocoa">
              The Art of Slow Handmade
            </span>
          </div>

          <h1 className="animate-fade-up delay-100 mt-6 font-heading text-[3.3rem] font-normal leading-[1.02] tracking-[-0.02em] text-espresso sm:text-6xl md:text-[4.2rem] lg:text-[5.25rem]">
            Stitched by
            <br />
            <span className="italic text-terracotta">Hand,</span> Kept
            <br />
            for <span className="italic">Years.</span>
          </h1>

          <p className="animate-fade-up delay-200 mt-6 max-w-md text-sm leading-7 text-taupe sm:text-[15px] sm:leading-8">
            Modern heirloom crochet pieces crafted in small batches —
            bringing tactile warmth, quiet elegance, and unmistakable soul
            into your everyday rituals.
          </p>

          <div className="animate-fade-up delay-300 mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/shop"
              className="btn-luxury inline-flex items-center gap-3 rounded-full bg-espresso px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ivory shadow-[0_14px_30px_-14px_rgba(31,26,23,0.65)] hover:bg-terracotta"
            >
              Explore Collection
              <ArrowRight size={15} />
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-ivory/80 px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-espresso backdrop-blur-sm transition hover:border-espresso hover:bg-ivory"
            >
              Our Story
            </Link>
          </div>

          {/* Editorial Micro-Stats */}
          <div className="animate-fade-up delay-400 mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-linen pt-6">
            <div>
              <p className="font-heading text-2xl font-medium text-espresso sm:text-3xl">
                100%
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-taupe">
                Handmade
              </p>
            </div>
            <div className="border-l border-linen pl-4">
              <p className="font-heading text-2xl font-medium text-espresso sm:text-3xl">
                Small
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-taupe">
                Batch Craft
              </p>
            </div>
            <div className="border-l border-linen pl-4">
              <p className="flex items-center gap-1 font-heading text-2xl font-medium text-espresso sm:text-3xl">
                4.9
                <Star size={14} className="fill-terracotta text-terracotta" />
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-taupe">
                Loved Quality
              </p>
            </div>
          </div>
        </div>

        {/* Right Layered Parallax Visual */}
        <div className="relative md:col-span-6 lg:col-span-6">
          {/* Decorative Rotating Seal */}
          <div
            ref={ringParallax}
            className="pointer-events-none absolute -right-4 -top-6 z-20 hidden h-28 w-28 items-center justify-center rounded-full border border-dashed border-terracotta/45 bg-alabaster/75 backdrop-blur-sm sm:flex"
          >
            <div className="animate-spin-slow flex h-full w-full items-center justify-center">
              <Sparkles size={18} className="text-terracotta" />
            </div>
            <span className="absolute text-[8px] font-semibold uppercase tracking-[0.26em] text-espresso">
              Slow Made
            </span>
          </div>

          <div
            ref={imageParallax}
            className="animate-soft-scale delay-200 relative mx-auto max-w-md md:ml-auto md:max-w-[460px]"
          >
            {/* Architectural offset frame */}
            <div className="absolute -inset-3 rounded-t-[260px] rounded-b-sm border border-brass/50 sm:-inset-4" />

            <div className="image-zoom relative aspect-[4/5] overflow-hidden rounded-t-[240px] rounded-b-sm bg-oat shadow-[0_32px_70px_-30px_rgba(31,26,23,0.42)]">
              <SafeImage
                src={settings.hero_image_url}
                alt="Handcrafted crochet collection by Kalon Crochet"
                loading="eager"
                fetchPriority="high"
                fallbackVariant="bags"
                fallbackLabel="Kalon Atelier"
                fallbackSublabel="Slow made · Every stitch tells a story"
                className="animate-ken-burns h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/25 via-transparent to-transparent" />
            </div>

            {/* Floating Editorial Tag */}
            <div
              ref={badgeParallax}
              className="animate-float-slow absolute -bottom-5 left-2 z-20 max-w-[230px] rounded-xl border border-linen bg-ivory/95 px-5 py-4 shadow-[0_18px_36px_-18px_rgba(31,26,23,0.35)] backdrop-blur-md sm:-left-10"
            >
              <p className="font-heading text-xl italic leading-tight text-espresso">
                Crafted with care
              </p>
              <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-terracotta">
                Every stitch tells a story
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
