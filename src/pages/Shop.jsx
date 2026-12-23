import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Search, SlidersHorizontal, Sparkles, X } from 'lucide-react'
import ProductCard from '../components/ui/ProductCard'
import { Reveal } from '../components/common/Motion'
import {
  getActiveProducts,
  getProductsByCategory,
} from '../services/productService'

const categories = [
  {
    slug: 'all',
    title: 'All Pieces',
    eyebrow: 'The Complete Edit',
    description:
      'Every thoughtfully crocheted bag, accessory, and home accent — crafted slowly in small batches.',
  },
  {
    slug: 'bags-totes',
    title: 'Bags & Totes',
    eyebrow: 'Carry Handmade',
    description:
      'Everyday totes and effortless slings woven stitch by stitch to carry your world in warmth.',
  },
  {
    slug: 'accessories',
    title: 'Accessories',
    eyebrow: 'Little Treasures',
    description:
      'Charming pouches, floral accents, and everyday details made to delight and gift.',
  },
  {
    slug: 'home-decor',
    title: 'Home Decor',
    eyebrow: 'Tactile Living',
    description:
      'Coasters, cushion covers, and soft home accents that turn quiet corners into sanctuaries.',
  },
]

function Shop() {
  const { category } = useParams()

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [sortBy, setSortBy] = useState('featured')
  const [searchQuery, setSearchQuery] = useState('')
  const [reloadTick, setReloadTick] = useState(0)

  const currentCategory =
    categories.find((item) => item.slug === category) || categories[0]

  useEffect(() => {
    let active = true

    const fetchProducts = async () => {
      try {
        const data = category
          ? await getProductsByCategory(category)
          : await getActiveProducts()

        if (!active) return
        setProducts(data || [])
        setError('')
      } catch (err) {
        if (!active) return
        console.error('Product loading error:', err)
        setError('Unable to load products right now. Please try again.')
      } finally {
        if (active) setLoading(false)
      }
    }

    fetchProducts()

    return () => {
      active = false
    }
  }, [category, reloadTick])

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const base = q
      ? products.filter((p) =>
          `${p.name || ''} ${p.description || ''} ${p.category || ''}`
            .toLowerCase()
            .includes(q)
        )
      : products

    const result = [...base]

    if (sortBy === 'low-high') {
      result.sort((a, b) => Number(a.price) - Number(b.price))
    } else if (sortBy === 'high-low') {
      result.sort((a, b) => Number(b.price) - Number(a.price))
    } else if (sortBy === 'name') {
      result.sort((a, b) => (a.name || '').localeCompare(b.name || ''))
    } else if (sortBy === 'newest') {
      result.sort(
        (a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)
      )
    }

    return result
  }, [products, sortBy, searchQuery])

  const handleRetry = () => {
    setLoading(true)
    setError('')
    setReloadTick((t) => t + 1)
  }

  return (
    <main className="page-enter min-h-screen bg-alabaster">
      {/* Refined Editorial Shop Header */}
      <section className="linen-texture relative overflow-hidden border-b border-linen/80 bg-oat/70">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-terracotta/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-10">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-terracotta">
                <Sparkles size={12} />
                {currentCategory.eyebrow}
              </p>

              <h1 className="mt-3 font-heading text-4xl font-normal leading-[1.06] text-espresso sm:text-5xl md:text-6xl">
                {currentCategory.title === 'All Pieces' ? (
                  <>
                    Handmade <span className="italic text-terracotta">Collection</span>
                  </>
                ) : (
                  <span className="italic">{currentCategory.title}</span>
                )}
              </h1>

              <p className="mt-3 max-w-lg text-sm leading-7 text-taupe sm:text-[15px]">
                {currentCategory.description}
              </p>
            </div>

            {!loading && !error && (
              <div className="flex w-fit items-center gap-3 rounded-full border border-linen bg-ivory/90 px-4 py-2 text-xs text-cocoa backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-sage" />
                <span>
                  <strong className="font-semibold text-espresso">
                    {filteredProducts.length}
                  </strong>{' '}
                  {filteredProducts.length === 1 ? 'creation' : 'creations'}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Filters, Search & Product Grid */}
      <section
        id="collection"
        className="mx-auto max-w-7xl px-3.5 py-8 sm:px-6 sm:py-12 lg:px-10"
      >
        {/* Category Pills + Search/Sort Toolbar */}
        <div className="mb-8 space-y-4">
          {/* Scrollable Category Strip on Mobile */}
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map((item) => {
              const isActive = (category || 'all') === item.slug

              return (
                <Link
                  key={item.slug}
                  to={item.slug === 'all' ? '/shop' : `/shop/${item.slug}`}
                  onClick={() => {
                    if (item.slug !== (category || 'all')) setLoading(true)
                  }}
                  className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-semibold tracking-wide transition-all duration-300 sm:px-5 ${
                    isActive
                      ? 'border-espresso bg-espresso text-ivory shadow-sm'
                      : 'border-linen bg-ivory text-cocoa hover:border-terracotta hover:text-terracotta'
                  }`}
                >
                  {item.title}
                </Link>
              )
            })}
          </div>

          {/* Search & Sort Row */}
          <div className="flex flex-col gap-3 border-y border-linen/80 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search
                size={15}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-taupe"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search crochet pieces..."
                className="w-full rounded-full border border-linen bg-ivory py-2.5 pl-10 pr-9 text-xs text-espresso outline-none transition placeholder:text-taupe/70 focus:border-espresso"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-taupe hover:text-espresso"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-taupe">
                <SlidersHorizontal size={13} />
                Sort
              </span>

              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="rounded-full border border-linen bg-ivory px-4 py-2.5 text-xs font-medium text-espresso outline-none transition focus:border-espresso"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest First</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <div key={item} className="overflow-hidden rounded-sm border border-linen/60 bg-ivory">
                <div className="skeleton-shimmer aspect-[4/5]" />
                <div className="space-y-2.5 p-3 sm:p-4">
                  <div className="skeleton-shimmer h-4 w-4/5 rounded" />
                  <div className="skeleton-shimmer h-3 w-1/3 rounded" />
                  <div className="skeleton-shimmer mt-2 h-9 w-full rounded-full" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-xl border border-linen bg-ivory px-6 py-20 text-center">
            <p className="text-sm text-terracotta">{error}</p>
            <button
              type="button"
              onClick={handleRetry}
              className="btn-luxury mt-6 rounded-full bg-espresso px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Product Grid — Polished 2-Column Mobile */}
        {!loading && !error && filteredProducts.length > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {filteredProducts.map((product, index) => (
              <Reveal
                key={product.id}
                variant="up"
                delay={Math.min(index, 7) * 60}
              >
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredProducts.length === 0 && (
          <div className="rounded-xl border border-linen bg-ivory px-6 py-24 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-terracotta">
              {searchQuery ? 'No Matches Found' : 'Coming Soon'}
            </p>
            <h2 className="mt-3 font-heading text-3xl text-espresso sm:text-4xl">
              {searchQuery ? 'Try another search' : 'Fresh stitches arriving soon'}
            </h2>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-taupe">
              {searchQuery
                ? 'We could not find a piece matching your search term.'
                : 'Our artisans are crafting new pieces for this collection.'}
            </p>
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="btn-luxury mt-7 rounded-full bg-espresso px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta"
              >
                Clear Search
              </button>
            ) : (
              <Link
                to="/shop"
                className="btn-luxury mt-7 inline-block rounded-full bg-espresso px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta"
              >
                View All Pieces
              </Link>
            )}
          </div>
        )}
      </section>

      {/* Bottom Craft Promise */}
      <Reveal className="border-t border-linen bg-ivory px-5 py-16 text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-terracotta">
          Made Slowly · Loved Forever
        </p>
        <h2 className="mt-4 font-heading text-3xl italic text-espresso sm:text-4xl">
          Handmade Just for You.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-taupe">
          Every order is carefully inspected, wrapped in warm minimal
          packaging, and shipped straight from our hands to yours.
        </p>
      </Reveal>
    </main>
  )
}

export default Shop
