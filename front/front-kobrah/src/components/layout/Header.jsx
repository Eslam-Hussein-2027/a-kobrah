import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { BRAND, NAV_LINKS, ROUTES } from '../../config/routes'
import useScrollPosition from '../../hooks/useScrollPosition'
import useSlidingIndicator from '../../hooks/useSlidingIndicator'
import { useCopy, useLanguage } from '../../i18n/language'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import LanguageToggle from '../ui/LanguageToggle'
import Logo from '../ui/Logo'
import './Header.css'

const COPY = {
  ar: { home: 'الرئيسية', nav: 'القائمة الرئيسية', quote: 'اطلب عرض سعر', openMenu: 'فتح القائمة' },
  en: { home: 'Home', nav: 'Main menu', quote: 'Get a Quote', openMenu: 'Open menu' },
}

const navClass = ({ isActive }) => (isActive ? 'is-active' : undefined)

export default function Header({ menuOpen, onMenuToggle }) {
  const { pathname } = useLocation()
  const { lang } = useLanguage()
  const copy = useCopy(COPY)
  const [scrolled, setScrolled] = useState(false)
  const { containerRef, indicatorRef, moveTo, reset } = useSlidingIndicator('a.is-active', {
    inset: 12,
    watch: `${pathname}|${lang}`,
  })

  useScrollPosition(({ y }) => setScrolled(y > 10))

  return (
    <header className={scrolled ? 'header is-scrolled' : 'header'}>
      <div className="container header-inner">
        <Link className="brand" to={ROUTES.home} aria-label={`${BRAND[lang]} — ${copy.home}`}>
          <Logo variant="mark" height={46} className="brand-mark" decorative />
          <Logo variant="wordmark" height={40} decorative />
        </Link>

        <nav className="nav" aria-label={copy.nav} ref={containerRef} onMouseLeave={reset}>
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === ROUTES.home}
              className={navClass}
              onMouseEnter={(event) => moveTo(event.currentTarget)}
            >
              {link.label[lang]}
            </NavLink>
          ))}
          <span className="nav-indicator" ref={indicatorRef} aria-hidden="true" />
        </nav>

        <div className="header-actions">
          <LanguageToggle />
          <Button to={ROUTES.contact} size="sm" icon="arrow">
            {copy.quote}
          </Button>
        </div>

        <button
          className="burger"
          type="button"
          aria-label={copy.openMenu}
          aria-expanded={menuOpen}
          aria-controls="drawer"
          onClick={onMenuToggle}
        >
          <Icon name="menu" />
        </button>
      </div>
    </header>
  )
}
