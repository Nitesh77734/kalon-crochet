
export const products = [
  {
    id: 'KC001',
    name: 'Classic Crochet Tote',
    category: 'bags-totes',
    price: 1299,
    originalPrice: 1599,
    description: 'A beautifully handcrafted crochet tote for everyday use.',
    colors: ['Natural Beige', 'Ivory', 'Brown'],
    sizes: ['Standard'],
    craftHours: 8,
    stock: 12,
    rating: 4.8,
    reviews: 24,
    isBestSeller: true,
    isNew: false,
    image: null,
  },
  {
    id: 'KC002',
    name: 'Everyday Crochet Sling',
    category: 'bags-totes',
    price: 999,
    originalPrice: 1299,
    description: 'A lightweight handmade sling bag for everyday outings.',
    colors: ['Cream', 'Sage', 'Terracotta'],
    sizes: ['Standard'],
    craftHours: 6,
    stock: 8,
    rating: 4.7,
    reviews: 18,
    isBestSeller: true,
    isNew: true,
    image: null,
  },
  {
    id: 'KC003',
    name: 'Crochet Flower Charm',
    category: 'accessories',
    price: 299,
    originalPrice: 399,
    description: 'A cute handmade flower charm crafted with soft yarn.',
    colors: ['Pink', 'Yellow', 'White'],
    sizes: ['Standard'],
    craftHours: 2,
    stock: 20,
    rating: 4.9,
    reviews: 32,
    isBestSeller: true,
    isNew: false,
    image: null,
  },
  {
    id: 'KC004',
    name: 'Handmade Crochet Coasters',
    category: 'home-decor',
    price: 499,
    originalPrice: 599,
    description: 'Handcrafted crochet coasters to add warmth to your home.',
    colors: ['Beige', 'Brown', 'Sage'],
    sizes: ['Set of 4'],
    craftHours: 4,
    stock: 15,
    rating: 4.6,
    reviews: 12,
    isBestSeller: false,
    isNew: true,
    image: null,
  },
  {
    id: 'KC005',
    name: 'Crochet Mini Pouch',
    category: 'accessories',
    price: 599,
    originalPrice: 749,
    description: 'A compact handmade pouch for your everyday essentials.',
    colors: ['Ivory', 'Pink', 'Brown'],
    sizes: ['Standard'],
    craftHours: 5,
    stock: 10,
    rating: 4.8,
    reviews: 16,
    isBestSeller: true,
    isNew: true,
    image: null,
  },
  {
    id: 'KC006',
    name: 'Crochet Cushion Cover',
    category: 'home-decor',
    price: 899,
    originalPrice: 1099,
    description: 'A cozy handmade cushion cover for beautiful interiors.',
    colors: ['Cream', 'Sage', 'Rust'],
    sizes: ['16 x 16 inches'],
    craftHours: 7,
    stock: 6,
    rating: 4.7,
    reviews: 9,
    isBestSeller: false,
    isNew: false,
    image: null,
  },
]

export const getProductById = (id) => {
  return products.find((product) => product.id === id)
}

export const getProductsByCategory = (category) => {
  return products.filter(
    (product) => product.category === category
  )
}

export const getBestSellers = () => {
  return products.filter((product) => product.isBestSeller)
}

export const getNewArrivals = () => {
  return products.filter((product) => product.isNew)
}
