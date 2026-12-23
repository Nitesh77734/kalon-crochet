import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../services/supabase'
import {
  DEFAULT_STORE_SETTINGS,
  StoreSettingsContext,
} from './useStoreSettings'

export function StoreSettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_STORE_SETTINGS)
  const [loading, setLoading] = useState(true)

  const refreshSettings = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('store_settings')
        .select('*')
        .eq('id', 1)
        .single()

      if (!error && data) {
        setSettings({
          ...DEFAULT_STORE_SETTINGS,
          ...data,
          store_name: data.store_name || DEFAULT_STORE_SETTINGS.store_name,
          tagline: data.tagline || DEFAULT_STORE_SETTINGS.tagline,
          announcement:
            data.announcement || DEFAULT_STORE_SETTINGS.announcement,
          shipping_fee: Number(
            data.shipping_fee ?? DEFAULT_STORE_SETTINGS.shipping_fee
          ),
          free_shipping_threshold: Number(
            data.free_shipping_threshold ??
              DEFAULT_STORE_SETTINGS.free_shipping_threshold
          ),
        })
      }
    } catch (err) {
      console.error('Store settings load error:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true

    supabase
      .from('store_settings')
      .select('*')
      .eq('id', 1)
      .single()
      .then(({ data, error }) => {
        if (!active) return
        if (!error && data) {
          setSettings({
            ...DEFAULT_STORE_SETTINGS,
            ...data,
            store_name: data.store_name || DEFAULT_STORE_SETTINGS.store_name,
            tagline: data.tagline || DEFAULT_STORE_SETTINGS.tagline,
            announcement:
              data.announcement || DEFAULT_STORE_SETTINGS.announcement,
            shipping_fee: Number(
              data.shipping_fee ?? DEFAULT_STORE_SETTINGS.shipping_fee
            ),
            free_shipping_threshold: Number(
              data.free_shipping_threshold ??
                DEFAULT_STORE_SETTINGS.free_shipping_threshold
            ),
          })
        }
        setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <StoreSettingsContext.Provider
      value={{ settings, loading, refreshSettings }}
    >
      {children}
    </StoreSettingsContext.Provider>
  )
}
