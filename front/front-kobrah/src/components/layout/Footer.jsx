import { Link } from 'react-router'
import { BRAND, NAV_LINKS, ROUTES } from '../../config/routes'
import { useContent } from '../../context/content'
import { useCopy, useLanguage } from '../../i18n/language'
import { mailHref } from '../../utils/contact'
import Icon from '../ui/Icon'
import Logo from '../ui/Logo'
import PhoneLink from '../ui/PhoneLink'
import SocialLinks from '../ui/SocialLinks'
import './Footer.css'

const COPY = {
  ar: {
    about: 'شركة ليبية متخصصة في تقديم حلول التأمين للأفراد والشركات، نعمل لنمنح عملاءنا الطمأنينة والثقة.',
    quickLinks: 'روابط سريعة',
    services: 'خدماتنا',
    contact: 'تواصل معنا',
    rights: 'جميع الحقوق محفوظة.',
    serviceLinks: [
      'تأمين السيارات',
      'التأمين الصحي',
      'تأمين السفر',
      'التأمين البحري',
      'التأمين الهندسي',
      'الحريق والممتلكات',
    ],
  },
  en: {
    about:
      'A Libyan company specialized in insurance solutions for individuals and businesses, giving our clients peace of mind and confidence.',
    quickLinks: 'Quick Links',
    services: 'Our Services',
    contact: 'Contact Us',
    rights: 'All rights reserved.',
    serviceLinks: [
      'Motor Insurance',
      'Health Insurance',
      'Travel Insurance',
      'Marine Insurance',
      'Engineering Insurance',
      'Fire & Property',
    ],
  },
}

// Same order as COPY.*.serviceLinks.
const SERVICE_ROUTES = [
  ROUTES.personal,
  ROUTES.personal,
  ROUTES.personal,
  ROUTES.business,
  ROUTES.business,
  ROUTES.business,
]

export default function Footer() {
  const { site } = useContent()
  const { lang } = useLanguage()
  const copy = useCopy(COPY)
  const otherLang = lang === 'ar' ? 'en' : 'ar'

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo variant="full" height={165} white className="footer-logo" />
          <p>{copy.about}</p>
          <SocialLinks />
        </div>

        <div>
          <h4>{copy.quickLinks}</h4>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label[lang]}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>{copy.services}</h4>
          <ul>
            {copy.serviceLinks.map((label, index) => (
              <li key={label}>
                <Link to={SERVICE_ROUTES[index]}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>{copy.contact}</h4>
          <ul className="f-contact">
            <li>
              <Icon name="pin" />
              <span>{site.address}</span>
            </li>
            <li>
              <Icon name="phone" />
              <PhoneLink>
                <span dir="ltr">{site.phone}</span>
              </PhoneLink>
            </li>
            <li>
              <Icon name="mail" />
              <a href={mailHref(site.email)}>{site.email}</a>
            </li>
            <li>
              <Icon name="clock" />
              <span>{site.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {BRAND[lang]}. {copy.rights}
        </span>
        <span lang={otherLang}>{BRAND[otherLang]}</span>
      </div>
    </footer>
  )
}
