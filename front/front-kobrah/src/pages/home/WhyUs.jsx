import Icon from '../../components/ui/Icon'
import Reveal from '../../components/ui/Reveal'
import SectionHead from '../../components/ui/SectionHead'
import { useCopy } from '../../i18n/language'
import './WhyUs.css'

const ICONS = ['zap', 'percent', 'shield', 'headset', 'eye', 'award']

// Same order as ICONS.
const COPY = {
  ar: {
    kicker: 'لماذا نحن',
    title: 'لماذا تختار',
    highlight: 'العربية الكبرى؟',
    lead: 'نلتزم بتقديم تجربة تأمين مختلفة تقوم على الثقة والوضوح وسرعة الاستجابة.',
    features: [
      { title: 'سرعة في صرف التعويضات', text: 'إجراءات مبسّطة ومعاينة سريعة تضمن حصولك على تعويضك في أقصر وقت ممكن.' },
      { title: 'أسعار تنافسية', text: 'أقساط مدروسة تناسب احتياجاتك وميزانيتك دون المساس بجودة التغطية.' },
      { title: 'تغطية شاملة', text: 'منتجات تأمينية متنوعة تغطي الأفراد والشركات في مختلف القطاعات.' },
      { title: 'خدمة عملاء متميزة', text: 'فريق جاهز للرد على استفساراتك ومرافقتك في كل خطوة.' },
      { title: 'شفافية ووضوح', text: 'شروط واضحة ووثائق مفهومة، بلا تفاصيل مخفية أو مفاجآت.' },
      { title: 'خبرة واحترافية', text: 'كوادر مؤهلة تمتلك خبرة واسعة في مجالات التأمين وإدارة المخاطر.' },
    ],
  },
  en: {
    kicker: 'Why Us',
    title: 'Why choose',
    highlight: 'Great Arabia?',
    lead: 'We are committed to a different insurance experience built on trust, clarity and quick response.',
    features: [
      {
        title: 'Fast claim payments',
        text: 'Simple procedures and quick inspections so you receive your compensation as soon as possible.',
      },
      {
        title: 'Competitive prices',
        text: 'Well-considered premiums that fit your needs and budget without compromising on cover.',
      },
      {
        title: 'Comprehensive cover',
        text: 'A diverse range of insurance products for individuals and businesses across all sectors.',
      },
      {
        title: 'Outstanding customer service',
        text: 'A team ready to answer your questions and support you every step of the way.',
      },
      {
        title: 'Transparency and clarity',
        text: 'Clear terms and understandable policies, with no hidden details or surprises.',
      },
      {
        title: 'Expertise and professionalism',
        text: 'Qualified staff with extensive experience in insurance and risk management.',
      },
    ],
  },
}

export default function WhyUs() {
  const copy = useCopy(COPY)

  return (
    <section className="section">
      <div className="container">
        <SectionHead kicker={copy.kicker} title={copy.title} highlight={copy.highlight} lead={copy.lead} />
        <div className="features">
          {copy.features.map((feature, index) => (
            <Reveal
              as="article"
              className="feature spot"
              data-n={String(index + 1).padStart(2, '0')}
              delay={(index % 3) * 90}
              key={ICONS[index]}
            >
              <div className="feature-icon">
                <Icon name={ICONS[index]} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
