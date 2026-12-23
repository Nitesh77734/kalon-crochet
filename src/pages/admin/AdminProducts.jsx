
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Package,
  ArrowLeft,
  X,
  RefreshCw,
  Eye,
  EyeOff,
  ImagePlus,
  Upload,
} from 'lucide-react'

import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../../services/productService'

import { supabase } from '../../services/supabase'

const BUCKET = 'product-images'
const MAX_IMAGES = 8
const MAX_FILE_SIZE = 5 * 1024 * 1024

const initialForm = {
  name: '',
  category: 'bags-totes',
  description: '',
  price: '',
  original_price: '',
  colors: '',
  sizes: '',
  craft_hours: '',
  stock: '',
  is_active: true,
  is_best_seller: false,
  is_new: false,
}

function AdminProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(initialForm)

  const [existingImages, setExistingImages] = useState([])
  const [newImages, setNewImages] = useState([])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError('')

      const data = await getAllProducts()
      setProducts(data || [])
    } catch (err) {
      console.error('Products loading error:', err)
      setError('Unable to load products. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true

    getAllProducts()
      .then((data) => {
        if (!active) return
        setProducts(data || [])
        setError('')
      })
      .catch((err) => {
        if (!active) return
        console.error('Products loading error:', err)
        setError('Unable to load products. Please try again.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const clearNewImages = () => {
    newImages.forEach((image) => {
      URL.revokeObjectURL(image.preview)
    })
    setNewImages([])
  }

  const closeForm = () => {
    clearNewImages()
    setExistingImages([])
    setForm(initialForm)
    setEditingId(null)
    setShowForm(false)
    setError('')
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const openAddForm = () => {
    clearNewImages()
    setEditingId(null)
    setExistingImages([])
    setForm(initialForm)
    setError('')
    setShowForm(true)
  }

  const openEditForm = (product) => {
    clearNewImages()
    setEditingId(product.id)

    setForm({
      name: product.name || '',
      category: product.category || 'bags-totes',
      description: product.description || '',
      price: product.price ?? '',
      original_price: product.original_price ?? '',
      colors: (product.colors || []).join(', '),
      sizes: (product.sizes || []).join(', '),
      craft_hours: product.craft_hours ?? '',
      stock: product.stock ?? '',
      is_active: product.is_active,
      is_best_seller: product.is_best_seller,
      is_new: product.is_new,
    })

    const images = product.image_urls?.length
      ? product.image_urls
      : product.image_url
        ? [product.image_url]
        : []

    setExistingImages(images)
    setError('')
    setShowForm(true)
  }

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files || [])
    e.target.value = ''

    const available = MAX_IMAGES - existingImages.length - newImages.length

    if (available <= 0) {
      setError(`You can upload a maximum of ${MAX_IMAGES} images.`)
      return
    }

    const validFiles = []

    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        setError('Please select image files only.')
        continue
      }

      if (file.size > MAX_FILE_SIZE) {
        setError(`${file.name} is larger than 5 MB.`)
        continue
      }

      validFiles.push(file)
    }

    const selected = validFiles.slice(0, available).map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      id: `${file.name}-${file.lastModified}-${Math.random()}`,
    }))

    setNewImages((current) => [...current, ...selected])

    if (files.length > available) {
      setError(`Only ${available} more image(s) can be added.`)
    } else if (validFiles.length > 0) {
      setError('')
    }
  }

  const removeExistingImage = (index) => {
    setExistingImages((current) =>
      current.filter((_, i) => i !== index)
    )
  }

  const removeNewImage = (id) => {
    setNewImages((current) => {
      const image = current.find((item) => item.id === id)

      if (image) {
        URL.revokeObjectURL(image.preview)
      }

      return current.filter((item) => item.id !== id)
    })
  }

  const uploadImages = async () => {
    const uploadedUrls = []
    const uploadedPaths = []

    for (const image of newImages) {
      const safeName = image.file.name
        .replace(/[^a-zA-Z0-9.-]/g, '-')

      const path = `products/${Date.now()}-${Math.random()
        .toString(36).slice(2)}-${safeName}`

      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(path, image.file, {
          cacheControl: '3600',
          upsert: false,
        })

      if (uploadError) {
        throw uploadError
      }

      const { data } = supabase.storage
        .from(BUCKET)
        .getPublicUrl(path)

      uploadedUrls.push(data.publicUrl)
      uploadedPaths.push(path)
    }

    return { uploadedUrls, uploadedPaths }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    let uploadedPaths = []

    try {
      setSaving(true)
      setError('')

      const price = Number(form.price)
      const stock = Number(form.stock)
      const craftHours = Number(form.craft_hours || 0)

      const originalPrice = form.original_price === ''
        ? null
        : Number(form.original_price)

      if (
        !form.name.trim() ||
        !Number.isFinite(price) ||
        price < 0 ||
        !Number.isInteger(stock) ||
        stock < 0 ||
        !Number.isInteger(craftHours) ||
        craftHours < 0 ||
        (originalPrice !== null &&
          (!Number.isFinite(originalPrice) || originalPrice < 0))
      ) {
        throw new Error('Please enter valid product details.')
      }

      if (existingImages.length + newImages.length > MAX_IMAGES) {
        throw new Error(`Maximum ${MAX_IMAGES} images are allowed.`)
      }

      const { uploadedUrls, uploadedPaths: paths } = await uploadImages()
      uploadedPaths = paths

      const allImages = [...existingImages, ...uploadedUrls]

      const productData = {
        name: form.name.trim(),
        category: form.category,
        description: form.description.trim(),
        price,
        original_price: originalPrice,
        colors: form.colors.split(',').map((item) => item.trim()).filter(Boolean),
        sizes: form.sizes.split(',').map((item) => item.trim()).filter(Boolean),
        craft_hours: craftHours,
        stock,
        is_active: form.is_active,
        is_best_seller: form.is_best_seller,
        is_new: form.is_new,
        image_urls: allImages,
        image_url: allImages[0] || null,
      }

      if (editingId) {
        await updateProduct(editingId, productData)
      } else {
        await createProduct(productData)
      }

      closeForm()
      await fetchProducts()

    } catch (err) {
      console.error('Product save error:', err)

      // Remove newly uploaded files if product saving failed.
      if (uploadedPaths.length > 0) {
        await supabase.storage.from(BUCKET).remove(uploadedPaths)
      }

      setError(err.message || 'Unable to save product.')
    } finally {
      setSaving(false)
    }
  }

  const getStoragePath = (url) => {
    const marker = `/storage/v1/object/public/${BUCKET}/`
    const index = url.indexOf(marker)

    if (index === -1) return null

    return decodeURIComponent(url.slice(index + marker.length))
  }

  const handleDelete = async (product) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this product?'
    )

    if (!confirmed) return

    try {
      setError('')
      await deleteProduct(product.id)

      setProducts((current) =>
        current.filter((item) => item.id !== product.id)
      )

      const images = product.image_urls?.length
        ? product.image_urls
        : product.image_url
          ? [product.image_url]
          : []

      const paths = images.map(getStoragePath).filter(Boolean)

      if (paths.length) {
        const { error: storageError } = await supabase.storage
          .from(BUCKET)
          .remove(paths)

        if (storageError) {
          console.error('Image cleanup error:', storageError)
        }
      }
    } catch (err) {
      console.error('Product delete error:', err)
      setError(err.message || 'Unable to delete product.')
    }
  }

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <main className="min-h-screen bg-[#F7F5F1] px-5 py-8 md:px-10 md:py-12">
      <div className="max-w-375 mx-auto">

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-9">
          <div>
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 text-sm text-[#81766D] hover:text-espresso mb-5"
            >
              <ArrowLeft size={16} />
              Back to Dashboard
            </Link>

            <p className="text-xs tracking-[0.25em] uppercase text-[#A47B60] mb-3">
              KALON CROCHET
            </p>

            <h1 className="font-heading text-4xl text-espresso">
              Products
            </h1>

            <p className="text-sm text-[#81766D] mt-2">
              Manage your handcrafted collection.
            </p>
          </div>

          <button
            onClick={openAddForm}
            className="flex items-center justify-center gap-2 bg-espresso text-white px-5 py-3 rounded-lg text-sm hover:bg-[#59483D] transition"
          >
            <Plus size={18} />
            Add New Product
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-7">
          <div className="bg-white border border-[#EAE5DC] rounded-xl p-5">
            <p className="text-xs text-[#81766D]">Total Products</p>
            <h2 className="text-2xl font-semibold mt-3">{products.length}</h2>
          </div>

          <div className="bg-white border border-[#EAE5DC] rounded-xl p-5">
            <p className="text-xs text-[#81766D]">Active Products</p>
            <h2 className="text-2xl font-semibold mt-3">
              {products.filter((p) => p.is_active).length}
            </h2>
          </div>

          <div className="bg-white border border-[#EAE5DC] rounded-xl p-5 col-span-2 md:col-span-1">
            <p className="text-xs text-[#81766D]">Out of Stock</p>
            <h2 className="text-2xl font-semibold mt-3">
              {products.filter((p) => p.stock === 0).length}
            </h2>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 mb-6 text-sm">
            {error}
          </div>
        )}

        {showForm && (
          <section className="bg-white border border-[#EAE5DC] rounded-2xl p-6 md:p-8 mb-8">

            <div className="flex items-center justify-between mb-7">
              <div>
                <h2 className="font-heading text-2xl">
                  {editingId ? 'Edit Product' : 'Add New Product'}
                </h2>
                <p className="text-xs text-[#81766D] mt-2">
                  Enter product information and upload photos.
                </p>
              </div>

              <button
                type="button"
                onClick={closeForm}
                className="p-2 rounded-lg hover:bg-[#F7F5F1]"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid md:grid-cols-2 gap-5">

                <div>
                  <label className="text-sm block mb-2">Product Name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Classic Crochet Tote"
                    className="w-full border border-[#EAE5DC] rounded-lg px-4 py-3 text-sm outline-none focus:border-[#A47B60]"
                  />
                </div>

                <div>
                  <label className="text-sm block mb-2">Category *</label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full border border-[#EAE5DC] rounded-lg px-4 py-3 text-sm outline-none bg-white"
                  >
                    <option value="bags-totes">Bags & Totes</option>
                    <option value="accessories">Accessories</option>
                    <option value="home-decor">Home Decor</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm block mb-2">Price (₹) *</label>
                  <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    required
                    placeholder="1299"
                    className="w-full border border-[#EAE5DC] rounded-lg px-4 py-3 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="text-sm block mb-2">Original Price (₹)</label>
                  <input
                    type="number"
                    name="original_price"
                    value={form.original_price}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    placeholder="1599"
                    className="w-full border border-[#EAE5DC] rounded-lg px-4 py-3 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="text-sm block mb-2">Stock Quantity *</label>
                  <input
                    type="number"
                    name="stock"
                    value={form.stock}
                    onChange={handleChange}
                    min="0"
                    step="1"
                    required
                    placeholder="10"
                    className="w-full border border-[#EAE5DC] rounded-lg px-4 py-3 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="text-sm block mb-2">Craft Hours</label>
                  <input
                    type="number"
                    name="craft_hours"
                    value={form.craft_hours}
                    onChange={handleChange}
                    min="0"
                    step="1"
                    placeholder="5"
                    className="w-full border border-[#EAE5DC] rounded-lg px-4 py-3 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="text-sm block mb-2">Available Colors</label>
                  <input
                    name="colors"
                    value={form.colors}
                    onChange={handleChange}
                    placeholder="Beige, Cream, Brown"
                    className="w-full border border-[#EAE5DC] rounded-lg px-4 py-3 text-sm outline-none"
                  />
                  <p className="text-xs text-[#81766D] mt-2">
                    Separate colors with commas.
                  </p>
                </div>

                <div>
                  <label className="text-sm block mb-2">Available Sizes</label>
                  <input
                    name="sizes"
                    value={form.sizes}
                    onChange={handleChange}
                    placeholder="Standard, Large"
                    className="w-full border border-[#EAE5DC] rounded-lg px-4 py-3 text-sm outline-none"
                  />
                  <p className="text-xs text-[#81766D] mt-2">
                    Separate sizes with commas.
                  </p>
                </div>

              </div>

              <div>
                <label className="text-sm block mb-2">Product Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Describe your handcrafted product..."
                  className="w-full border border-[#EAE5DC] rounded-lg px-4 py-3 text-sm outline-none resize-y"
                />
              </div>

              {/* Product Gallery */}
              <div className="border border-[#EAE5DC] rounded-xl p-5 bg-[#FCFAF7]">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-sm font-semibold text-espresso flex items-center gap-2">
                      <ImagePlus size={18} />
                      Product Gallery
                    </h3>
                    <p className="text-xs text-[#81766D] mt-1">
                      Upload up to {MAX_IMAGES} images. Maximum 5 MB each.
                    </p>
                  </div>

                  <span className="text-xs text-[#81766D]">
                    {existingImages.length + newImages.length}/{MAX_IMAGES}
                  </span>
                </div>

                <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#D9CFC1] rounded-xl p-7 cursor-pointer hover:bg-[#F5F0E9] transition">
                  <Upload size={25} className="text-[#A47B60] mb-3" />
                  <span className="text-sm font-medium text-espresso">
                    Choose Product Photos
                  </span>
                  <span className="text-xs text-[#81766D] mt-2">
                    JPG, PNG, WEBP
                  </span>

                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageSelect}
                    disabled={existingImages.length + newImages.length >= MAX_IMAGES}
                    className="hidden"
                  />
                </label>

                {(existingImages.length > 0 || newImages.length > 0) && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-5">

                    {existingImages.map((url, index) => (
                      <div key={url} className="relative group">
                        <img
                          src={url}
                          alt={`Product ${index + 1}`}
                          className="w-full aspect-square object-cover rounded-lg border border-[#EAE5DC]"
                        />

                        {index === 0 && (
                          <span className="absolute bottom-2 left-2 bg-espresso text-white text-[10px] px-2 py-1 rounded">
                            Main Image
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => removeExistingImage(index)}
                          className="absolute top-2 right-2 bg-white text-red-500 p-2 rounded-full shadow hover:bg-red-50"
                          title="Remove image"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}

                    {newImages.map((image, index) => (
                      <div key={image.id} className="relative group">
                        <img
                          src={image.preview}
                          alt={`New product ${index + 1}`}
                          className="w-full aspect-square object-cover rounded-lg border border-[#EAE5DC]"
                        />

                        <span className="absolute bottom-2 left-2 bg-[#61765B] text-white text-[10px] px-2 py-1 rounded">
                          New Photo
                        </span>

                        <button
                          type="button"
                          onClick={() => removeNewImage(image.id)}
                          className="absolute top-2 right-2 bg-white text-red-500 p-2 rounded-full shadow hover:bg-red-50"
                          title="Remove image"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}

                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-6">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    name="is_active"
                    checked={form.is_active}
                    onChange={handleChange}
                  />
                  Active Product
                </label>

                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    name="is_best_seller"
                    checked={form.is_best_seller}
                    onChange={handleChange}
                  />
                  Best Seller
                </label>

                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    name="is_new"
                    checked={form.is_new}
                    onChange={handleChange}
                  />
                  New Arrival
                </label>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-espresso text-white px-7 py-3 rounded-lg text-sm hover:bg-[#59483D] transition disabled:opacity-50"
                >
                  {saving
                    ? 'Uploading & Saving...'
                    : editingId
                      ? 'Update Product'
                      : 'Save Product'}
                </button>

                <button
                  type="button"
                  onClick={closeForm}
                  className="border border-[#EAE5DC] px-7 py-3 rounded-lg text-sm hover:bg-[#F7F5F1]"
                >
                  Cancel
                </button>
              </div>

            </form>
          </section>
        )}

        {/* Search */}
        <div className="bg-white border border-[#EAE5DC] rounded-xl p-4 mb-5 flex flex-col sm:flex-row gap-4 justify-between">
          <div className="flex items-center gap-3 border border-[#EAE5DC] rounded-lg px-4 py-3 flex-1 max-w-lg">
            <Search size={18} className="text-[#81766D]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full outline-none text-sm bg-transparent"
            />
          </div>

          <button
            onClick={fetchProducts}
            disabled={loading}
            className="flex items-center justify-center gap-2 text-sm border border-[#EAE5DC] rounded-lg px-4 py-3 hover:bg-[#F7F5F1]"
          >
            <RefreshCw
              size={16}
              className={loading ? 'animate-spin' : ''}
            />
            Refresh
          </button>
        </div>

        {/* Product Table */}
        <section className="bg-white border border-[#EAE5DC] rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-[#EAE5DC]">
            <h2 className="font-heading text-2xl">All Products</h2>
            <p className="text-xs text-[#81766D] mt-2">
              {products.length} products in your database
            </p>
          </div>

          {loading ? (
            <div className="py-20 text-center text-sm text-[#81766D]">
              Loading products...
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="py-20 text-center">
              <Package size={35} className="mx-auto text-[#A47B60] mb-4" />
              <h3 className="font-heading text-xl">No products found</h3>
              <p className="text-sm text-[#81766D] mt-2">
                Add your first product to get started.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-187.5">
                <thead className="bg-[#FCFAF7] text-xs text-[#81766D]">
                  <tr>
                    <th className="px-6 py-4 font-medium">Product</th>
                    <th className="px-6 py-4 font-medium">Category</th>
                    <th className="px-6 py-4 font-medium">Price</th>
                    <th className="px-6 py-4 font-medium">Stock</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#F0ECE6]">
                  {filteredProducts.map((product) => (
                    <tr
                      key={product.id}
                      className="hover:bg-[#FCFAF7] transition"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          {product.image_url ? (
                            <img
                              src={product.image_url}
                              alt={product.name}
                              className="w-12 h-12 object-cover rounded-lg"
                            />
                          ) : (
                            <div className="w-12 h-12 rounded-lg bg-oat flex items-center justify-center">
                              <Package size={20} className="text-[#A47B60]" />
                            </div>
                          )}

                          <div>
                            <p className="text-sm font-semibold">
                              {product.name}
                            </p>
                            <p className="text-xs text-[#81766D] mt-1">
                              {product.id.slice(0, 8)}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-5 text-sm capitalize">
                        {product.category.replaceAll('-', ' ')}
                      </td>

                      <td className="px-6 py-5 text-sm font-semibold">
                        ₹{Number(product.price).toLocaleString('en-IN')}
                      </td>

                      <td className="px-6 py-5 text-sm">
                        <span className={product.stock <= 5 ? 'text-red-600 font-semibold' : ''}>
                          {product.stock}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <span className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full ${
                          product.is_active
                            ? 'bg-[#EAF0E7] text-[#61765B]'
                            : 'bg-[#F3EAE5] text-[#A47B60]'
                        }`}>
                          {product.is_active ? <Eye size={13} /> : <EyeOff size={13} />}
                          {product.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEditForm(product)}
                            title="Edit product"
                            className="p-2 rounded-lg text-[#806B5B] hover:bg-oat"
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            onClick={() => handleDelete(product)}
                            title="Delete product"
                            className="p-2 rounded-lg text-red-500 hover:bg-red-50"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

      </div>
    </main>
  )
}

export default AdminProducts
