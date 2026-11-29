import ProductGrid from '../../components/products/ProductGrid'
import PageHero from '../../components/ui/PageHero'
import SectionHead from '../../components/ui/SectionHead'
import { useContent } from '../../context/content'
import { useCopy } from '../../i18n/language'
import SectorsMarquee from './SectorsMarquee'

const COPY = {
  ar: {
    heroTitle: 'تأمين الشركات',
    heroText: 'برامج تأمين متخصصة تحمي منشأتك وأصولك وتضمن استمرارية أعمالك.',
    head: {
      kicker: 'منتجات الشركات',
      title: 'حماية متكاملة',
      highlight: 'لأعمالك',
      lead: 'حلول مرنة تناسب المنشآت الصغيرة والمتوسطة والكبيرة في مختلف القطاعات.',
    },
  },
  en: {
    heroTitle: 'Business Insurance',
    heroText: 'Specialized insurance programs that protect your company and assets and keep your business running.',
    head: {
      kicker: 'Business Products',
      title: 'Complete protection',
      highlight: 'for your business',
      lead: 'Flexible solutions for small, medium and large companies across all sectors.',
    },
  },
}

export default function BusinessPage() {
  const { products } = useContent()
  const copy = useCopy(COPY)

  return (
    <>
      <PageHero title={copy.heroTitle} description={copy.heroText} />
      <section className="section">
        <div className="container">
          <SectionHead {...copy.head} />
          <ProductGrid products={products.business} columns={4} variant="full" />
        </div>
      </section>
      <SectorsMarquee />
    </>
  )
}
