import Icon from '../../components/ui/Icon'
import PhoneLink from '../../components/ui/PhoneLink'
import Reveal from '../../components/ui/Reveal'
import SocialLinks from '../../components/ui/SocialLinks'
import { useContent } from '../../context/content'
import { useCopy } from '../../i18n/language'
import { mailHref } from '../../utils/contact'

function InfoContent({ icon, label, value, ltr }) {
  return (
    <>
      <span className="chip-ico">
        <Icon name={icon} />
      </span>
      <div>
        <small>{label}</small>
        <strong dir={ltr ? 'ltr' : undefined}>{value}</strong>
      </div>
    </>
  )
}

const COPY = {
  ar: {
    kicker: 'معلومات التواصل',
    title: 'نحن هنا',
    highlight: 'لخدمتك',
    lead: 'تواصل معنا بالطريقة التي تناسبك، أو زر أقرب فرع لنا.',
    address: 'العنوان',
    phone: 'الهاتف',
    email: 'البريد الإلكتروني',
    hours: 'ساعات العمل',
  },
  en: {
    kicker: 'Contact Information',
    title: "We're here",
    highlight: 'to serve you',
    lead: 'Reach us in whatever way suits you, or visit your nearest branch.',
    address: 'Address',
    phone: 'Phone',
    email: 'Email',
    hours: 'Working Hours',
  },
}

export default function ContactInfo() {
  const { site } = useContent()
  const copy = useCopy(COPY)

  return (
    <Reveal type="right">
      <span className="kicker">{copy.kicker}</span>
      <h2 style={{ fontSize: 'clamp(26px, 3.4vw, 36px)' }}>
        {copy.title} <span className="grad-text">{copy.highlight}</span>
      </h2>
      <p className="lead">{copy.lead}</p>

      <div className="info-list">
        <div className="info">
          <InfoContent icon="pin" label={copy.address} value={site.address} />
        </div>
        <PhoneLink className="info">
          <InfoContent icon="phone" label={copy.phone} value={site.phone} ltr />
        </PhoneLink>
        <a className="info" href={mailHref(site.email)}>
          <InfoContent icon="mail" label={copy.email} value={site.email} />
        </a>
        <div className="info">
          <InfoContent icon="clock" label={copy.hours} value={site.hours} />
        </div>
      </div>

      <SocialLinks />
    </Reveal>
  )
}
