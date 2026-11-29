import { useContent } from '../../context/content'
import { useLanguage } from '../../i18n/language'
import Icon from './Icon'
import './SocialLinks.css'

const NETWORKS = [
  { key: 'facebook', label: { ar: 'فيسبوك', en: 'Facebook' } },
  { key: 'instagram', label: { ar: 'إنستغرام', en: 'Instagram' } },
  { key: 'linkedin', label: { ar: 'لينكدإن', en: 'LinkedIn' } },
]

export default function SocialLinks({ className = 'socials' }) {
  const { site } = useContent()
  const { lang } = useLanguage()

  return (
    <div className={className}>
      {NETWORKS.map(({ key, label }) => {
        const url = site.social?.[key]
        // Until the company shares a real account, the icon is shown without a link.
        return url ? (
          <a key={key} href={url} aria-label={label[lang]} target="_blank" rel="noopener noreferrer">
            <Icon name={key} />
          </a>
        ) : (
          <span key={key} aria-hidden="true">
            <Icon name={key} />
          </span>
        )
      })}
    </div>
  )
}
