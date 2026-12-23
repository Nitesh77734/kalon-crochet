import { createContext, useContext } from 'react'

export const WishlistContext = createContext({
  wishlistItems: [],
  wishlistCount: 0,
  isWishlisted: () => false,
  toggleWishlist: () => false,
  removeFromWishlist: () => {},
})

export function useWishlist() {
  return useContext(WishlistContext)
}
