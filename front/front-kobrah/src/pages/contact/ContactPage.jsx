import PageHero from '../../components/ui/PageHero'
import { useCopy } from '../../i18n/language'
import ContactForm from './ContactForm'
import ContactInfo from './ContactInfo'
import MapCard from './MapCard'
import './ContactPage.css'

const COPY = {
  ar: { title: 'اتصل بنا', text: 'يسعدنا تواصلك معنا؛ فريقنا جاهز للإجابة عن استفساراتك وتقديم المشورة.' },
  en: {
    title: 'Contact Us',
    text: "We're happy to hear from you. Our team is ready to answer your questions and give you advice.",
  },
}

export default function ContactPage() {
  const copy = useCopy(COPY)

  return (
    <>
      <PageHero title={copy.title} description={copy.text} />
      <section className="section">
        <div className="container contact-grid">
          <ContactInfo />
          <ContactForm />
        </div>
      </section>
      <section className="section pt-0">
        <div className="container">
          <MapCard />
        </div>
      </section>
    </>
  )
}
