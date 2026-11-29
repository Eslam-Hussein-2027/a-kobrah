import { createContext, useContext } from 'react'

export const LanguageContext = createContext({ lang: 'ar', setLang: () => {} })

/** Current language ('ar' | 'en') and its setter. */
export const useLanguage = () => useContext(LanguageContext)

/** Picks the current language's entry from a `{ ar, en }` copy object. */
export const useCopy = (copy) => copy[useLanguage().lang]
