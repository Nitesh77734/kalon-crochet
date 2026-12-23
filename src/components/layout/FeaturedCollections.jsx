import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Layers, Sparkles } from 'lucide-react'
import { getActiveProducts } from '../../services/productService'
import { EditorialArtwork, FlipCard, Reveal } from '../common/Motion'

const collections = [
  {
    number: '01',
    name: 'Bags & Totes',
    description: 'Carry something beautifully handmade.',
    story:
      'Sturdy, tactile everyday totes and effortless slings woven stitch by stitch to hold up to real life while looking quietly elevated.',
    craftMeta: '6–10 Craft Hours',
    material: 'Soft Combed Cotton Yarn',
    variant: 'bags',
    slug: 'bags-totes',
  },
  {
    number: '02',
    name: 'Accessories',
    description: 'Little details, made with love.',
    story:
      'Compact pouches, floral bag charms, and thoughtful everyday accents designed to spark joy and make unforgettable handmade gifts.',
    craftMeta: '2–5 Craft Hours',
    material: 'Fine Mercerized Cotton',
    variant: 'accessories',
    slug: 'accessories',
  },
  {
    number: '03',
    name: 'Home Decor',
    description: 'Add warmth to your everyday spaces.',
    story:
      'Cozy coasters, textured cushion covers, and soft table accents crafted to bring artisanal warmth and organic calm into your home.',
    craftMeta: '4–8 Craft Hours',
    material: 'Natural Textured Cotton',
    variant: 'decor',
    slug: 'home-decor',
  },
]

function FeaturedCollections() {
  const [categoryImages, setCategoryImages] = useState({})
  const [categoryCounts, setCategoryCounts] = useState({})

  useEffect(() => {
    let active = true

    getActiveProducts()
      .then((products) => {
        if (!active || !Array.isArray(products)) return

        const imgs = {}
        const counts = {}

        products.forEach((product) => {
          const cat = product.category
          if (!cat) return
          counts[cat] = (counts[cat] || 0) + 1
          if (!imgs[cat]) {
            const firstImg =
              product.image_urls?.[0] || product.image_url || ''
            if (firstImg) imgs[cat] = firstImg
          }
        })

        setCategoryImages(imgs)
        setCategoryCounts(counts)
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [])

  return (
    <section
      id="shop"
      className="relative overflow-hidden bg-ivory px-4 py-20 sm:px-6 md:py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <Reveal className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-terracotta">
              <Sparkles size={12} />
              Made for Everyday Living
            </p>
            <h2 className="mt-4 font-heading text-4xl font-normal leading-[1.08] text-espresso sm:text-5xl md:text-6xl">
              Explore Our <span className="italic text-terracotta">Collections</span>
            </h2>
          </div>

          <div className="max-w-sm">
            <p className="text-sm leading-7 text-taupe">
              Hover on desktop or tap any card on mobile to flip and peek
              inside the craft story behind each collection.
            </p>
          </div>
        </Reveal>

        {/* 3D Flip Collection Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((item, index) => {
            const liveImage = categoryImages[item.slug]
            const count = categoryCounts[item.slug]

            return (
              <Reveal
                key={item.slug}
                variant="up"
                delay={index * 120}
                className="group"
              >
                <FlipCard
                  aspectClass="aspect-[4/5]"
                  front={
                    <div className="relative h-full w-full overflow-hidden rounded-sm bg-oat">
                      {liveImage ? (
                        <img
                          src={liveImage}
                          alt={item.name}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <EditorialArtwork
                          variant={item.variant}
                          label={item.name}
                          sublabel={item.craftMeta}
                          number={item.number}
                        />
                      )}

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/15 to-transparent" />

                      <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-ivory/92 px-3.5 py-1.5 backdrop-blur-sm">
                        <span className="font-heading text-sm italic text-espresso">
                          {item.number}
                        </span>
                        {count > 0 && (
                          <span className="border-l border-linen pl-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-taupe">
                            {count} {count === 1 ? 'Piece' : 'Pieces'}
                          </span>
                        )}
                      </div>

                      <div className="absolute bottom-5 left-5 right-16 text-ivory">
                        <h3 className="font-heading text-3xl leading-none sm:text-[34px]">
                          {item.name}
                        </h3>
                        <p className="mt-2 text-xs text-ivory/80">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  }
                  back={
                    <div className="flex h-full w-full flex-col justify-between rounded-sm bg-espresso p-7 text-ivory sm:p-8">
                      <div>
                        <span className="font-heading text-4xl italic text-brass">
                          {item.number}
                        </span>
                        <h3 className="mt-4 font-heading text-3xl leading-tight">
                          {item.name}
                        </h3>
                        <div className="my-5 h-px w-12 bg-terracotta" />
                        <p className="text-sm leading-7 text-ivory/78">
                          {item.story}
                        </p>
                      </div>

                      <div className="space-y-5">
                        <div className="space-y-2.5 border-t border-ivory/15 pt-4 text-xs text-ivory/75">
                          <p className="flex items-center gap-2.5">
                            <Clock size={14} className="text-brass" />
                            <span>{item.craftMeta} per piece</span>
                          </p>
                          <p className="flex items-center gap-2.5">
                            <Layers size={14} className="text-brass" />
                            <span>{item.material}</span>
                          </p>
                        </div>

                        <Link
                          to={`/shop/${item.slug}`}
                          data-action="shop"
                          className="btn-luxury flex w-full items-center justify-center gap-2.5 rounded-full bg-terracotta px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-brass hover:text-espresso"
                        >
                          Shop {item.name}
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  }
                />

                <Link
                  to={`/shop/${item.slug}`}
                  className="mt-4 flex items-center justify-between border-b border-linen pb-3 text-espresso transition hover:border-terracotta hover:text-terracotta"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                    View {item.name}
                  </span>
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FeaturedCollections
