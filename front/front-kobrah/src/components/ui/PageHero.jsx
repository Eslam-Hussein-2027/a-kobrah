import { Link } from 'react-router'
import { NAV_LINKS, ROUTES } from '../../config/routes'
import { useLanguage } from '../../i18n/language'
import Bars from './Bars'
import Icon from './Icon'
import Reveal from './Reveal'
import './PageHero.css'

/** Dark banner at the top of inner pages, with breadcrumbs. */
export default function PageHero({ title, description }) {
  const { lang } = useLanguage()

  return (
    <header className="page-hero">
      <span className="ph-glow" />
      <span className="dots" />
      <Bars white animated className="ph-bars" />
      <div className="container">
        <Reveal as="nav" className="crumbs" aria-label={lang === 'en' ? 'Breadcrumb' : 'مسار التنقل'}>
          <Link to={ROUTES.home}>{NAV_LINKS[0].label[lang]}</Link>
          <Icon name="chevron" />
          <span>{title}</span>
        </Reveal>
        <Reveal as="h1" delay={100}>
          {title}
        </Reveal>
        <Reveal as="p" delay={200}>
          {description}
        </Reveal>
      </div>
    </header>
  )
}
