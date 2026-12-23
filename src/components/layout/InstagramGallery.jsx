
import { useEffect, useState } from 'react'
import { supabase } from '../../services/supabase'

const galleryItems = [
  {
    number: '01',
    label: 'Handmade Details',
    imageField: 'gallery_image_1_url',
    fallback: '/images/gallery-1.jpg',
  },
  {
    number: '02',
    label: 'Everyday Crochet',
    imageField: 'gallery_image_2_url',
    fallback: '/images/gallery-2.jpg',
  },
  {
    number: '03',
    label: 'Made with Love',
    imageField: 'gallery_image_3_url',
    fallback: '/images/gallery-3.jpg',
  },
  {
    number: '04',
    label: 'Little Joys',
    imageField: 'gallery_image_4_url',
    fallback: '/images/gallery-4.jpg',
  },
]

function InstagramGallery() {
  const [images, setImages] = useState(
    galleryItems.map((item) => item.fallback)
  )

  useEffect(() => {
    async function loadGalleryImages() {
      const { data, error } = await supabase
        .from('store_settings')
        .select(
          'gallery_image_1_url, gallery_image_2_url, gallery_image_3_url, gallery_image_4_url'
        )
        .eq('id', 1)
        .single()

      if (!error && data) {
        setImages(
          galleryItems.map((item) => {
            return data[item.imageField]?.trim() || item.fallback
          })
        )
      }
    }

    loadGalleryImages()
  }, [])

  const handleImageError = (index) => {
    setImages((currentImages) =>
      currentImages.map((image, i) =>
        i === index ? galleryItems[index].fallback : image
      )
    )
  }

  return (
    <section className="bg-alabaster px-5 py-20 md:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="reveal mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-terracotta">
              A Glimpse of Kalon
            </p>

            <h2 className="mt-4 font-heading text-4xl text-espresso md:text-5xl">
              Kalon Moments.
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-taupe">
              Little details, beautiful textures and the charm
              of thoughtfully handmade creations.
            </p>
          </div>

          {/* Instagram Text Icon */}
          <a
            href="https://www.instagram.com/fromyarn2you?dmpr=MWdjeDRreTF6MmE1ZQ=="
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-3 text-sm text-espresso transition-colors hover:text-terracotta"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-espresso text-xs font-semibold">
              IG
            </span>
            @kaloncrochet
            <span className="text-lg">↗</span>
          </a>
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={item.number}
              style={{ transitionDelay: `${index * 120}ms` }}
              className="reveal group"
            >
              <div className="image-zoom relative aspect-square overflow-hidden bg-oat">

                <img
                  src={images[index]}
                  alt={item.label}
                  loading="lazy"
                  onError={() => handleImageError(index)}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 flex items-end bg-espresso/0 p-4 transition duration-500 group-hover:bg-espresso/30">
                  <span className="translate-y-3 text-xs uppercase tracking-widest text-ivory opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {item.label}
                  </span>
                </div>

              </div>

              <p className="mt-3 text-[10px] uppercase tracking-widest text-taupe">
                {item.number} / {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Button */}
        <div className="reveal mt-12 text-center">
          <a
            href="https://www.instagram.com/fromyarn2you?dmpr=MWdjeDRreTF6MmE1ZQ=="
            target="_blank"
            rel="noreferrer"
            className="premium-button inline-flex items-center gap-3 border border-espresso px-7 py-4 text-xs uppercase tracking-widest text-espresso hover:bg-espresso hover:text-ivory"
          >
            Follow Our Journey
            <span className="text-lg">↗</span>
          </a>
        </div>

      </div>
    </section>
  )
}

export default InstagramGallery
