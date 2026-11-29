import Button from '../components/ui/Button'
import PageHero from '../components/ui/PageHero'
import { ROUTES } from '../config/routes'
import { useCopy } from '../i18n/language'

const COPY = {
  ar: {
    title: 'الصفحة غير موجودة',
    text: 'عذرًا، الرابط الذي طلبته غير متوفر أو تم نقله.',
    home: 'العودة إلى الرئيسية',
  },
  en: {
    title: 'Page not found',
    text: 'Sorry, the link you requested is unavailable or has moved.',
    home: 'Back to Home',
  },
}

export default function NotFoundPage() {
  const copy = useCopy(COPY)

  return (
    <>
      <PageHero title={copy.title} description={copy.text} />
      <section className="section center">
        <Button to={ROUTES.home} icon="arrow">
          {copy.home}
        </Button>
      </section>
    </>
  )
}
