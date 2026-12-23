
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/ui/ProductCard'
import {
  getAllProducts,
  getProductsByCategory,
} from '../services/productService'

function Shop() {
  const { category } = useParams()

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [sortBy, setSortBy] = useState('featured')

  const categories = [
    {
      slug: 'all',
      title: 'All Products',
      description: 'Explore our complete handmade collection.',
    },
    {
      slug: 'bags-totes',
      title: 'Bags & Totes',
      description: 'Carry something beautifully handmade.',
    },
    {
      slug: 'accessories',
      title: 'Accessories',
      description: 'Little details, made with love.',
    },
    {
      slug: 'home-decor',
      title: 'Home Decor',
      description: 'Add warmth to your everyday spaces.',
    },
  ]

  const currentCategory =
    categories.find((item) => item.slug === category) ||
    categories[0]

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true)
        setError('')

        const data = category
          ? await getProductsByCategory(category)
          : await getAllProducts()

        setProducts(data || [])
      } catch (err) {
        console.error('Product loading error:', err)
        setError('Unable to load products. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [category])

  const sortedProducts = useMemo(() => {
    const result = [...products]

    if (sortBy === 'low-high') {
      result.sort((a, b) => Number(a.price) - Number(b.price))
    }

    if (sortBy === 'high-low') {
      result.sort((a, b) => Number(b.price) - Number(a.price))
    }

    if (sortBy === 'name') {
      result.sort((a, b) =>
        (a.name || '').localeCompare(b.name || '')
      )
    }

    return result
  }, [products, sortBy])

  return (
    <main className="min-h-screen bg-alabaster">

     
{/* Premium Shop Hero */}
<section className="relative overflow-hidden bg-oat">
  <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-10 md:py-28">

    {/* Left Content */}
    <div className="animate-slide-left relative z-10">
      <div className="mb-7 flex items-center gap-3">
        <span className="h-px w-10 bg-terracotta" />
        <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-terracotta">
          THE ART OF HANDMADE
        </p>
      </div>

      <h1 className="max-w-xl font-heading text-5xl leading-[1.15] text-espresso md:text-6xl lg:text-7xl">
        A Little
        <span className="block italic text-terracotta">
          Handmade
        </span>
        Happiness.
      </h1>

      <p className="mt-7 max-w-md text-sm leading-8 text-taupe md:text-base">
        {currentCategory.description}
        {' '}Discover thoughtful creations, made stitch by stitch
        with patience, warmth and love.
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-6">
        <a
          href="#collection"
          className="premium-button inline-flex items-center gap-4 bg-espresso px-7 py-4 text-xs uppercase tracking-[0.18em] text-alabaster transition hover:bg-terracotta"
        >
          Explore Collection
          <span className="text-lg">↗</span>
        </a>

        <Link
          to="/about"
          className="border-b border-espresso pb-2 text-xs uppercase tracking-widest text-espresso transition hover:border-terracotta hover:text-terracotta"
        >
          Our Story
        </Link>
      </div>

      <div className="mt-12 flex items-center gap-4 border-t border-linen pt-6">
        <span className="font-heading text-2xl italic text-espresso">
          Made with care.
        </span>
        <span className="text-xs text-taupe">
          Every stitch matters.
        </span>
      </div>
    </div>

    {/* Right Visual */}
    <div className="animate-slide-right relative mx-auto w-full max-w-md">
      <div className="relative aspect-4/5 overflow-hidden bg-ivory">

        <div className="absolute inset-5 border border-linen" />

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-linen md:h-72 md:w-72">

            <div className="absolute inset-5 rounded-full border border-dashed border-terracotta/40" />

            <div className="absolute inset-12 rounded-full border border-linen" />

            <span className="font-heading text-8xl italic text-espresso md:text-9xl">
              K
            </span>

            <span className="absolute -right-2 top-12 rounded-full bg-terracotta px-4 py-2 text-[9px] uppercase tracking-widest text-white">
              Handmade
            </span>

            <span className="absolute -bottom-3 left-4 rounded-full bg-oat px-4 py-2 text-[9px] uppercase tracking-widest text-espresso">
              With love
            </span>
          </div>

          <p className="mt-12 font-heading text-2xl italic text-espresso">
            The Kalon Collection
          </p>

          <p className="mt-2 text-[9px] uppercase tracking-[0.3em] text-taupe">
            Thoughtfully made, beautifully yours
          </p>
        </div>

        <span className="absolute left-8 top-8 font-heading text-3xl italic text-terracotta">
          01
        </span>

        <span className="absolute bottom-8 right-8 text-xs tracking-widest text-taupe">
          EST. KALON
        </span>
      </div>

      <div className="absolute -bottom-5 -left-5 hidden bg-espresso px-6 py-5 shadow-lg sm:block">
        <p className="font-heading text-xl italic text-alabaster">
          Slow made.
        </p>
        <p className="mt-1 text-[9px] uppercase tracking-widest text-linen">
          Forever loved.
        </p>
      </div>
    </div>

  </div>
</section>

      {/* Collection */}
      <section id='collection' className="px-5 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-7xl">

          {/* Heading */}
          <div className="reveal mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-terracotta">
                THE KALON EDIT
              </p>

              <h2 className="mt-3 font-heading text-3xl text-espresso md:text-4xl">
                Find Your Favourite
              </h2>

              <p className="mt-3 text-sm text-taupe">
                Little pieces of handmade happiness.
              </p>
            </div>

            {!loading && !error && (
              <p className="text-sm text-taupe">
                {sortedProducts.length} Products
              </p>
            )}
          </div>

          {/* Categories */}
          <div className="reveal mb-8 flex flex-wrap gap-3 border-b border-linen pb-7">
            {categories.map((item) => {
              const isActive = (category || 'all') === item.slug

              return (
                <Link
                  key={item.slug}
                  to={
                    item.slug === 'all'
                      ? '/shop'
                      : `/shop/${item.slug}`
                  }
                  className={`rounded-full border px-5 py-3 text-xs transition duration-300 ${
                    isActive
                      ? 'border-espresso bg-espresso text-alabaster'
                      : 'border-linen bg-ivory text-taupe hover:border-terracotta hover:text-terracotta'
                  }`}
                >
                  {item.title}
                </Link>
              )
            })}
          </div>

          {/* Sorting */}
          <div className="reveal mb-10 flex items-center justify-between gap-4">
            <p className="text-xs uppercase tracking-widest text-taupe">
              Our Collection
            </p>

            <div className="flex items-center gap-3">
              <label
                htmlFor="shop-sort"
                className="whitespace-nowrap text-xs text-taupe"
              >
                Sort by:
              </label>

              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="min-w-36 border border-linen bg-ivory px-3 py-3 text-xs text-espresso outline-none focus:border-terracotta"
              >
                <option value="featured">Featured</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                <div key={item} className="animate-pulse">
                  <div className="aspect-4/5 bg-oat" />
                  <div className="mt-4 h-3 w-3/4 bg-linen" />
                  <div className="mt-3 h-3 w-1/3 bg-linen" />
                </div>
              ))}
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="py-24 text-center">
              <p className="mb-6 text-sm text-terracotta">
                {error}
              </p>

              <button
                onClick={() => window.location.reload()}
                className="bg-espresso px-7 py-3 text-xs uppercase tracking-widest text-alabaster transition hover:bg-terracotta"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Database Products */}
          {!loading && !error && sortedProducts.length > 0 && (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
              {sortedProducts.map((product) => (
                <div
                  key={product.id}
                  className="animate-fade-up"
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && sortedProducts.length === 0 && (
            <div className="py-24 text-center">
              <p className="mb-4 text-xs uppercase tracking-[0.25em] text-terracotta">
                NOTHING HERE YET
              </p>

              <h2 className="font-heading text-3xl text-espresso">
                Coming Soon
              </h2>

              <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-taupe">
                Our handcrafted collection will be available soon.
              </p>

              <Link
                to="/shop"
                className="mt-7 inline-block border-b border-espresso pb-2 text-xs uppercase tracking-widest text-espresso hover:text-terracotta"
              >
                Explore All Products
              </Link>
            </div>
          )}

        </div>
      </section>

      {/* Bottom Message */}
      <section className="reveal border-t border-linen bg-ivory px-5 py-16 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-terracotta">
          MADE SLOWLY, LOVED FOREVER
        </p>

        <h2 className="mt-5 font-heading text-3xl text-espresso md:text-4xl">
          Handmade Just for You.
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-taupe">
          Every creation carries a little warmth, a little patience
          and a whole lot of love.
        </p>
      </section>

    </main>
  )
}

export default Shop
