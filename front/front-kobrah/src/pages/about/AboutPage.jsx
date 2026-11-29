import Button from '../../components/ui/Button'
import Icon from '../../components/ui/Icon'
import Logo from '../../components/ui/Logo'
import PageHero from '../../components/ui/PageHero'
import Reveal from '../../components/ui/Reveal'
import SectionHead from '../../components/ui/SectionHead'
import { ROUTES } from '../../config/routes'
import { useCopy } from '../../i18n/language'
import './AboutPage.css'

// Icons for COPY.*.lines, .identity and .principles (same order).
const LINE_ICONS = ['user', 'briefcase', 'ship', 'hardhat']
const IDENTITY_ICONS = ['eye', 'target', 'gem']
const PRINCIPLE_ICONS = ['shield', 'eye', 'clipboard', 'zap']

const COPY = {
  ar: {
    heroTitle: 'من نحن',
    heroText: 'تعرّف على العربية الكبرى للتأمين، رؤيتنا ورسالتنا والقيم التي نعمل بها.',
    kicker: 'قصتنا',
    title: 'العربية الكبرى',
    highlight: 'للتأمين المساهمة',
    lead: 'العربية الكبرى للتأمين المساهمة شركة ليبية متخصصة في تقديم خدمات التأمين بمختلف فروعه للأفراد والشركات. نعمل وفق أعلى المعايير المهنية وبما يتوافق مع التشريعات المنظمة لقطاع التأمين في ليبيا.',
    story:
      'نؤمن بأن التأمين ليس مجرد وثيقة، بل وعدٌ بالوقوف إلى جانب عملائنا في أصعب اللحظات؛ لذلك نحرص على سرعة الاستجابة، وعدالة التعويض، ووضوح الشروط، ونسعى باستمرار لتطوير منتجاتنا وخدماتنا بما يواكب احتياجات السوق الليبي.',
    contact: 'تواصل معنا',
    lines: [
      { title: 'تأمين الأفراد', text: 'حماية لك ولعائلتك' },
      { title: 'تأمين الشركات', text: 'استمرارية لأعمالك' },
      { title: 'التأمين البحري', text: 'أمان لبضائعك' },
      { title: 'التأمين الهندسي', text: 'حماية لمشاريعك' },
    ],
    identityHead: { kicker: 'هويتنا', title: 'رؤيتنا ورسالتنا', highlight: 'وقيمنا' },
    identity: [
      {
        title: 'رؤيتنا',
        text: 'أن نكون الخيار الأول للتأمين في ليبيا، ونموذجًا يُحتذى به في الجودة والموثوقية والابتكار.',
      },
      {
        title: 'رسالتنا',
        text: 'تقديم حلول تأمينية متكاملة ومبتكرة تلبي احتياجات عملائنا، من خلال فريق محترف وخدمة متميزة وتعويضات عادلة وسريعة.',
      },
      { title: 'قيمنا', text: 'النزاهة والشفافية، والالتزام بالوعود، والتميز في الخدمة، والعمل بروح الفريق الواحد.' },
    ],
    principlesHead: { kicker: 'ما نلتزم به', title: 'مبادئ', highlight: 'نعمل بها كل يوم' },
    principles: [
      { title: 'النزاهة', text: 'نتعامل بأمانة ومسؤولية' },
      { title: 'الشفافية', text: 'وضوح في الشروط والإجراءات' },
      { title: 'الالتزام', text: 'نفي بوعودنا لعملائنا' },
      { title: 'التطوير', text: 'نطوّر خدماتنا باستمرار' },
    ],
  },
  en: {
    heroTitle: 'About Us',
    heroText: 'Get to know The Great Arabia Insurance Company: our vision, our mission and the values we work by.',
    kicker: 'Our Story',
    title: 'The Great Arabia',
    highlight: 'Insurance Company',
    lead: 'The Great Arabia Insurance Company is a Libyan company specialized in all lines of insurance for individuals and businesses. We work to the highest professional standards and in line with the laws that regulate the insurance sector in Libya.',
    story:
      'We believe insurance is more than a policy: it is a promise to stand by our clients in their hardest moments. That is why we focus on fast response, fair compensation and clear terms, and keep developing our products and services to meet the needs of the Libyan market.',
    contact: 'Contact Us',
    lines: [
      { title: 'Personal Insurance', text: 'Protection for you and your family' },
      { title: 'Business Insurance', text: 'Continuity for your business' },
      { title: 'Marine Insurance', text: 'Security for your goods' },
      { title: 'Engineering Insurance', text: 'Protection for your projects' },
    ],
    identityHead: { kicker: 'Who We Are', title: 'Our vision, mission', highlight: 'and values' },
    identity: [
      {
        title: 'Our Vision',
        text: 'To be the first choice for insurance in Libya, and a model of quality, reliability and innovation.',
      },
      {
        title: 'Our Mission',
        text: "To provide comprehensive, innovative insurance solutions that meet our clients' needs, through a professional team, outstanding service and fair, fast compensation.",
      },
      {
        title: 'Our Values',
        text: 'Integrity and transparency, keeping our promises, service excellence and working as one team.',
      },
    ],
    principlesHead: { kicker: 'Our Commitment', title: 'Principles', highlight: 'we live by every day' },
    principles: [
      { title: 'Integrity', text: 'We act with honesty and responsibility' },
      { title: 'Transparency', text: 'Clear terms and procedures' },
      { title: 'Commitment', text: 'We keep our promises to our clients' },
      { title: 'Development', text: 'We continuously improve our services' },
    ],
  },
}

export default function AboutPage() {
  const copy = useCopy(COPY)

  return (
    <>
      <PageHero title={copy.heroTitle} description={copy.heroText} />

      <section className="section">
        <div className="container split">
          <Reveal type="right">
            <span className="kicker">{copy.kicker}</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)' }}>
              {copy.title} <span className="grad-text">{copy.highlight}</span>
            </h2>
            <p className="lead">{copy.lead}</p>
            <p>{copy.story}</p>
            <Button to={ROUTES.contact} icon="arrow">
              {copy.contact}
            </Button>
          </Reveal>

          <Reveal className="tiles" type="left">
            {copy.lines.map((item, index) => (
              <div className="tile" key={LINE_ICONS[index]}>
                <Icon name={LINE_ICONS[index]} />
                {item.title}
                <small>{item.text}</small>
              </div>
            ))}
            <div className="tiles-center">
              <Logo variant="mark" height={43} decorative />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <SectionHead {...copy.identityHead} />
          <div className="vmv">
            {copy.identity.map((item, index) => (
              <Reveal as="article" className="vmv-card" delay={index * 120} key={IDENTITY_ICONS[index]}>
                <div className="feature-icon">
                  <Icon name={IDENTITY_ICONS[index]} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead {...copy.principlesHead} />
          <div className="values">
            {copy.principles.map((item, index) => (
              <Reveal className="value" delay={index * 90} key={PRINCIPLE_ICONS[index]}>
                <Icon name={PRINCIPLE_ICONS[index]} />
                <div>
                  {item.title}
                  <small>{item.text}</small>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
