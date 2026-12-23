
import { Link } from 'react-router-dom'
import { ShoppingBag, ArrowUpRight } from 'lucide-react'
import { useCart } from '../../context/CartContext'

function ProductCard({ product }) {
  const { addToCart } = useCart()

  const image =
    product.image_urls?.[0] ||
    product.image_url ||
    product.image ||
    null

  const price = Number(product.price || 0)

  const originalPrice = Number(
    product.original_price ??
    product.originalPrice ??
    0
  )

  const discount =
    originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0

  const handleAddToCart = () => {
    addToCart(product)
  }

  return (
    <article className="group">

      {/* Product Image */}
      <div className="relative aspect-4/5 overflow-hidden bg-oat">

        <Link
          to={`/product/${product.id}`}
          className="block h-full w-full"
        >
          {image ? (
            <img
              src={image}
              alt={product.name || 'Handmade crochet product'}
              loading="lazy"
              className="image-zoom h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-taupe/50">
              <ShoppingBag size={42} strokeWidth={1} />
              <span className="text-[10px] uppercase tracking-widest">
                Product Image
              </span>
            </div>
          )}
        </Link>

        {/* Discount Badge */}
        {discount > 0 && (
          <span className="absolute left-3 top-3 bg-terracotta px-3 py-2 text-[9px] font-semibold uppercase tracking-wider text-white">
            {discount}% OFF
          </span>
        )}

        {/* Handmade Label */}
        <span className="absolute right-3 top-3 bg-ivory/95 px-3 py-2 text-[9px] uppercase tracking-widest text-espresso">
          Handmade
        </span>

        {/* Add To Cart */}
        <div className="absolute bottom-3 left-3 right-3 translate-y-0 md:translate-y-3 md:opacity-0 md:transition-all md:duration-300 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <button
            type="button"
            onClick={handleAddToCart}
            className="flex w-full items-center justify-center gap-3 bg-espresso px-4 py-3.5 text-xs uppercase tracking-[0.15em] text-alabaster transition hover:bg-terracotta"
          >
            <ShoppingBag size={15} />
            Add to Bag
          </button>
        </div>

      </div>

      {/* Product Information */}
      <div className="pt-4">

        <div className="flex items-start justify-between gap-3">
          <Link
            to={`/product/${product.id}`}
            className="min-w-0 flex-1"
          >
            <h3 className="font-heading text-lg leading-snug text-espresso transition-colors duration-300 group-hover:text-terracotta md:text-xl">
              {product.name}
            </h3>
          </Link>

          <Link
            to={`/product/${product.id}`}
            aria-label={`View ${product.name}`}
            className="mt-1 shrink-0 text-taupe transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-terracotta"
          >
            <ArrowUpRight size={18} strokeWidth={1.5} />
          </Link>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-3">
          <span className="text-sm font-semibold text-espresso">
            ₹{price.toLocaleString('en-IN')}
          </span>

          {originalPrice > price && (
            <span className="text-xs text-taupe line-through">
              ₹{originalPrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>

        <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-taupe">
          Thoughtfully handmade
        </p>

      </div>

    </article>
  )
}

export default ProductCard
