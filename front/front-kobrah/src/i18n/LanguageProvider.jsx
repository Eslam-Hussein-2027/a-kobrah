import { useEffect, useMemo, useState } from 'react'
import { LanguageContext } from './language'

const STORAGE_KEY = 'lang'

// Same rule as the inline script in index.html, which applies it before the first paint.
function initialLanguage() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (fromUrl === 'ar' || fromUrl === 'en') return fromUrl
  try {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'ar'
  } catch {
    return 'ar'
  }
}

/** Arabic (RTL) by default; English (LTR) when chosen. The choice is remembered on this device. */
export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLanguage)

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = lang === 'en' ? 'ltr' : 'rtl'
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Storage blocked (private mode): the choice lasts for this visit only.
    }
  }, [lang])

  const value = useMemo(() => ({ lang, setLang }), [lang])

  return <LanguageContext value={value}>{children}</LanguageContext>
}
