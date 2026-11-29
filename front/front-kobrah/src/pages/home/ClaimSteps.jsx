import Button from '../../components/ui/Button'
import Icon from '../../components/ui/Icon'
import Reveal from '../../components/ui/Reveal'
import SectionHead from '../../components/ui/SectionHead'
import { ROUTES } from '../../config/routes'
import { useCopy } from '../../i18n/language'
import './ClaimSteps.css'

const ICONS = ['phone', 'file', 'clipboard', 'wallet']

// Same order as ICONS.
const COPY = {
  ar: {
    kicker: 'المطالبات',
    title: 'خطوات بسيطة',
    highlight: 'للحصول على تعويضك',
    lead: 'صمّمنا رحلة المطالبة لتكون سهلة وواضحة من أول اتصال حتى صرف التعويض.',
    steps: [
      { title: 'الإبلاغ عن الحادث', text: 'تواصل معنا فور وقوع الحادث عبر الهاتف أو بزيارة أقرب فرع.' },
      { title: 'تقديم المستندات', text: 'عبّئ نموذج المطالبة وأرفق المستندات المطلوبة.' },
      { title: 'المعاينة والتقييم', text: 'يقوم خبراؤنا بمعاينة الأضرار وتقدير قيمة التعويض.' },
      { title: 'صرف التعويض', text: 'يتم صرف التعويض المستحق بسرعة وشفافية.' },
    ],
    download: 'تحميل نماذج المطالبات',
  },
  en: {
    kicker: 'Claims',
    title: 'Simple steps',
    highlight: 'to get your compensation',
    lead: 'We designed the claims journey to be easy and clear, from your first call to payment.',
    steps: [
      { title: 'Report the incident', text: 'Contact us as soon as it happens, by phone or at your nearest branch.' },
      { title: 'Submit your documents', text: 'Fill in the claim form and attach the required documents.' },
      { title: 'Inspection and assessment', text: 'Our experts inspect the damage and assess the compensation.' },
      { title: 'Compensation payment', text: 'Your compensation is paid quickly and transparently.' },
    ],
    download: 'Download claim forms',
  },
}

export default function ClaimSteps() {
  const copy = useCopy(COPY)

  return (
    <section className="section section-white">
      <div className="container">
        <SectionHead kicker={copy.kicker} title={copy.title} highlight={copy.highlight} lead={copy.lead} />
        <div className="steps">
          <Reveal as="span" className="steps-line" type="line" aria-hidden="true" />
          {copy.steps.map((step, index) => (
            <Reveal className="step" delay={index * 150} key={ICONS[index]}>
              <div className="step-num">
                <Icon name={ICONS[index]} />
                <b>{index + 1}</b>
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="center mt-40">
          <Button to={ROUTES.forms} variant="ghost" iconStart="download">
            {copy.download}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
