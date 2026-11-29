import { useRef } from 'react'
import Bars from '../../components/ui/Bars'
import Button from '../../components/ui/Button'
import Icon from '../../components/ui/Icon'
import Logo from '../../components/ui/Logo'
import Reveal from '../../components/ui/Reveal'
import { ROUTES } from '../../config/routes'
import useRotator from '../../hooks/useRotator'
import { useCopy } from '../../i18n/language'
import { hasFinePointer, prefersReducedMotion } from '../../utils/motion'
import './HeroSection.css'

const COPY = {
  ar: {
    badge: 'شركة ليبية مساهمة متخصصة في التأمين',
    title: 'حمايةٌ تثق بها',
    highlight: 'لكلّ ما يهمّك',
    protect: 'نحن هنا لنحمي',
    words: ['سيارتك', 'صحتك', 'منزلك', 'أعمالك', 'رحلاتك'],
    lead: 'تقدّم العربية الكبرى للتأمين المساهمة باقة متكاملة من الحلول التأمينية للأفراد والشركات، بخدمة سريعة وتعويضات عادلة وفريق متخصص يرافقك في كل خطوة.',
    quote: 'اطلب عرض سعر',
    explore: 'اكتشف خدماتنا',
    trust: ['تعويضات سريعة', 'تغطية شاملة', 'خدمة عملاء متميزة'],
    policy: 'وثيقة التأمين',
    insurer: 'العربية الكبرى للتأمين',
    active: 'سارية',
    rows: [
      { label: 'تأمين السيارات', value: 'شامل' },
      { label: 'التأمين الصحي', value: 'عائلي' },
      { label: 'تأمين المنزل', value: 'المبنى والمحتويات' },
    ],
    policyNo: 'رقم الوثيقة',
    validUntil: 'صالحة حتى',
    approved: ['تمت الموافقة على التعويض', 'إجراءات سريعة وواضحة'],
    support: ['فريقنا معك دائمًا', 'دعم ومتابعة مستمرة'],
  },
  en: {
    badge: 'A Libyan joint-stock company specialized in insurance',
    title: 'Protection you can trust',
    highlight: 'for everything that matters',
    protect: "We're here to protect",
    words: ['your car', 'your health', 'your home', 'your business', 'your travels'],
    lead: 'The Great Arabia Insurance Company offers a complete range of insurance solutions for individuals and businesses, with fast service, fair compensation and a specialist team by your side every step of the way.',
    quote: 'Get a Quote',
    explore: 'Explore Our Services',
    trust: ['Fast claim payments', 'Comprehensive cover', 'Outstanding customer service'],
    policy: 'Insurance Policy',
    insurer: 'Great Arabia Insurance',
    active: 'Active',
    rows: [
      { label: 'Motor Insurance', value: 'Comprehensive' },
      { label: 'Health Insurance', value: 'Family' },
      { label: 'Home Insurance', value: 'Building & contents' },
    ],
    policyNo: 'Policy No.',
    validUntil: 'Valid until',
    approved: ['Claim approved', 'Fast, clear procedures'],
    support: ['Our team is always with you', 'Ongoing support and follow-up'],
  },
}

// Sample policy card shown in the hero illustration (labels come from COPY.*.rows, same order).
const POLICY_ROWS = [
  { icon: 'car', fill: '100%', delay: '1.2s' },
  { icon: 'heart', fill: '86%', delay: '1.4s' },
  { icon: 'home', fill: '72%', delay: '1.6s' },
]

const scrollToServices = (event) => {
  event.preventDefault()
  document.getElementById('services')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

export default function HeroSection() {
  const copy = useCopy(COPY)
  const { current, previous } = useRotator(copy.words.length)
  const cardRef = useRef(null)
  const canTilt = hasFinePointer() && !prefersReducedMotion()

  const tilt = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    cardRef.current.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`
  }
  const resetTilt = () => {
    cardRef.current.style.transform = ''
  }

  return (
    <section className="hero">
      <div className="hero-bg">
        <span className="blob blob-1" />
        <span className="blob blob-2" />
        <span className="blob blob-3" />
        <span className="dots" />
      </div>

      <div className="container hero-grid">
        <div className="hero-content">
          <Reveal className="hero-badge">
            <b>
              <Icon name="shield" />
            </b>
            {copy.badge}
          </Reveal>
          <Reveal as="h1" delay={100}>
            {copy.title}
            <br />
            <span className="grad-text">{copy.highlight}</span>
          </Reveal>
          <Reveal as="p" className="hero-rotate" delay={200}>
            {copy.protect}{' '}
            <span className="rotator">
              {copy.words.map((word, index) => (
                <span key={word} className={index === current ? 'is-on' : index === previous ? 'is-out' : undefined}>
                  {word}
                </span>
              ))}
            </span>
          </Reveal>
          <Reveal as="p" className="lead" delay={300}>
            {copy.lead}
          </Reveal>
          <Reveal className="hero-actions" delay={400}>
            <Button to={ROUTES.contact} icon="arrow">
              {copy.quote}
            </Button>
            <Button href="#services" variant="ghost" onClick={scrollToServices}>
              {copy.explore}
            </Button>
          </Reveal>
          <Reveal className="trust" delay={500}>
            {copy.trust.map((point) => (
              <span key={point}>
                <Icon name="check" />
                {point}
              </span>
            ))}
          </Reveal>
        </div>

        <Reveal
          className="hero-visual"
          type="zoom"
          delay={250}
          onPointerMove={canTilt ? tilt : undefined}
          onPointerLeave={canTilt ? resetTilt : undefined}
        >
          <div className="hv-ring" aria-hidden="true" />
          <Bars animated className="hv-bars" />

          <div className="hv-card" ref={cardRef}>
            <div className="hv-head">
              <Logo variant="mark" height={46} className="hv-logo" decorative />
              <div>
                <strong>{copy.policy}</strong>
                <small>{copy.insurer}</small>
              </div>
              <span className="hv-status">{copy.active}</span>
            </div>
            <div className="hv-rows">
              {POLICY_ROWS.map((row, index) => (
                <div className="hv-row" key={row.icon}>
                  <span>
                    <Icon name={row.icon} />
                    {copy.rows[index].label}
                  </span>
                  <b>{copy.rows[index].value}</b>
                  <i style={{ '--w': row.fill, '--dl': row.delay }} />
                </div>
              ))}
            </div>
            <div className="hv-foot">
              <div>
                {copy.policyNo}
                <b>GAI-2026-0418</b>
              </div>
              <div>
                {copy.validUntil}
                <b>12 / 2027</b>
              </div>
            </div>
          </div>

          <div className="hv-chip chip-1 float">
            <span className="chip-ico ok">
              <Icon name="check" />
            </span>
            <div>
              <strong>{copy.approved[0]}</strong>
              <small>{copy.approved[1]}</small>
            </div>
          </div>
          <div className="hv-chip chip-2 float-alt">
            <span className="chip-ico">
              <Icon name="headset" />
            </span>
            <div>
              <strong>{copy.support[0]}</strong>
              <small>{copy.support[1]}</small>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
