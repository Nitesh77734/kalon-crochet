import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  Minus,
  Plus,
  Image as ImageIcon,
  Heart,
  ShieldCheck,
  PackageCheck,
  HandHeart,
} from 'lucide-react'

import { getProductById } from '../../services/productService'
import { useCart } from '../../context/CartContext'

function ProductDetails() {
  const { id } = useParams()
  const { addToCart } = useCart()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState('')
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedImage, setSelectedImage] = useState('')

  useEffect(() => {
    let isMounted = true

    async function fetchProduct() {
      try {
        setLoading(true)
        setError('')

        const data = await getProductById(id)

        if (!isMounted) return

        if (!data) {
          setProduct(null)
          setError('This product is not available.')
          return
        }

        const productImages =
          data.image_urls?.length > 0
            ? data.image_urls
            : data.image_url
              ? [data.image_url]
              : []

        setProduct(data)
        setSelectedColor(data.colors?.[0] || '')
        setSelectedSize(data.sizes?.[0] || '')
        setSelectedImage(productImages[0] || '')
        setQuantity(1)
      } catch (err) {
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
      <main className="min-h-screen bg-alabaster px-5 py-16">
        <div className="max-w-300 mx-auto animate-pulse">
          <div className="h-5 w-28 bg-oat rounded mb-10" />

          <div className="grid md:grid-cols-2 gap-12">
            <div className="aspect-4/5 bg-oat rounded-xl" />

            <div className="space-y-6 py-5">
              <div className="h-4 w-36 bg-oat rounded" />
              <div className="h-12 w-3/4 bg-oat rounded" />
              <div className="h-7 w-32 bg-oat rounded" />
              <div className="h-20 w-full bg-oat rounded" />
              <div className="h-12 w-full bg-oat rounded" />
            </div>
          </div>
        </div>
      </main>
    )
  }

  if (error || !product) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center bg-alabaster px-5">
        <ImageIcon size={48} className="text-taupe/40 mb-5" />

        <h1 className="font-heading text-3xl text-espresso">
          Product Not Found
        </h1>

        <p className="text-taupe mt-3 text-center">
          {error || 'This product is not available right now.'}
        </p>

        <Link
          to="/shop"
          className="mt-7 inline-flex items-center gap-2 bg-espresso text-white px-6 py-3 rounded-full text-sm hover:bg-terracotta transition"
        >
          <ArrowLeft size={16} />
          Back to Shop
        </Link>
      </main>
    )
  }

  const images =
    product.image_urls?.length > 0
      ? product.image_urls
      : product.image_url
        ? [product.image_url]
        : []

  const price = Number(product.price || 0)

  const originalPrice = Number(
    product.original_price ?? product.originalPrice ?? 0
  )

  const colors = product.colors || []
  const sizes = product.sizes || []
  const stock = Math.max(0, Number(product.stock || 0))

  const discount =
    originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0

  const handleAddToCart = () => {
    if (stock < 1 || quantity < 1 || quantity > stock) return

    const cartProduct = {
      ...product,
      image: images[0] || '',
      originalPrice,
      craftHours: product.craft_hours || 0,
      color: selectedColor,
      size: selectedSize,
      id: `${product.id}-${selectedColor}-${selectedSize}`,
      originalProductId: product.id,
    }

    for (let i = 0; i < quantity; i++) {
      addToCart(cartProduct)
    }

    setQuantity(1)
  }

  return (
    <main className="min-h-screen bg-alabaster">

      {/* Top Navigation */}
      <section className="px-5 md:px-10 pt-8">
        <div className="max-w-300 mx-auto">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm text-taupe hover:text-terracotta transition"
          >
            <ArrowLeft size={16} />
            Back to Collection
          </Link>
        </div>
      </section>

      {/* Product Section */}
      <section className="px-5 md:px-10 py-10 md:py-16">
        <div className="max-w-300 mx-auto grid md:grid-cols-2 gap-12 lg:gap-20">

          {/* Product Gallery */}
          <div className="animate-slide-left">

            <div className="relative aspect-4/5 overflow-hidden rounded-xl bg-oat">

              {selectedImage ? (
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="w-full h-full object-cover transition duration-700"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-taupe/40">
                  <ImageIcon size={65} strokeWidth={1} />
                  <span className="text-xs uppercase tracking-widest">
                    Product Image
                  </span>
                </div>
              )}

              {discount > 0 && (
                <span className="absolute top-5 left-5 bg-terracotta text-white text-xs tracking-wider px-4 py-2 rounded-full">
                  {discount}% OFF
                </span>
              )}

              <span className="absolute top-5 right-5 bg-ivory/95 text-espresso text-[10px] uppercase tracking-widest px-4 py-2 rounded-full">
                Handmade
              </span>
            </div>

            {/* Thumbnail Images */}
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-3 mt-4">
                {images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setSelectedImage(image)}
                    aria-label={`View product image ${index + 1}`}
                    aria-pressed={selectedImage === image}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition ${
                      selectedImage === image
                        ? 'border-espresso'
                        : 'border-transparent hover:border-linen'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition duration-500"
                    />
                  </button>
                ))}
              </div>
            )}

            <p className="text-xs text-taupe mt-5 text-center tracking-wide">
              Every piece has its own little handmade story.
            </p>
          </div>

          {/* Product Information */}
          <div className="animate-slide-right">

            <p className="text-xs tracking-[0.25em] text-terracotta uppercase mb-5">
              THE KALON COLLECTION
            </p>

            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl leading-tight text-espresso">
              {product.name}
            </h1>

            <div className="flex flex-wrap items-center gap-4 mt-7">

              <span className="text-2xl font-semibold text-espresso">
                ₹{price.toLocaleString('en-IN')}
              </span>

              {originalPrice > price && (
                <span className="text-lg text-taupe line-through">
                  ₹{originalPrice.toLocaleString('en-IN')}
                </span>
              )}

              {discount > 0 && (
                <span className="text-xs text-terracotta font-semibold">
                  Save {discount}%
                </span>
              )}
            </div>

            <div className="w-16 h-px bg-terracotta my-7" />

            <p className="text-taupe leading-8 text-sm md:text-base">
              {product.description ||
                'A beautiful handmade crochet creation, thoughtfully crafted to bring a little happiness to your everyday.'}
            </p>

            {/* Colour Selection */}
            {colors.length > 0 && (
              <div className="mt-9">

                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-espresso">
                    Choose Colour
                  </h3>

                  <span className="text-xs text-taupe">
                    {selectedColor}
                  </span>
                </div>

                <div className="flex flex-wrap gap-3">
                  {colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      aria-pressed={selectedColor === color}
                      className={`px-5 py-2.5 rounded-full border text-xs transition ${
                        selectedColor === color
                          ? 'border-espresso bg-espresso text-white'
                          : 'border-linen text-espresso hover:border-espresso'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {sizes.length > 0 && (
              <div className="mt-8">

                <h3 className="text-sm font-semibold text-espresso mb-4">
                  Choose Size
                </h3>

                <div className="flex flex-wrap gap-3">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={selectedSize === size}
                      className={`min-w-12 px-4 py-2.5 rounded-full border text-xs transition ${
                        selectedSize === size
                          ? 'border-espresso bg-espresso text-white'
                          : 'border-linen text-espresso hover:border-espresso'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mt-9">

              <h3 className="text-sm font-semibold text-espresso mb-4">
                Quantity
              </h3>

              <div className="flex items-center justify-between border border-linen rounded-full w-36 px-2 py-1">

                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  className="p-2.5 text-espresso hover:text-terracotta disabled:opacity-30"
                >
                  <Minus size={15} />
                </button>

                <span className="text-sm font-medium text-espresso">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() => setQuantity(Math.min(stock, quantity + 1))}
                  disabled={quantity >= stock}
                  aria-label="Increase quantity"
                  className="p-2.5 text-espresso hover:text-terracotta disabled:opacity-30"
                >
                  <Plus size={15} />
                </button>

              </div>

              <p className="text-xs text-taupe mt-3">
                {stock > 0 ? `${stock} pieces available` : 'Currently out of stock'}
              </p>
            </div>

            {/* Add to Cart */}
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={stock < 1}
              className="premium-button w-full mt-8 bg-espresso text-white py-4 px-6 rounded-full flex items-center justify-center gap-3 text-sm tracking-wide hover:bg-terracotta transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingBag size={18} />
              {stock > 0 ? 'Add to Bag' : 'Out of Stock'}
              {stock > 0 && <ArrowRight size={17} />}
            </button>

            <Link
              to="/shop"
              className="mt-4 flex items-center justify-center gap-2 text-sm text-taupe hover:text-terracotta transition py-2"
            >
              Continue Exploring
              <ArrowRight size={15} />
            </Link>

            {/* Product Benefits */}
            <div className="grid grid-cols-3 gap-3 mt-10 border-t border-linen pt-7">

              <div className="text-center">
                <HandHeart
                  size={22}
                  strokeWidth={1.4}
                  className="mx-auto text-terracotta"
                />
                <p className="text-[10px] md:text-xs text-taupe mt-3">
                  Handmade
                </p>
              </div>

              <div className="text-center">
                <PackageCheck
                  size={22}
                  strokeWidth={1.4}
                  className="mx-auto text-terracotta"
                />
                <p className="text-[10px] md:text-xs text-taupe mt-3">
                  Carefully Packed
                </p>
              </div>

              <div className="text-center">
                <ShieldCheck
                  size={22}
                  strokeWidth={1.4}
                  className="mx-auto text-terracotta"
                />
                <p className="text-[10px] md:text-xs text-taupe mt-3">
                  Quality Focused
                </p>
              </div>

            </div>

            {/* Additional Information */}
            <div className="mt-8 bg-oat/60 rounded-xl p-5">

              <div className="flex items-center gap-2 text-espresso">
                <Heart size={16} className="text-terracotta" />
                <h3 className="text-sm font-semibold">
                  Made with Love
                </h3>
              </div>

              <p className="text-xs text-taupe leading-6 mt-3">
                Each Kalon piece is thoughtfully handcrafted. Small details
                and careful finishing make every creation special.
              </p>

              <div className="border-t border-linen mt-4 pt-4">
                <div className="flex justify-between text-xs text-taupe">
                  <span>Crafting Time</span>
                  <span className="text-espresso font-medium">
                    {product.craft_hours || 0} hours
                  </span>
                </div>

                <div className="flex justify-between text-xs text-taupe mt-3">
                  <span>Availability</span>
                  <span className="text-espresso font-medium">
                    {stock > 0 ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>
    </main>
  )
}

export default ProductDetails