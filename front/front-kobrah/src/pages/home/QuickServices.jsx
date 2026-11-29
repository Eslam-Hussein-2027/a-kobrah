import { Link } from 'react-router'
import Icon from '../../components/ui/Icon'
import Reveal from '../../components/ui/Reveal'
import { ROUTES } from '../../config/routes'
import { useCopy } from '../../i18n/language'
import './QuickServices.css'

const HIGHLIGHTS = [
  { icon: 'car', to: ROUTES.personal },
  { icon: 'heart', to: ROUTES.personal },
  { icon: 'ship', to: ROUTES.business },
  { icon: 'building', to: ROUTES.business },
]

// Same order as HIGHLIGHTS.
const COPY = {
  ar: {
    label: 'أبرز الخدمات',
    more: 'اعرف المزيد',
    items: [
      { title: 'تأمين السيارات', text: 'حماية متكاملة لسيارتك على الطريق' },
      { title: 'التأمين الصحي', text: 'رعاية صحية لك ولعائلتك' },
      { title: 'التأمين البحري', text: 'أمان لبضائعك أثناء النقل' },
      { title: 'تأمين الممتلكات', text: 'حماية لمنشآتك وأصولك' },
    ],
  },
  en: {
    label: 'Featured services',
    more: 'Learn more',
    items: [
      { title: 'Motor Insurance', text: 'Complete protection for your car on the road' },
      { title: 'Health Insurance', text: 'Healthcare for you and your family' },
      { title: 'Marine Insurance', text: 'Security for your goods in transit' },
      { title: 'Property Insurance', text: 'Protection for your facilities and assets' },
    ],
  },
}

/** Four highlighted products overlapping the bottom of the hero. */
export default function QuickServices() {
  const copy = useCopy(COPY)

  return (
    <section className="quick" aria-label={copy.label}>
      <div className="container quick-grid">
        {HIGHLIGHTS.map((item, index) => (
          <Reveal as={Link} to={item.to} className="quick-card spot" delay={index * 90} key={item.icon}>
            <span className="q-ico">
              <Icon name={item.icon} />
            </span>
            <h3>{copy.items[index].title}</h3>
            <p>{copy.items[index].text}</p>
            <span className="q-more">
              {copy.more}
              <Icon name="arrow" />
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
