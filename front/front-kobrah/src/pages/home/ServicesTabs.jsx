import { useState } from 'react'
import ProductGrid from '../../components/products/ProductGrid'
import Button from '../../components/ui/Button'
import Icon from '../../components/ui/Icon'
import Reveal from '../../components/ui/Reveal'
import SectionHead from '../../components/ui/SectionHead'
import { ROUTES } from '../../config/routes'
import { useContent } from '../../context/content'
import useSlidingIndicator from '../../hooks/useSlidingIndicator'
import { useCopy, useLanguage } from '../../i18n/language'
import './ServicesTabs.css'

const TABS = [
  { key: 'personal', icon: 'user' },
  { key: 'business', icon: 'briefcase' },
]

const COPY = {
  ar: {
    kicker: 'خدماتنا',
    title: 'حلول تأمينية',
    highlight: 'لكل احتياج',
    lead: 'اختر من بين مجموعة واسعة من المنتجات التأمينية المصمّمة لتمنحك الطمأنينة.',
    tabs: { personal: 'تأمين الأفراد', business: 'تأمين الشركات' },
    all: 'عرض جميع الخدمات',
  },
  en: {
    kicker: 'Our Services',
    title: 'Insurance solutions',
    highlight: 'for every need',
    lead: 'Choose from a wide range of insurance products designed to give you peace of mind.',
    tabs: { personal: 'Personal Insurance', business: 'Business Insurance' },
    all: 'View all services',
  },
}

const PREVIEW_COUNT = 4

/** Personal / business product preview with a sliding tab indicator. */
export default function ServicesTabs() {
  const { products } = useContent()
  const { lang } = useLanguage()
  const copy = useCopy(COPY)
  const [active, setActive] = useState(TABS[0].key)
  const { containerRef, indicatorRef } = useSlidingIndicator('button.is-active', { watch: `${active}|${lang}` })

  return (
    <section className="section section-white" id="services">
      <div className="container">
        <SectionHead kicker={copy.kicker} title={copy.title} highlight={copy.highlight} lead={copy.lead} />

        <div className="tabs-wrap">
          <Reveal>
            <div className="tabs-list" role="tablist" ref={containerRef}>
              <span className="tab-ind" ref={indicatorRef} aria-hidden="true" />
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  id={`tab-${tab.key}`}
                  className={active === tab.key ? 'is-active' : undefined}
                  aria-selected={active === tab.key}
                  aria-controls={`panel-${tab.key}`}
                  onClick={() => setActive(tab.key)}
                >
                  <Icon name={tab.icon} />
                  {copy.tabs[tab.key]}
                </button>
              ))}
            </div>
          </Reveal>

          {TABS.map((tab) => (
            <div
              key={tab.key}
              id={`panel-${tab.key}`}
              role="tabpanel"
              aria-labelledby={`tab-${tab.key}`}
              hidden={active !== tab.key}
            >
              <ProductGrid products={products[tab.key].slice(0, PREVIEW_COUNT)} columns={4} />
            </div>
          ))}

          <div className="mt-40">
            <Button to={ROUTES[active]} variant="ghost" icon="arrow">
              {copy.all}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
