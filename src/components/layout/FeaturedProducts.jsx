import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { getActiveProducts } from '../../services/productService'
import ProductCard from '../ui/ProductCard'
import { Reveal } from '../common/Motion'

function FeaturedProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    getActiveProducts()
      .then((data) => {
        if (!active) return
        const list = Array.isArray(data) ? data : []
        const curated = list.filter((p) => p.is_best_seller || p.is_new)
        setProducts((curated.length >= 4 ? curated : list).slice(0, 4))
      })
      .catch((err) => {
        console.error('Featured products error:', err)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  if (!loading && products.length === 0) return null

  return (
    <section className="linen-texture bg-alabaster px-4 py-20 sm:px-6 md:py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end md:mb-14">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-terracotta">
              The Kalon Edit
            </p>
            <h2 className="mt-3 font-heading text-4xl font-normal text-espresso sm:text-5xl">
              Signature <span className="italic text-terracotta">Pieces</span>
            </h2>
          </div>

          <Link
            to="/shop"
            className="inline-flex w-fit items-center gap-2 border-b border-espresso pb-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-espresso transition hover:border-terracotta hover:text-terracotta"
          >
            Shop All
            <ArrowRight size={14} />
          </Link>
        </Reveal>

        {loading ? (
          <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="space-y-3">
                <div className="skeleton-shimmer aspect-[4/5] rounded-sm" />
                <div className="skeleton-shimmer h-4 w-3/4 rounded" />
                <div className="skeleton-shimmer h-3 w-1/3 rounded" />
                <div className="skeleton-shimmer h-10 w-full rounded-full" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
            {products.map((product, index) => (
              <Reveal key={product.id} variant="up" delay={index * 90}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default FeaturedProducts
