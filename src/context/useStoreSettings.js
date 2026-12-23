import { createContext, useContext } from 'react'

export const DEFAULT_STORE_SETTINGS = {
  store_name: 'Kalon Crochet',
  tagline:
    'Thoughtfully handmade crochet pieces, crafted with love to bring warmth and beauty into your everyday life.',
  contact_email: '',
  contact_phone: '',
  store_address: '',
  currency: 'INR',
  announcement: 'HANDCRAFTED WITH LOVE — MADE IN SMALL BATCHES FOR YOU',
  shipping_fee: 149,
  free_shipping_threshold: 2999,
  hero_image_url: '',
  story_image_url: '',
  gallery_image_1_url: '',
  gallery_image_2_url: '',
  gallery_image_3_url: '',
  gallery_image_4_url: '',
  about_hero_image_url: '',
  about_story_image_url: '',
  journal_featured_image_url: '',
  journal_story_1_image_url: '',
  journal_story_2_image_url: '',
  journal_story_3_image_url: '',
}

export const StoreSettingsContext = createContext({
  settings: DEFAULT_STORE_SETTINGS,
  loading: false,
  refreshSettings: async () => {},
})

export function useStoreSettings() {
  return useContext(StoreSettingsContext)
}
