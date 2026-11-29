import Bars from '../../components/ui/Bars'
import Button from '../../components/ui/Button'
import CheckList from '../../components/ui/CheckList'
import Icon from '../../components/ui/Icon'
import Logo from '../../components/ui/Logo'
import Reveal from '../../components/ui/Reveal'
import { ROUTES } from '../../config/routes'
import { useCopy } from '../../i18n/language'
import './AboutPreview.css'

const COPY = {
  ar: {
    protection: ['حماية شاملة', 'للأفراد والشركات'],
    expertise: ['خبرة وكفاءة', 'فريق متخصص'],
    kicker: 'من نحن',
    title: 'شريكك الموثوق في',
    highlight: 'عالم التأمين',
    lead: 'العربية الكبرى للتأمين المساهمة شركة ليبية متخصصة في تقديم خدمات التأمين بمختلف فروعه، نعمل وفق أعلى المعايير المهنية لنقدّم لعملائنا حلولًا موثوقة تحمي ممتلكاتهم وتضمن استقرار أعمالهم.',
    points: ['حلول مصمّمة حسب احتياجك', 'إجراءات مطالبات مبسّطة', 'أقساط تنافسية ومرنة', 'فريق متخصص ذو خبرة'],
    more: 'اقرأ المزيد عنّا',
  },
  en: {
    protection: ['Comprehensive protection', 'For individuals and businesses'],
    expertise: ['Expertise and efficiency', 'A specialist team'],
    kicker: 'About Us',
    title: 'Your trusted partner in',
    highlight: 'the world of insurance',
    lead: 'The Great Arabia Insurance Company is a Libyan company specialized in all lines of insurance. We work to the highest professional standards to give our clients reliable solutions that protect their property and keep their businesses stable.',
    points: [
      'Solutions tailored to your needs',
      'Simplified claims procedures',
      'Competitive, flexible premiums',
      'An experienced specialist team',
    ],
    more: 'Read more about us',
  },
}

export default function AboutPreview() {
  const copy = useCopy(COPY)

  return (
    <section className="section">
      <div className="container split">
        <Reveal className="about-visual" type="right">
          <div className="av-main">
            <Bars white animated />
            <Logo variant="full" height="clamp(150px, 24vw, 250px)" white />
          </div>
          <div className="av-card av-card-1 float">
            <span className="chip-ico">
              <Icon name="shield" />
            </span>
            <div>
              <strong>{copy.protection[0]}</strong>
              <small>{copy.protection[1]}</small>
            </div>
          </div>
          <div className="av-card av-card-2 float-alt">
            <span className="chip-ico ok">
              <Icon name="award" />
            </span>
            <div>
              <strong>{copy.expertise[0]}</strong>
              <small>{copy.expertise[1]}</small>
            </div>
          </div>
        </Reveal>

        <Reveal type="left">
          <span className="kicker">{copy.kicker}</span>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>
            {copy.title} <span className="grad-text">{copy.highlight}</span>
          </h2>
          <p className="lead">{copy.lead}</p>
          <CheckList items={copy.points} columns={2} />
          <Button to={ROUTES.about} icon="arrow">
            {copy.more}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
