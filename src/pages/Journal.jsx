import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { useStoreSettings } from '../context/useStoreSettings'
import { Reveal, SafeImage } from '../components/common/Motion'

const stories = [
  {
    id: 'slow-handmade-living',
    category: 'CRAFT & CREATIVITY',
    title: 'The Beauty of Slow, Handmade Living',
    description:
      'Discover why handmade creations bring warmth, meaning, and quiet character into our everyday lives.',
    date: 'DECEMBER 12, 2026',
    number: '01',
    imageKey: 'journal_story_1_image_url',
    variant: 'bags',
  },
  {
    id: 'beginner-crochet-guide',
    category: 'CROCHET GUIDES',
    title: 'A Beginner’s Guide to Crochet',
    description:
      'Explore the basics of crochet and discover the joy of creating something lasting with your own hands.',
    date: 'DECEMBER 08, 2026',
    number: '02',
    imageKey: 'journal_story_2_image_url',
    variant: 'accessories',
  },
  {
    id: 'little-details-home',
    category: 'LIFESTYLE',
    title: 'Little Details That Make a Home',
    description:
      'How thoughtfully handmade pieces can add a soft, personal touch to your favourite spaces.',
    date: 'DECEMBER 02, 2026',
    number: '03',
    imageKey: 'journal_story_3_image_url',
    variant: 'decor',
  },
]

function Journal() {
  const { settings } = useStoreSettings()

  return (
    <main className="page-enter min-h-screen bg-alabaster">
      {/* Header */}
      <section className="linen-texture border-b border-linen px-4 pb-14 pt-14 sm:px-6 md:pb-20 md:pt-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-terracotta">
            <Sparkles size={12} />
            Stories &amp; Inspiration
          </p>

          <div className="mt-4 grid gap-6 md:grid-cols-2 md:items-end">
            <h1 className="font-heading text-5xl font-normal leading-none text-espresso sm:text-6xl md:text-7xl">
              The <span className="italic text-terracotta">Journal.</span>
            </h1>

            <p className="max-w-md text-sm leading-8 text-taupe md:justify-self-end">
              A quiet space for creativity, craftsmanship, and the art of
              slow handmade living.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Story */}
      <section className="px-4 py-16 sm:px-6 md:py-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-12">
          <Reveal variant="curtain" className="md:col-span-7">
            <Link
              to="/journal/more-than-handmade"
              className="group image-zoom block aspect-[16/11] overflow-hidden rounded-sm bg-oat"
            >
              <SafeImage
                src={settings.journal_featured_image_url}
                alt="Featured handmade crochet story"
                fallbackVariant="bags"
                fallbackLabel="Made with Patience"
                fallbackSublabel="Featured Journal Story"
                className="h-full w-full object-cover"
              />
            </Link>
          </Reveal>

          <Reveal variant="right" className="md:col-span-5 md:pl-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-terracotta">
              Featured Story
            </p>
            <Link to="/journal/more-than-handmade">
              <h2 className="mt-4 font-heading text-4xl leading-tight text-espresso transition hover:text-terracotta sm:text-5xl">
                More Than Just a Handmade Creation.
              </h2>
            </Link>
            <p className="mt-5 text-sm leading-8 text-taupe">
              Every stitch carries time, care, and creativity. Discover why
              thoughtful craftsmanship will always hold a timeless place in
              our homes and wardrobes.
            </p>
            <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-taupe">
              Craft &amp; Creativity · 5 Min Read
            </p>
            <Link
              to="/journal/more-than-handmade"
              className="mt-7 inline-flex items-center gap-2 border-b border-espresso pb-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-espresso transition hover:border-terracotta hover:text-terracotta"
            >
              Read Story
              <ArrowUpRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Latest Stories */}
      <section className="bg-oat/75 px-4 py-20 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-12 flex items-end justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-terracotta">
                Read &amp; Explore
              </p>
              <h2 className="mt-2 font-heading text-4xl text-espresso sm:text-5xl">
                Latest <span className="italic">Stories</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-8 md:grid-cols-3">
            {stories.map((story, idx) => (
              <Reveal key={story.id} delay={idx * 110}>
                <article className="group h-full">
                  <Link to={`/journal/${story.id}`} className="block">
                    <div className="image-zoom aspect-[4/3] overflow-hidden rounded-sm bg-ivory">
                      <SafeImage
                        src={settings[story.imageKey]}
                        alt={story.title}
                        fallbackVariant={story.variant}
                        fallbackLabel={story.number}
                        fallbackSublabel={story.category}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-terracotta">
                      {story.category}
                    </p>
                    <h3 className="mt-2.5 font-heading text-2xl leading-snug text-espresso transition group-hover:text-terracotta sm:text-[26px]">
                      {story.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-7 text-taupe">
                      {story.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-linen pt-4">
                      <span className="text-[10px] tracking-[0.18em] text-taupe">
                        {story.date}
                      </span>
                      <ArrowUpRight
                        size={18}
                        className="text-terracotta transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </div>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <Reveal className="px-5 py-20 text-center">
        <h2 className="font-heading text-4xl text-espresso sm:text-5xl">
          Find Something <span className="italic text-terracotta">Made for You.</span>
        </h2>
        <Link
          to="/shop"
          className="btn-luxury mt-7 inline-flex items-center gap-2.5 rounded-full bg-espresso px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ivory hover:bg-terracotta"
        >
          Explore Collection
          <ArrowRight size={15} />
        </Link>
      </Reveal>
    </main>
  )
}

export default Journal
