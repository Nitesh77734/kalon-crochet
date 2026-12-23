
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, BookOpen } from 'lucide-react'
import { supabase } from '../services/supabase'

const stories = [
  {
    id: 'slow-handmade-living',
    category: 'CRAFT & CREATIVITY',
    title: 'The Beauty of Slow, Handmade Living',
    description:
      'Discover why handmade creations bring warmth, meaning and personality into our everyday lives.',
    date: 'DECEMBER 12, 2026',
    number: '01',
    imageKey: 'journal_story_1_image_url',
  },
  {
    id: 'beginner-crochet-guide',
    category: 'CROCHET GUIDES',
    title: 'A Beginner’s Guide to Crochet',
    description:
      'Explore the basics of crochet and discover the joy of creating something with your own hands.',
    date: 'DECEMBER 08, 2026',
    number: '02',
    imageKey: 'journal_story_2_image_url',
  },
  {
    id: 'little-details-home',
    category: 'LIFESTYLE',
    title: 'Little Details That Make a Home',
    description:
      'How thoughtfully handmade pieces can add a personal touch to your favourite spaces.',
    date: 'DECEMBER 02, 2026',
    number: '03',
    imageKey: 'journal_story_3_image_url',
  },
]

function Journal() {
  const [images, setImages] = useState({
    journal_featured_image_url: '',
    journal_story_1_image_url: '',
    journal_story_2_image_url: '',
    journal_story_3_image_url: '',
  })

  useEffect(() => {
    async function loadJournalImages() {
      const { data, error } = await supabase
        .from('store_settings')
        .select(
          'journal_featured_image_url, journal_story_1_image_url, journal_story_2_image_url, journal_story_3_image_url'
        )
        .eq('id', 1)
        .single()

      if (!error && data) {
        setImages({
          journal_featured_image_url:
            data.journal_featured_image_url?.trim() || '',
          journal_story_1_image_url:
            data.journal_story_1_image_url?.trim() || '',
          journal_story_2_image_url:
            data.journal_story_2_image_url?.trim() || '',
          journal_story_3_image_url:
            data.journal_story_3_image_url?.trim() || '',
        })
      }
    }

    loadJournalImages()
  }, [])

  const handleImageError = (key) => {
    setImages((prev) => ({
      ...prev,
      [key]: '',
    }))
  }

  return (
    <main className="min-h-screen bg-alabaster">
      {/* Hero */}
      <section className="px-5 pb-20 pt-20 md:pb-28 md:pt-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.3em] text-terracotta">
            Stories & Inspiration
          </p>

          <div className="mt-5 grid gap-8 md:grid-cols-2 md:items-end">
            <h1 className="font-heading text-5xl leading-tight text-espresso md:text-7xl">
              The Journal<span className="text-terracotta">.</span>
            </h1>

            <p className="max-w-md text-sm leading-8 text-taupe md:justify-self-end">
              A little space for creativity, craftsmanship and the beautiful
              world of handmade crochet. Stories to inspire a slower,
              more thoughtful way of living.
            </p>
          </div>

          <div className="mt-12 h-px bg-taupe/30" />
        </div>
      </section>

      {/* Featured Story */}
      <section className="px-5 pb-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <Link
            to="/journal/more-than-handmade"
            className="group flex min-h-80 items-center justify-center overflow-hidden bg-oat"
          >
            {images.journal_featured_image_url ? (
              <img
                src={images.journal_featured_image_url}
                alt="Featured handmade crochet story"
                onError={() =>
                  handleImageError('journal_featured_image_url')
                }
                className="h-full min-h-80 w-full object-cover transition duration-700 group-hover:scale-105"
              />
            ) : (
              <div className="p-10 text-center">
                <BookOpen size={42} className="mx-auto text-terracotta" />
                <p className="mt-5 font-heading text-3xl text-espresso">
                  Made with patience.
                </p>
                <p className="mt-2 text-xs uppercase tracking-widest text-taupe">
                  The art of handmade
                </p>
              </div>
            )}
          </Link>

          <div className="md:pl-8">
            <p className="text-xs uppercase tracking-[0.25em] text-terracotta">
              Featured Story
            </p>

            <Link to="/journal/more-than-handmade">
              <h2 className="mt-5 font-heading text-4xl leading-tight text-espresso transition hover:text-terracotta md:text-5xl">
                More Than Just a Handmade Creation.
              </h2>
            </Link>

            <p className="mt-5 text-sm leading-8 text-taupe">
              Every stitch carries time, care and creativity. Discover the
              little things that make handmade crochet so special and why
              thoughtful craftsmanship will always have a place in our homes.
            </p>

            <p className="mt-5 text-xs tracking-widest text-taupe">
              CRAFT & CREATIVITY · 5 MIN READ
            </p>

            <Link
              to="/journal/more-than-handmade"
              className="mt-7 inline-flex items-center gap-2 border-b border-terracotta pb-2 text-xs uppercase tracking-widest text-espresso transition hover:text-terracotta"
            >
              Read Featured Story <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Stories */}
      <section className="bg-oat px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-terracotta">
                Read & Explore
              </p>
              <h2 className="mt-3 font-heading text-4xl text-espresso">
                Latest Stories
              </h2>
            </div>

            <span className="hidden text-sm text-taupe md:block">
              Ideas, inspiration & handmade living
            </span>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {stories.map((story) => (
              <article key={story.id} className="group">
                <Link
                  to={`/journal/${story.id}`}
                  className="block"
                >
                  <div className="flex aspect-4/3 items-center justify-center overflow-hidden bg-ivory">
                    {images[story.imageKey] ? (
                      <img
                        src={images[story.imageKey]}
                        alt={story.title}
                        onError={() => handleImageError(story.imageKey)}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <span className="font-heading text-6xl text-terracotta/40">
                        {story.number}
                      </span>
                    )}
                  </div>

                  <p className="mt-6 text-[10px] tracking-[0.2em] text-terracotta">
                    {story.category}
                  </p>

                  <h3 className="mt-3 font-heading text-2xl leading-snug text-espresso transition group-hover:text-terracotta">
                    {story.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-taupe">
                    {story.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-taupe/30 pt-4">
                    <span className="text-[10px] tracking-widest text-taupe">
                      {story.date}
                    </span>

                    <span className="text-terracotta transition group-hover:translate-x-1 group-hover:-translate-y-1">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-24 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-terracotta">
          Discover Kalon
        </p>

        <h2 className="mx-auto mt-5 max-w-2xl font-heading text-4xl leading-tight text-espresso md:text-5xl">
          Find Something Made Just for You.
        </h2>

        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-taupe">
          Explore our collection of thoughtful, handmade crochet creations.
        </p>

        <Link
          to="/shop"
          className="mt-8 inline-flex items-center gap-3 bg-espresso px-8 py-4 text-xs uppercase tracking-widest text-alabaster transition hover:bg-terracotta"
        >
          Explore Collection <ArrowUpRight size={16} />
        </Link>
      </section>
    </main>
  )
}

export default Journal
