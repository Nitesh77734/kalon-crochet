import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag, Sparkles } from 'lucide-react'
import { useCart } from '../../context/useCart'
import { useWishlist } from '../../context/useWishlist'
import { heartPopVariants } from '../../lib/motion'
import { EditorialArtwork } from '../common/Motion'

function ProductCard({ product }) {
  const { addToCart, showToast } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()
  const saved = isWishlisted(product.id)

  const images =
    Array.isArray(product.image_urls) && product.image_urls.length > 0
      ? product.image_urls.filter(Boolean)
      : product.image_url
        ? [product.image_url]
        : product.image
          ? [product.image]
          : []

  const primaryImage = images[0] || ''
  const secondaryImage = images[1] || ''

  const price = Number(product.price || 0)
  const originalPrice = Number(
    product.original_price ?? product.originalPrice ?? 0
  )
  const stock =
    product.stock === undefined || product.stock === null
      ? null
      : Math.max(0, Number(product.stock))
  const isOutOfStock = stock !== null && stock <= 0

  const discount =
    originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0

  const colors = Array.isArray(product.colors) ? product.colors : []

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (isOutOfStock) return
    addToCart(product, 1)
  }

  const handleToggleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const added = toggleWishlist(product)
    showToast(added ? 'Saved to wishlist' : 'Removed from wishlist', {
      subtext: product.name,
      variant: 'success',
    })
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-linen/75 bg-ivory transition-all duration-500 hover:border-brass/80 hover:shadow-[0_20px_42px_-24px_rgba(31,26,23,0.32)]">
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-oat">
        <Link
          to={`/product/${product.id}`}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          {primaryImage ? (
            <>
              <img
                src={primaryImage}
                alt={product.name || 'Handmade crochet product'}
                loading="lazy"
                decoding="async"
                className={`h-full w-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  secondaryImage
                    ? 'group-hover:scale-105 group-hover:opacity-0'
                    : 'group-hover:scale-107'
                } ${isOutOfStock ? 'grayscale-[30%] opacity-80' : ''}`}
              />
              {secondaryImage && (
                <img
                  src={secondaryImage}
                  alt={`${product.name} alternate view`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:opacity-100"
                />
              )}
            </>
          ) : (
            <EditorialArtwork
              variant={
                product.category === 'accessories'
                  ? 'accessories'
                  : product.category === 'home-decor'
                    ? 'decor'
                    : 'bags'
              }
              label="Handmade"
              sublabel="Kalon Crochet"
            />
          )}
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute left-2 top-2 flex flex-col gap-1.5 sm:left-3 sm:top-3">
          {discount > 0 && !isOutOfStock && (
            <span className="inline-flex w-fit items-center rounded-full bg-terracotta px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-ivory shadow-sm sm:px-2.5 sm:py-1 sm:text-[10px]">
              -{discount}%
            </span>
          )}
          {product.is_new && !isOutOfStock && (
            <span className="inline-flex w-fit items-center gap-1 rounded-full bg-sage px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-ivory shadow-sm sm:px-2.5 sm:py-1 sm:text-[10px]">
              <Sparkles size={9} />
              New
            </span>
          )}
        </div>

        {/* Out of stock overlay */}
        {isOutOfStock && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-espresso/30 backdrop-blur-[1px]">
            <span className="rounded-full bg-ivory/95 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-espresso sm:text-[10px]">
              Sold Out
            </span>
          </div>
        )}

        {/* Wishlist Heart Toggle */}
        <motion.button
          type="button"
          variants={heartPopVariants}
          initial="rest"
          animate={saved ? 'pop' : 'rest'}
          whileTap={{ scale: 0.88 }}
          onClick={handleToggleWishlist}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className={`absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-card)]/92 shadow-sm backdrop-blur-sm transition sm:right-2.5 sm:top-2.5 sm:h-9 sm:w-9 ${
            saved
              ? 'text-[var(--brand-rose)]'
              : 'text-[var(--text-muted)] hover:text-[var(--brand-rose)]'
          }`}
        >
          <Heart
            size={15}
            className={saved ? 'fill-[var(--brand-rose)] text-[var(--brand-rose)]' : ''}
          />
        </motion.button>
      </div>

      {/* Product Info — tuned tightly for 2-col mobile */}
      <div className="flex flex-1 flex-col p-2.5 sm:p-4">
        <div className="flex-1">
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="line-clamp-2 min-h-[2.45rem] font-heading text-[16px] font-medium leading-tight text-espresso transition-colors group-hover:text-terracotta sm:min-h-[2.75rem] sm:text-[20px]">
              {product.name}
            </h3>
          </Link>

          {/* Price Row */}
          <div className="mt-1.5 flex flex-wrap items-baseline gap-1.5 sm:mt-2 sm:gap-2">
            <span className="text-[13px] font-bold tracking-tight text-espresso sm:text-[15px]">
              ₹{price.toLocaleString('en-IN')}
            </span>
            {originalPrice > price && (
              <span className="text-[11px] text-taupe/75 line-through sm:text-xs">
                ₹{originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {/* Subtle Color Count Hint */}
          {colors.length > 0 && (
            <p className="mt-1 truncate text-[10px] text-taupe sm:text-[11px]">
              {colors.length} {colors.length === 1 ? 'colour' : 'colours'}
            </p>
          )}
        </div>

        {/* Crisp, Thumb-Friendly Add to Bag Button */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className={`btn-luxury mt-3 flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-full px-2.5 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] sm:mt-4 sm:min-h-[42px] sm:gap-2 sm:px-4 sm:text-[11px] sm:tracking-[0.14em] ${
            isOutOfStock
              ? 'cursor-not-allowed border border-linen bg-oat text-taupe/60'
              : 'bg-espresso text-ivory hover:bg-terracotta'
          }`}
        >
          <ShoppingBag size={13} className="shrink-0 sm:h-[14px] sm:w-[14px]" />
          <span className="truncate">
            {isOutOfStock ? 'Out of Stock' : 'Add to Bag'}
          </span>
        </button>
      </div>
    </article>
  )
}

export default ProductCard
