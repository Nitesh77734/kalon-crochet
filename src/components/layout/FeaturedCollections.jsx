
import { Link } from 'react-router-dom'

const collections = [
  {
    number: '01',
    name: 'Bags & Totes',
    description: 'Carry something beautifully handmade.',
    imageName: 'bags',
    slug: 'bags-totes',
  },
  {
    number: '02',
    name: 'Accessories',
    description: 'Little details, made with love.',
    imageName: 'accessories',
    slug: 'accessories',
  },
  {
    number: '03',
    name: 'Home Decor',
    description: 'Add warmth to your everyday spaces.',
    imageName: 'decor',
    slug: 'home-decor',
  },
]

function FeaturedCollections() {
  return (
    <section
      id="shop"
      className="bg-ivory px-5 py-20 md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="reveal mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-terracotta">
              Made for Everyday Living
            </p>

            <h2 className="font-heading text-4xl text-espresso md:text-5xl">
              Explore Our Collections
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-taupe">
            Thoughtful handmade creations for your style,
            your home and your everyday moments.
          </p>
        </div>

        {/* Collection Cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {collections.map((item, index) => (
            <Link
              to={`/shop/${item.slug}`}
              key={item.number}
              style={{ transitionDelay: `${index * 150}ms` }}
              className="group reveal hover-lift block"
            >

              {/* Image Area */}
              <div className="relative aspect-4/5 overflow-hidden bg-oat">

                <div className="flex h-full flex-col items-center justify-center gap-3 text-taupe transition duration-700 group-hover:scale-110">
                  <span className="text-4xl">🧶</span>

                  <span className="text-xs uppercase tracking-[0.2em]">
                    {item.imageName} image
                  </span>
                </div>

                <span className="absolute left-5 top-5 text-xs tracking-widest text-espresso">
                  {item.number}
                </span>

              </div>

              {/* Card Details */}
              <div className="flex items-start justify-between py-5">
                <div>
                  <h3 className="font-heading text-2xl text-espresso transition-colors duration-300 group-hover:text-terracotta">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-xs text-taupe">
                    {item.description}
                  </p>
                </div>

                <span className="text-xl text-espresso transition-transform duration-300 group-hover:translate-x-2 group-hover:text-terracotta">
                  →
                </span>
              </div>

            </Link>
          ))}

        </div>
      </div>
    </section>
  )
}

export default FeaturedCollections
