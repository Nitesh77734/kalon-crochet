import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  HandHeart,
  Heart,
  Image as ImageIcon,
  Minus,
  PackageCheck,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react'

import { getActiveProducts, getProductById } from '../../services/productService'
import { useCart } from '../../context/useCart'
import { useWishlist } from '../../context/useWishlist'
import ProductCard from '../../components/ui/ProductCard'
import { EditorialArtwork, Reveal } from '../../components/common/Motion'

const accordions = [
  {
    key: 'craft',
    title: 'Craftsmanship & Materials',
    body: 'Thoughtfully crocheted by hand in small batches using soft, durable cotton yarn. Minor variations in texture and tension are the natural signature of genuine handmade work.',
  },
  {
    key: 'care',
    title: 'Care Instructions',
    body: 'Spot clean gently or hand wash in cool water with mild detergent. Reshape carefully while damp and lay flat to dry away from direct harsh sunlight.',
  },
  {
    key: 'shipping',
    title: 'Shipping & Delivery',
    body: 'Orders are carefully packed in gift-ready packaging and dispatched within 2–4 business days. Free shipping unlocks automatically above the store threshold.',
  },
]

function ProductDetails() {
  const { id } = useParams()
  const { addToCart, showToast } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()

  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState('')
  const [selectedSize, setSelectedSize] = useState('')
  const [imageIndex, setImageIndex] = useState(0)
  const [openAccordion, setOpenAccordion] = useState('craft')

  useEffect(() => {
    let isMounted = true

    const fetchProduct = async () => {
      try {
        const data = await getProductById(id)
        if (!isMounted) return

        if (!data) {
          setProduct(null)
          setError('This product is currently unavailable.')
          return
        }

        setProduct(data)
        setSelectedColor(data.colors?.[0] || '')
        setSelectedSize(data.sizes?.[0] || '')
        setImageIndex(0)
        setQuantity(1)
        setError('')

        // Fetch related pieces softly in background
        getActiveProducts()
          .then((list) => {
            if (!isMounted || !Array.isArray(list)) return
            const filtered = list.filter((item) => item.id !== data.id)
            const sameCat = filtered.filter(
              (item) => item.category === data.category
            )
            const combined = sameCat.length >= 4 ? sameCat : filtered
            setRelated(combined.slice(0, 4))
          })
          .catch(() => {})
      } catch {
        if (isMounted) {
          setError('Product not found or could not be loaded.')
        }
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    fetchProduct()

    return () => {
      isMounted = false
    }
  }, [id])

  if (loading) {
    return (
      <main className="min-h-screen bg-alabaster px-4 py-10 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="skeleton-shimmer mb-8 h-4 w-32 rounded" />
          <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
            <div className="skeleton-shimmer aspect-[4/5] w-full rounded-sm" />
            <div className="space-y-5 py-2">
              <div className="skeleton-shimmer h-3 w-28 rounded" />
              <div className="skeleton-shimmer h-12 w-3/4 rounded" />
              <div className="skeleton-shimmer h-7 w-32 rounded" />
              <div className="skeleton-shimmer h-24 w-full rounded" />
              <div className="skeleton-shimmer h-12 w-full rounded-full" />
            </div>
          </div>
        </div>
      </main>
    )
  }

  if (error || !product) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-alabaster px-5 text-center">
        <ImageIcon size={44} className="mb-5 text-taupe/40" strokeWidth={1.2} />
        <h1 className="font-heading text-3xl text-espresso sm:text-4xl">
          Product Not Found
        </h1>
        <p className="mt-3 max-w-sm text-sm text-taupe">
          {error || 'This product is not available right now.'}
        </p>
        <Link
          to="/shop"
          className="btn-luxury mt-7 inline-flex items-center gap-2 rounded-full bg-espresso px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta"
        >
          <ArrowLeft size={15} />
          Back to Shop
        </Link>
      </main>
    )
  }

  const images =
    Array.isArray(product.image_urls) && product.image_urls.length > 0
      ? product.image_urls.filter(Boolean)
      : product.image_url
        ? [product.image_url]
        : []

  const activeImage = images[imageIndex] || images[0] || ''
  const price = Number(product.price || 0)
  const originalPrice = Number(
    product.original_price ?? product.originalPrice ?? 0
  )
  const colors = Array.isArray(product.colors) ? product.colors : []
  const sizes = Array.isArray(product.sizes) ? product.sizes : []
  const stock = Math.max(0, Number(product.stock || 0))
  const discount =
    originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0

  const goPrevImage = () => {
    setImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const goNextImage = () => {
    setImageIndex((prev) => (prev + 1) % images.length)
  }

  const handleAddToCart = () => {
    if (stock < 1 || quantity < 1) return

    const cartProduct = {
      ...product,
      image: images[0] || '',
      originalPrice,
      craftHours: product.craft_hours || 0,
      color: selectedColor,
      size: selectedSize,
      originalProductId: product.id,
      stock,
    }

    const added = addToCart(cartProduct, Math.min(quantity, stock))
    if (added) setQuantity(1)
  }

  return (
    <main className="page-enter min-h-screen bg-alabaster pb-24 md:pb-12">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 md:pt-8 lg:px-10">
        <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-taupe">
          <Link to="/" className="transition hover:text-espresso">
            Home
          </Link>
          <span>/</span>
          <Link to="/shop" className="transition hover:text-espresso">
            Shop
          </Link>
          {product.category && (
            <>
              <span>/</span>
              <Link
                to={`/shop/${product.category}`}
                className="transition hover:text-espresso"
              >
                {product.category.replaceAll('-', ' ')}
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Main Product Layout */}
      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 md:py-10 lg:px-10">
        <div className="grid gap-8 md:grid-cols-12 md:gap-10 lg:gap-16">
          {/* Gallery Column */}
          <div className="min-w-0 md:col-span-6 lg:col-span-7">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-oat shadow-[0_24px_50px_-30px_rgba(31,26,23,0.35)]">
              {activeImage ? (
                <img
                  key={activeImage}
                  src={activeImage}
                  alt={product.name}
                  className="animate-fade-in h-full w-full object-cover"
                />
              ) : (
                <EditorialArtwork
                  variant={
                    product.category === 'accessories'
                      ? 'accessories'
                      : product.category === 'home-decor'
                        ? 'decor'
                        : 'bags'
                  }
                  label={product.name}
                  sublabel="Handcrafted by Kalon"
                />
              )}

              {/* Badges */}
              <div className="absolute left-3 top-3 flex flex-col gap-1.5 sm:left-4 sm:top-4">
                {discount > 0 && (
                  <span className="w-fit rounded-full bg-terracotta px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-ivory">
                    Save {discount}%
                  </span>
                )}
                {product.is_new && (
                  <span className="inline-flex w-fit items-center gap-1 rounded-full bg-sage px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-ivory">
                    <Sparkles size={10} />
                    New
                  </span>
                )}
              </div>

              <span className="absolute right-3 top-3 rounded-full bg-ivory/92 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-espresso backdrop-blur-sm sm:right-4 sm:top-4">
                Handmade
              </span>

              {/* Prev / Next Controls on Multi-Image Gallery */}
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrevImage}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-espresso shadow-md backdrop-blur-sm transition hover:bg-espresso hover:text-ivory"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={goNextImage}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-espresso shadow-md backdrop-blur-sm transition hover:bg-espresso hover:text-ivory"
                  >
                    <ChevronRight size={18} />
                  </button>

                  <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-espresso/75 px-3 py-1 text-[10px] font-medium tracking-[0.18em] text-ivory backdrop-blur-sm">
                    {imageIndex + 1} / {images.length}
                  </span>
                </>
              )}
            </div>

            {/* Thumbnails — Swipeable Row on Mobile, Grid on Desktop */}
            {images.length > 1 && (
              <div className="no-scrollbar mt-3 flex gap-2.5 overflow-x-auto pb-1 sm:mt-4 sm:grid sm:grid-cols-5 sm:gap-3 sm:overflow-visible">
                {images.map((image, idx) => (
                  <button
                    key={`${image}-${idx}`}
                    type="button"
                    onClick={() => setImageIndex(idx)}
                    aria-label={`View image ${idx + 1}`}
                    aria-pressed={idx === imageIndex}
                    className={`aspect-square w-[72px] shrink-0 overflow-hidden rounded-sm border-2 transition sm:w-auto ${
                      idx === imageIndex
                        ? 'border-espresso shadow-sm'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} preview ${idx + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Buy Panel Column (Sticky on Desktop) */}
          <div className="min-w-0 md:col-span-6 lg:col-span-5">
            <div className="md:sticky md:top-28">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-terracotta">
                {product.category
                  ? product.category.replaceAll('-', ' ')
                  : 'The Kalon Collection'}
              </p>

              <h1 className="mt-3 font-heading text-3xl font-normal leading-[1.08] text-espresso sm:text-4xl lg:text-5xl">
                {product.name}
              </h1>

              {/* Price & Stock Pill */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-linen pb-5">
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl font-bold text-espresso sm:text-[26px]">
                    ₹{price.toLocaleString('en-IN')}
                  </span>
                  {originalPrice > price && (
                    <span className="text-base text-taupe line-through">
                      ₹{originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                    stock === 0
                      ? 'bg-red-50 text-red-700'
                      : stock <= 5
                        ? 'bg-terracotta/12 text-terracotta'
                        : 'bg-sage/12 text-sage'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      stock === 0
                        ? 'bg-red-600'
                        : stock <= 5
                          ? 'bg-terracotta'
                          : 'bg-sage'
                    }`}
                  />
                  {stock === 0
                    ? 'Out of Stock'
                    : stock <= 5
                      ? `Only ${stock} left`
                      : 'In Stock'}
                </span>
              </div>

              {/* Description */}
              <p className="mt-5 text-sm leading-7 text-taupe sm:text-[15px]">
                {product.description ||
                  'A thoughtfully handcrafted crochet creation designed to bring quiet warmth and joy to your everyday moments.'}
              </p>

              {/* Color Selector */}
              {colors.length > 0 && (
                <div className="mt-6">
                  <div className="mb-2.5 flex items-center justify-between text-xs">
                    <span className="font-semibold uppercase tracking-[0.16em] text-espresso">
                      Colour
                    </span>
                    <span className="text-taupe">{selectedColor}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {colors.map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        aria-pressed={selectedColor === color}
                        className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                          selectedColor === color
                            ? 'border-espresso bg-espresso text-ivory'
                            : 'border-linen bg-ivory text-cocoa hover:border-espresso'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selector */}
              {sizes.length > 0 && (
                <div className="mt-5">
                  <div className="mb-2.5 flex items-center justify-between text-xs">
                    <span className="font-semibold uppercase tracking-[0.16em] text-espresso">
                      Size
                    </span>
                    <span className="text-taupe">{selectedSize}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        aria-pressed={selectedSize === size}
                        className={`min-w-[52px] rounded-full border px-4 py-2 text-xs font-medium transition ${
                          selectedSize === size
                            ? 'border-espresso bg-espresso text-ivory'
                            : 'border-linen bg-ivory text-cocoa hover:border-espresso'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & Desktop CTA */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-stretch">
                <div className="flex h-12 w-36 shrink-0 items-center justify-between rounded-full border border-linen bg-ivory px-1.5">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1 || stock === 0}
                    aria-label="Decrease quantity"
                    className="flex h-9 w-9 items-center justify-center rounded-full text-espresso transition hover:bg-oat disabled:opacity-30"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="text-sm font-semibold text-espresso">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(stock, q + 1))}
                    disabled={quantity >= stock || stock === 0}
                    aria-label="Increase quantity"
                    className="flex h-9 w-9 items-center justify-center rounded-full text-espresso transition hover:bg-oat disabled:opacity-30"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={stock < 1}
                  className="btn-luxury flex h-12 flex-1 items-center justify-center gap-2.5 rounded-full bg-espresso px-6 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <ShoppingBag size={16} />
                  {stock > 0 ? 'Add to Bag' : 'Out of Stock'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const added = toggleWishlist(product)
                    showToast(
                      added ? 'Saved to wishlist' : 'Removed from wishlist',
                      { subtext: product.name, variant: 'success' }
                    )
                  }}
                  aria-label="Toggle wishlist"
                  aria-pressed={isWishlisted(product.id)}
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition active:scale-95 ${
                    isWishlisted(product.id)
                      ? 'border-[var(--brand-rose)] bg-[var(--brand-rose)]/12 text-[var(--brand-rose)]'
                      : 'border-linen bg-ivory text-taupe hover:border-[var(--brand-rose)] hover:text-[var(--brand-rose)]'
                  }`}
                >
                  <Heart
                    size={18}
                    className={
                      isWishlisted(product.id)
                        ? 'fill-[var(--brand-rose)] text-[var(--brand-rose)]'
                        : ''
                    }
                  />
                </button>
              </div>

              {/* Craft Meta Strip */}
              <div className="mt-7 grid grid-cols-3 gap-2 rounded-sm border border-linen bg-ivory p-4 text-center">
                <div>
                  <HandHeart size={18} strokeWidth={1.5} className="mx-auto text-terracotta" />
                  <p className="mt-1.5 text-[10px] font-medium text-cocoa">
                    Handmade
                  </p>
                </div>
                <div className="border-x border-linen px-1">
                  <Clock size={18} strokeWidth={1.5} className="mx-auto text-terracotta" />
                  <p className="mt-1.5 text-[10px] font-medium text-cocoa">
                    {product.craft_hours || 4}h Crafted
                  </p>
                </div>
                <div>
                  <PackageCheck size={18} strokeWidth={1.5} className="mx-auto text-terracotta" />
                  <p className="mt-1.5 text-[10px] font-medium text-cocoa">
                    Gift Packed
                  </p>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-taupe">
                <span className="inline-flex items-center gap-1.5">
                  <Truck size={14} className="text-sage" />
                  Cash on Delivery available
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-sage" />
                  Quality inspected
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Heart size={14} className="text-terracotta" />
                  Small batch
                </span>
              </div>

              {/* Accordions */}
              <div className="mt-7 divide-y divide-linen border-y border-linen">
                {accordions.map((item) => {
                  const isOpen = openAccordion === item.key
                  return (
                    <div key={item.key}>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenAccordion(isOpen ? '' : item.key)
                        }
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between py-4 text-left text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition hover:text-terracotta"
                      >
                        {item.title}
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-300 ${
                            isOpen ? 'rotate-180 text-terracotta' : ''
                          }`}
                        />
                      </button>
                      <div
                        className={`overflow-hidden transition-all duration-300 ${
                          isOpen ? 'max-h-40 pb-4 opacity-100' : 'max-h-0 opacity-0'
                        }`}
                      >
                        <p className="text-xs leading-6 text-taupe">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Pieces */}
      {related.length > 0 && (
        <section className="mt-8 border-t border-linen bg-ivory px-4 py-16 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-8 flex items-end justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-terracotta">
                  You May Also Love
                </p>
                <h2 className="mt-2 font-heading text-3xl text-espresso sm:text-4xl">
                  More from <span className="italic">Kalon</span>
                </h2>
              </div>
              <Link
                to="/shop"
                className="border-b border-espresso pb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-espresso hover:border-terracotta hover:text-terracotta"
              >
                View All
              </Link>
            </Reveal>

            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
              {related.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 80}>
                  <ProductCard product={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile Sticky Bottom Add-to-Bag Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-linen bg-ivory/95 px-4 py-3 shadow-[0_-10px_30px_-15px_rgba(31,26,23,0.22)] backdrop-blur-lg md:hidden">
        <div className="mx-auto flex max-w-lg items-center gap-3">
          <div className="min-w-0 shrink-0">
            <p className="text-[10px] uppercase tracking-[0.12em] text-taupe">
              Price
            </p>
            <p className="text-base font-bold text-espresso">
              ₹{(price * quantity).toLocaleString('en-IN')}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={stock < 1}
            className="btn-luxury flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-espresso px-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory hover:bg-terracotta disabled:opacity-50"
          >
            <ShoppingBag size={15} />
            {stock > 0 ? 'Add to Bag' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </main>
  )
}

export default ProductDetails
