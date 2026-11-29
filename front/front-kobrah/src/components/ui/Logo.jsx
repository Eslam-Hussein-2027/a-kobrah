import logoAr from '../../assets/logo/logo-ar.png'
import logoFull from '../../assets/logo/logo-full.png'
import logoMark from '../../assets/logo/logo-mark.png'
import { BRAND } from '../../config/routes'
import { useLanguage } from '../../i18n/language'
import './Logo.css'

const SOURCES = { mark: logoMark, ar: logoAr, full: logoFull }

/**
 * Company logo.
 * - variant: 'mark' (symbol only) | 'ar' (Arabic wordmark) | 'en' (English wordmark, set in type)
 *   | 'full' (symbol + both names); 'wordmark' picks 'ar' or 'en' from the current language
 * - height: number (px) or any CSS length, e.g. 'clamp(150px, 24vw, 250px)'
 * - decorative: hide from screen readers when the brand is already announced nearby
 */
export default function Logo({ variant = 'mark', height = 40, white = false, decorative = false, className = '' }) {
  const { lang } = useLanguage()
  const resolved = variant === 'wordmark' ? lang : variant
  const classes = ['logo', white && 'logo-white', className]

  if (resolved === 'en') {
    return (
      <span
        className={[...classes, 'logo-en'].filter(Boolean).join(' ')}
        style={{ '--h': typeof height === 'number' ? `${height}px` : height }}
        aria-hidden={decorative || undefined}
        lang="en"
      >
        <b>Great Arabia</b>
        <small>Insurance Company</small>
      </span>
    )
  }

  return (
    <img
      src={SOURCES[resolved]}
      alt={decorative ? '' : BRAND[lang]}
      className={classes.filter(Boolean).join(' ')}
      style={{ height }}
      draggable="false"
    />
  )
}
