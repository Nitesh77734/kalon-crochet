import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { useStoreSettings } from '../context/useStoreSettings'
import { useParallax } from '../hooks/useScrollEffects'
import { FlipCard, Reveal, SafeImage } from '../components/common/Motion'

const pillars = [
  {
    number: '01',
    title: 'Thoughtful Craft',
    short: 'Careful craftsmanship and quiet attention to every stitch.',
    detail:
      'Each piece moves at the rhythm of human hands — never rushed, checked for tension, symmetry, and long-lasting finish.',
  },
  {
    number: '02',
    title: 'Timeless Beauty',
    short: 'Simple, warm silhouettes designed to outlast fleeting trends.',
    detail:
      'Rooted in earthy neutrals and organic textures so every piece blends seamlessly into your wardrobe and home year after year.',
  },
  {
    number: '03',
    title: 'Made With Love',
    short: 'Inspired by patience, creativity, and genuine human warmth.',
    detail:
      'When you hold a Kalon piece, you hold hours of calm dedication — an antidote to disposable, mass-produced fashion.',
  },
]

function About() {
  const { settings } = useStoreSettings()
  const heroParallax = useParallax(0.08, 36)
  const storyParallax = useParallax(-0.08, 32)

  return (
    <main className="page-enter bg-alabaster text-espresso">
      {/* Hero */}
      <section className="linen-texture overflow-hidden px-4 pb-20 pt-12 sm:px-6 md:pt-16 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-terracotta">
              <Sparkles size={12} />
              The Story Behind Kalon
            </p>

            <h1 className="mt-5 font-heading text-5xl font-normal leading-[1.03] sm:text-6xl lg:text-7xl">
              Handmade with{' '}
              <span className="block italic text-terracotta">
                Heart &amp; Soul.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-8 text-taupe sm:text-[15px]">
              We believe the most cherished things in life are made slowly —
              with patience, warmth, and unmistakable love woven into every
              single stitch.
            </p>

            <Link
              to="/shop"
              className="btn-luxury mt-8 inline-flex items-center gap-3 rounded-full bg-espresso px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ivory hover:bg-terracotta"
            >
              Explore Collection
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="relative md:col-span-6">
            <div ref={heroParallax} className="relative mx-auto max-w-md md:ml-auto">
              <div className="absolute -inset-3 rounded-t-[260px] rounded-b-sm border border-brass/50" />
              <div className="aspect-[4/5] overflow-hidden rounded-t-[240px] rounded-b-sm bg-oat shadow-[0_28px_60px_-28px_rgba(31,26,23,0.4)]">
                <SafeImage
                  src={settings.about_hero_image_url}
                  alt="Handmade crochet creations by Kalon Crochet"
                  loading="eager"
                  fallbackVariant="bags"
                  fallbackLabel="Kalon Story"
                  fallbackSublabel="Crafted thoughtfully, always"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="animate-float-slow absolute -bottom-5 left-2 max-w-[200px] rounded-sm bg-terracotta p-5 text-ivory shadow-lg sm:-left-8">
                <p className="font-heading text-2xl italic leading-tight">
                  Made slowly.
                </p>
                <p className="mt-1.5 text-[10px] uppercase tracking-[0.18em] text-ivory/85">
                  Crafted with patience
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Interlude */}
      <section className="border-y border-linen bg-ivory px-5 py-20 text-center">
        <Reveal className="mx-auto max-w-3xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-terracotta">
            Our Belief
          </p>
          <h2 className="mt-5 font-heading text-4xl font-normal leading-tight text-espresso sm:text-5xl md:text-6xl">
            More than crochet.{' '}
            <span className="italic text-terracotta">A feeling of warmth.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-taupe sm:text-[15px]">
            Kalon Crochet celebrates the quiet luxury of handmade artistry.
            Each piece is crafted in small batches, carrying the calm rhythm
            and individuality of real handwork.
          </p>
        </Reveal>
      </section>

      {/* Story Split */}
      <section className="overflow-hidden px-4 py-20 sm:px-6 md:py-28 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-12 md:gap-14">
          <div ref={storyParallax} className="md:col-span-6">
            <Reveal variant="curtain">
              <div className="aspect-[4/5] overflow-hidden rounded-sm bg-oat shadow-[0_24px_50px_-28px_rgba(31,26,23,0.35)]">
                <SafeImage
                  src={settings.about_story_image_url}
                  alt="Crochet craftsmanship made with patience"
                  fallbackVariant="accessories"
                  fallbackLabel="Slow Craft"
                  fallbackSublabel="Loop by loop, made to last"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </div>

          <Reveal variant="right" className="md:col-span-6 md:pl-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-terracotta">
              Our Craft
            </p>
            <h2 className="mt-4 font-heading text-4xl leading-tight sm:text-5xl">
              The beauty of{' '}
              <span className="italic text-terracotta">handmade.</span>
            </h2>
            <p className="mt-6 text-sm leading-8 text-taupe sm:text-[15px]">
              In a world moving faster than ever, we cherish the crafts that
              ask us to pause. Crochet turns a single strand of soft yarn into
              structure, texture, and warmth through nothing more than a hook
              and patient hands.
            </p>
            <p className="mt-4 text-sm leading-8 text-taupe sm:text-[15px]">
              Our goal is to weave this timeless calm into everyday objects
              you&apos;ll love carrying, decorating with, and gifting to the
              people who matter most.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3D Flip Philosophy Cards */}
      <section className="bg-oat/80 px-4 py-20 sm:px-6 md:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-14 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-terracotta">
              What We Believe
            </p>
            <h2 className="mt-4 font-heading text-4xl sm:text-5xl">
              Our <span className="italic text-terracotta">Philosophy</span>
            </h2>
            <p className="mt-3 text-sm text-taupe">
              Hover or tap each card to flip and read our craft commitment.
            </p>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map((item, idx) => (
              <Reveal key={item.number} delay={idx * 110} className="group">
                <FlipCard
                  aspectClass="aspect-[4/3.6]"
                  front={
                    <div className="flex h-full flex-col justify-between rounded-sm border border-linen bg-ivory p-8">
                      <span className="font-heading text-4xl italic text-terracotta">
                        {item.number}
                      </span>
                      <div>
                        <h3 className="font-heading text-3xl text-espresso">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-taupe">
                          {item.short}
                        </p>
                      </div>
                    </div>
                  }
                  back={
                    <div className="flex h-full flex-col justify-between rounded-sm bg-espresso p-8 text-ivory">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-brass">
                        Value {item.number}
                      </span>
                      <div>
                        <h3 className="font-heading text-2xl italic text-ivory">
                          {item.title}
                        </h3>
                        <div className="my-4 h-px w-10 bg-terracotta" />
                        <p className="text-sm leading-7 text-ivory/82">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  }
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <Reveal className="px-5 py-24 text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-terracotta">
          Discover Something Special
        </p>
        <h2 className="mt-5 font-heading text-4xl sm:text-5xl md:text-6xl">
          Find your little{' '}
          <span className="italic text-terracotta">piece of joy.</span>
        </h2>
        <Link
          to="/shop"
          className="btn-luxury mt-8 inline-flex items-center gap-3 rounded-full bg-espresso px-9 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ivory hover:bg-terracotta"
        >
          Shop Collection
          <ArrowRight size={15} />
        </Link>
      </Reveal>
    </main>
  )
}

export default About
