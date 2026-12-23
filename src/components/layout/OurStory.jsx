
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { supabase } from '../../services/supabase'

function OurStory() {
  const fallbackImage = '/images/crochet-story.jpg'
  const [storyImage, setStoryImage] = useState(fallbackImage)

  useEffect(() => {
    async function loadStoryImage() {
      const { data, error } = await supabase
        .from('store_settings')
        .select('story_image_url')
        .eq('id', 1)
        .single()

      if (!error && data?.story_image_url?.trim()) {
        setStoryImage(data.story_image_url.trim())
      }
    }

    loadStoryImage()
  }, [])

  return (
    <section className="overflow-hidden bg-alabaster px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

        {/* Image Side */}
        <div className="reveal relative">
          <div className="image-zoom aspect-4/5 overflow-hidden bg-oat">
            <img
              src={storyImage}
              alt="Beautiful handmade crochet craftsmanship"
              onError={() => setStoryImage(fallbackImage)}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="absolute -bottom-5 -right-4 bg-ivory px-6 py-5 shadow-sm md:-right-5">
            <p className="font-heading text-2xl italic text-espresso">
              Made slowly.
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-widest text-taupe">
              Loved forever.
            </p>
          </div>
        </div>

        {/* Content Side */}
        <div className="reveal md:pl-8">
          <p className="text-xs uppercase tracking-[0.3em] text-terracotta">
            A Little About Us
          </p>

          <h2 className="mt-6 font-heading text-4xl leading-tight text-espresso md:text-5xl lg:text-6xl">
            Every Stitch Has a Story.
          </h2>

          <p className="mt-6 text-sm leading-8 text-taupe">
            At Kalon Crochet, we believe the most beautiful things
            are made with patience and care. Every creation reflects
            the beauty of handmade craftsmanship and the joy of
            creating something meaningful.
          </p>

          <p className="mt-4 text-sm leading-8 text-taupe">
            From thoughtful everyday accessories to charming home
            details, each piece brings a little warmth into your life.
          </p>

          <Link
            to="/about"
            className="premium-button mt-9 inline-flex items-center gap-5 border-b border-espresso pb-3 text-xs uppercase tracking-[0.2em] text-espresso hover:border-terracotta hover:text-terracotta"
          >
            Discover Our Story
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  )
}

export default OurStory
