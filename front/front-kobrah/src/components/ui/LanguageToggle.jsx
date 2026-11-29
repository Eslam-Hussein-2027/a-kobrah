import { useLanguage } from '../../i18n/language'
import Icon from './Icon'

/** Switches between Arabic and English; the label names the language you switch to. */
export default function LanguageToggle({ className = 'lang-btn' }) {
  const { lang, setLang } = useLanguage()
  const next = lang === 'ar' ? 'en' : 'ar'

  return (
    <button className={className} type="button" onClick={() => setLang(next)}>
      <Icon name="globe" />
      <span lang={next}>{next === 'en' ? 'English' : 'العربية'}</span>
    </button>
  )
}
