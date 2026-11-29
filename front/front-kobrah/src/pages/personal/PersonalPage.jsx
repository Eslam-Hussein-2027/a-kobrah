import ProductGrid from '../../components/products/ProductGrid'
import PageHero from '../../components/ui/PageHero'
import SectionHead from '../../components/ui/SectionHead'
import { useContent } from '../../context/content'
import { useCopy } from '../../i18n/language'

const COPY = {
  ar: {
    heroTitle: 'تأمين الأفراد',
    heroText: 'حلول تأمينية مصمّمة لحمايتك أنت وعائلتك وممتلكاتك في كل مراحل حياتك.',
    head: {
      kicker: 'منتجات الأفراد',
      title: 'اختر التغطية',
      highlight: 'المناسبة لك',
      lead: 'منتجات مرنة بأقساط مناسبة، مع خدمة سريعة عند الحاجة.',
    },
  },
  en: {
    heroTitle: 'Personal Insurance',
    heroText: 'Insurance solutions designed to protect you, your family and your property at every stage of life.',
    head: {
      kicker: 'Personal Products',
      title: 'Choose the cover',
      highlight: 'that suits you',
      lead: 'Flexible products at affordable premiums, with fast service when you need it.',
    },
  },
}

export default function PersonalPage() {
  const { products } = useContent()
  const copy = useCopy(COPY)

  return (
    <>
      <PageHero title={copy.heroTitle} description={copy.heroText} />
      <section className="section">
        <div className="container">
          <SectionHead {...copy.head} />
          <ProductGrid products={products.personal} columns={3} variant="full" />
        </div>
      </section>
    </>
  )
}
