
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../services/supabase'

function About() {
  const [heroImage, setHeroImage] = useState('/images/about-hero.jpg')
  const [storyImage, setStoryImage] = useState('/images/about-story.jpg')

  useEffect(() => {
    async function loadAboutImages() {
      const { data, error } = await supabase
        .from('store_settings')
        .select('about_hero_image_url, about_story_image_url')
        .eq('id', 1)
        .single()

      if (!error && data) {
        if (data.about_hero_image_url?.trim()) {
          setHeroImage(data.about_hero_image_url.trim())
        }

        if (data.about_story_image_url?.trim()) {
          setStoryImage(data.about_story_image_url.trim())
        }
      }
    }

    loadAboutImages()
  }, [])

  return (
    <main className="bg-alabaster text-espresso">

      {/* Hero Section */}
      <section className="px-5 pt-16 pb-20 md:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-12 md:grid-cols-2">

            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-terracotta">
                The Story Behind Kalon
              </p>

              <h1 className="mt-6 font-heading text-5xl leading-tight md:text-7xl">
                Handmade with
                <span className="block italic text-terracotta">
                  Heart & Soul.
                </span>
              </h1>

              <p className="mt-7 max-w-lg leading-8 text-taupe">
                We believe the most beautiful things are
                made slowly, with patience, creativity
                and a little love in every stitch.
              </p>

              <Link
                to="/shop"
                className="mt-9 inline-block bg-espresso px-8 py-4 text-xs uppercase tracking-widest text-alabaster transition hover:bg-terracotta"
              >
                Explore Collection
              </Link>
            </div>

            <div className="relative">
              <div className="aspect-4/5 overflow-hidden rounded-t-full bg-oat">
                <img
                  src={heroImage}
                  alt="Handmade crochet creations by Kalon Crochet"
                  onError={() => setHeroImage('/images/about-hero.jpg')}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="absolute -bottom-5 -left-5 max-w-42.5 bg-terracotta p-5 text-alabaster">
                <p className="font-heading text-2xl italic">
                  Made slowly.
                </p>
                <p className="mt-2 text-xs">
                  Crafted thoughtfully, always.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-ivory px-5 py-20 md:px-10">
        <div className="mx-auto max-w-4xl text-center">

          <p className="text-xs uppercase tracking-[0.3em] text-terracotta">
            A Little About Us
          </p>

          <h2 className="mt-6 font-heading text-4xl leading-tight md:text-5xl">
            More than crochet.
            <br />
            A feeling of warmth.
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-taupe">
            Kalon Crochet is a celebration of handmade
            artistry. Each creation represents the beauty
            of thoughtful craftsmanship and the charm
            of something made by hand.
          </p>

        </div>
      </section>

      {/* Our Story */}
      <section className="px-5 py-20 md:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">

          <div className="aspect-4/5 overflow-hidden bg-oat">
            <img
              src={storyImage}
              alt="Crochet craftsmanship made with patience and passion"
              onError={() => setStoryImage('/images/about-story.jpg')}
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-terracotta">
              Our Story
            </p>

            <h2 className="mt-5 font-heading text-4xl leading-tight md:text-5xl">
              The beauty of
              <span className="italic"> handmade.</span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-taupe">
              In a world that moves so quickly, we
              appreciate the little things that take
              time. Crochet is one of those beautiful
              crafts where every loop and every stitch
              comes together to create something special.
            </p>

            <p className="mt-4 text-sm leading-8 text-taupe">
              Our goal is to bring this timeless charm
              into everyday life through thoughtful
              handmade creations.
            </p>
          </div>

        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-oat px-5 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-terracotta">
              What We Believe
            </p>

            <h2 className="mt-5 font-heading text-4xl md:text-5xl">
              Our Philosophy
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">

            <div className="bg-ivory p-9">
              <span className="font-heading text-3xl text-terracotta">
                01
              </span>
              <h3 className="mt-6 font-heading text-2xl">
                Thoughtful Craft
              </h3>
              <p className="mt-4 text-sm leading-7 text-taupe">
                We celebrate the beauty of careful
                craftsmanship and attention to detail.
              </p>
            </div>

            <div className="bg-ivory p-9">
              <span className="font-heading text-3xl text-terracotta">
                02
              </span>
              <h3 className="mt-6 font-heading text-2xl">
                Timeless Beauty
              </h3>
              <p className="mt-4 text-sm leading-7 text-taupe">
                We love simple, beautiful creations
                that bring warmth to everyday moments.
              </p>
            </div>

            <div className="bg-ivory p-9">
              <span className="font-heading text-3xl text-terracotta">
                03
              </span>
              <h3 className="mt-6 font-heading text-2xl">
                Made With Love
              </h3>
              <p className="mt-4 text-sm leading-7 text-taupe">
                Every creation is inspired by creativity,
                patience and a love for handmade art.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-24 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-terracotta">
          Discover Something Special
        </p>

        <h2 className="mt-6 font-heading text-4xl md:text-6xl">
          Find your little
          <span className="italic text-terracotta"> piece of joy.</span>
        </h2>

        <p className="mt-6 text-sm text-taupe">
          Explore our thoughtfully handmade collection.
        </p>

        <Link
          to="/shop"
          className="mt-9 inline-block bg-espresso px-10 py-4 text-xs uppercase tracking-widest text-alabaster transition hover:bg-terracotta"
        >
          Shop Collection
        </Link>
      </section>

    </main>
  )
}

export default About
