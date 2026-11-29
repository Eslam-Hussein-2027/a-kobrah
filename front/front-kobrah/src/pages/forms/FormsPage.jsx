import { useState } from 'react'
import Button from '../../components/ui/Button'
import Icon from '../../components/ui/Icon'
import PageHero from '../../components/ui/PageHero'
import Reveal from '../../components/ui/Reveal'
import { ROUTES } from '../../config/routes'
import { useContent } from '../../context/content'
import { useCopy } from '../../i18n/language'
import FormItem from './FormItem'
import './FormsPage.css'

const ALL = 'all'

const COPY = {
  ar: {
    heroTitle: 'النماذج',
    heroText: 'حمّل نماذج طلبات التأمين والمطالبات بسهولة، واملأها وسلّمها لأقرب فرع.',
    all: 'الكل',
    search: 'ابحث عن نموذج...',
    searchLabel: 'ابحث عن نموذج',
    categories: 'تصنيف النماذج',
    empty: ['لا توجد نماذج مطابقة لبحثك', 'جرّب كلمة أخرى أو اختر تصنيفًا مختلفًا.'],
    help: ['هل تحتاج مساعدة في تعبئة النماذج؟', 'فريق خدمة العملاء جاهز لمساعدتك في اختيار النموذج الصحيح وتعبئته.'],
    contact: 'تواصل معنا',
  },
  en: {
    heroTitle: 'Forms',
    heroText: 'Download insurance application and claim forms, fill them in and hand them in at your nearest branch.',
    all: 'All',
    search: 'Search for a form...',
    searchLabel: 'Search for a form',
    categories: 'Form categories',
    empty: ['No forms match your search', 'Try another word or choose a different category.'],
    help: [
      'Need help filling in the forms?',
      'Our customer service team is ready to help you choose the right form and fill it in.',
    ],
    contact: 'Contact Us',
  },
}

export default function FormsPage() {
  const { forms, formCategories } = useContent()
  const copy = useCopy(COPY)
  const [category, setCategory] = useState(ALL)
  const [query, setQuery] = useState('')

  const chips = [
    { key: ALL, label: copy.all, count: forms.length },
    ...Object.entries(formCategories).map(([key, label]) => ({
      key,
      label,
      count: forms.filter((form) => form.category === key).length,
    })),
  ]

  const term = query.trim().toLowerCase()
  const matches = (form) =>
    (category === ALL || form.category === category) &&
    (!term || `${form.category_label} ${form.title} ${form.description}`.toLowerCase().includes(term))
  const visibleCount = forms.filter(matches).length

  return (
    <>
      <PageHero title={copy.heroTitle} description={copy.heroText} />
      <section className="section">
        <div className="container">
          <Reveal className="forms-toolbar">
            <label className="search">
              <Icon name="search" />
              <input
                type="search"
                placeholder={copy.search}
                aria-label={copy.searchLabel}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
            <div className="chips" role="group" aria-label={copy.categories}>
              {chips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  className={category === chip.key ? 'chip is-active' : 'chip'}
                  aria-pressed={category === chip.key}
                  onClick={() => setCategory(chip.key)}
                >
                  {chip.label}
                  <b>{chip.count}</b>
                </button>
              ))}
            </div>
          </Reveal>

          {/* Items stay mounted (just hidden) so filtering doesn't replay their entrance animation. */}
          <div className="forms-grid">
            {forms.map((form, index) => (
              <FormItem key={form.id} form={form} delay={(index % 2) * 90} hidden={!matches(form)} />
            ))}
          </div>

          {visibleCount === 0 && (
            <div className="empty">
              <Icon name="search" />
              <strong>{copy.empty[0]}</strong>
              <span>{copy.empty[1]}</span>
            </div>
          )}

          <Reveal className="help-box">
            <span className="chip-ico">
              <Icon name="headset" />
            </span>
            <div>
              <h3>{copy.help[0]}</h3>
              <p>{copy.help[1]}</p>
            </div>
            <Button to={ROUTES.contact} icon="arrow">
              {copy.contact}
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  )
}
