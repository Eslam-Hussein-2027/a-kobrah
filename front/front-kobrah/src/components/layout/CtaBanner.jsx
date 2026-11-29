import { ROUTES } from '../../config/routes'
import { useCopy } from '../../i18n/language'
import Bars from '../ui/Bars'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import PhoneLink from '../ui/PhoneLink'
import Reveal from '../ui/Reveal'
import './CtaBanner.css'

const COPY = {
  ar: {
    title: 'هل أنت مستعد لحماية ما يهمّك؟',
    text: 'تواصل معنا اليوم واحصل على عرض سعر يناسب احتياجاتك.',
    quote: 'اطلب عرض سعر',
    call: 'اتصل بنا',
  },
  en: {
    title: 'Ready to protect what matters to you?',
    text: 'Contact us today and get a quote that fits your needs.',
    quote: 'Get a Quote',
    call: 'Call Us',
  },
}

/** "Ready to get protected?" banner shown above the footer on every page except Contact. */
export default function CtaBanner() {
  const copy = useCopy(COPY)

  return (
    <section className="cta">
      <div className="container">
        <Reveal className="cta-box" type="zoom">
          <Bars white animated />
          <div>
            <h2>{copy.title}</h2>
            <p>{copy.text}</p>
          </div>
          <div className="cta-actions">
            <Button to={ROUTES.contact} variant="white" icon="arrow">
              {copy.quote}
            </Button>
            <PhoneLink className="btn btn-outline-white">
              <Icon name="phone" />
              {copy.call}
            </PhoneLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
