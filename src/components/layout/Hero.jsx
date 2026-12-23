import { useEffect, useState } from 'react'
import { supabase } from '../../services/supabase'

function Hero() {
  const [heroImage, setHeroImage] = useState('/images/crochet-hero.jpg')

  useEffect(() => {
    async function loadHeroImage() {
      const { data, error } = await supabase
        .from('store_settings')
        .select('hero_image_url')
        .eq('id', 1)
        .single()

      if (!error && data?.hero_image_url?.trim()) {
        setHeroImage(data.hero_image_url.trim())
      }
    }

    loadHeroImage()
  }, [])

  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-10 md:grid-cols-2 md:px-10 md:py-14">

      {/* Left Content */}
      <div className="max-w-xl animate-slide-right">
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-terracotta">
          The Art of Handmade
        </p>

        <h1 className="animate-fade-up font-heading text-5xl leading-tight text-espresso md:text-6xl lg:text-7xl">
          Made by Hand,
          <br />
          <span className="italic">Made with</span>
          <br />
          Love.
        </h1>

        <p className="mt-6 max-w-md animate-fade-up text-sm leading-7 text-taupe delay-200 md:text-base">
          Discover thoughtfully handcrafted crochet pieces,
          made with patience, creativity and love in every stitch.
        </p>

        <a
          href="#shop"
          className="premium-button mt-9 inline-flex items-center bg-espresso px-8 py-4 text-xs uppercase tracking-[0.18em] text-ivory hover:bg-terracotta"
        >
          Explore Collection
          <span className="ml-4">→</span>
        </a>

        <p className="mt-8 text-xs tracking-wider text-taupe">
          SLOW MADE · TIMELESSLY LOVED
        </p>
      </div>

      {/* Right Image */}
      <div className="relative animate-soft-scale delay-200">
        <div className="image-zoom aspect-4/5 overflow-hidden rounded-sm bg-oat">
          <img
            src={heroImage}
            alt="Handcrafted crochet collection by Kalon Crochet"
            onError={() => setHeroImage('/images/crochet-hero.jpg')}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="absolute -bottom-5 -left-5 hidden bg-ivory px-6 py-4 shadow-sm transition-transform duration-500 hover:-translate-y-2 sm:block">
          <p className="font-heading text-lg italic text-espresso">
            Crafted with care
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-widest text-taupe">
            Every stitch tells a story
          </p>
        </div>
      </div>

    </section>
  )
}

export default Hero