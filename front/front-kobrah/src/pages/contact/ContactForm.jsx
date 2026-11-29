import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import Button from '../../components/ui/Button'
import Reveal from '../../components/ui/Reveal'
import { MESSAGES } from '../../config/messages'
import { useContent } from '../../context/content'
import { useToast } from '../../context/toast'
import { PRODUCT_TYPE_LABELS } from '../../data/products'
import { useCopy, useLanguage } from '../../i18n/language'
import { api } from '../../services/api'
import { FIELDS, validateAll, validateField } from './validation'

const EMPTY = { name: '', phone: '', email: '', insurance_type: '', message: '' }

const COPY = {
  ar: {
    title: 'أرسل لنا رسالة',
    intro: 'املأ النموذج وسيتواصل معك أحد مستشارينا في أقرب وقت.',
    name: 'الاسم الكامل',
    namePlaceholder: 'اكتب اسمك الكامل',
    phone: 'رقم الهاتف',
    email: 'البريد الإلكتروني',
    type: 'نوع التأمين',
    typePlaceholder: 'اختر نوع التأمين',
    general: 'استفسار عام',
    message: 'رسالتك',
    messagePlaceholder: 'كيف يمكننا مساعدتك؟',
    required: 'الحقول المشار إليها بـ * مطلوبة',
    send: 'إرسال الرسالة',
    invalid: 'يرجى مراجعة هذا الحقل',
  },
  en: {
    title: 'Send us a message',
    intro: 'Fill in the form and one of our advisors will contact you shortly.',
    name: 'Full name',
    namePlaceholder: 'Enter your full name',
    phone: 'Phone number',
    email: 'Email',
    type: 'Insurance type',
    typePlaceholder: 'Choose an insurance type',
    general: 'General inquiry',
    message: 'Your message',
    messagePlaceholder: 'How can we help you?',
    required: 'Fields marked with * are required',
    send: 'Send Message',
    invalid: 'Please check this field',
  },
}

function Field({ name, label, required, error, full, children }) {
  return (
    <div className={['field', full && 'full', error && 'has-error'].filter(Boolean).join(' ')}>
      <label htmlFor={`f-${name}`}>
        {label} {required && <span>*</span>}
      </label>
      {children}
      <small className="err" id={`f-${name}-err`}>
        {error}
      </small>
    </div>
  )
}

export default function ContactForm() {
  const { products } = useContent()
  const toast = useToast()
  const { lang } = useLanguage()
  const copy = useCopy(COPY)
  const messages = useCopy(MESSAGES)
  const location = useLocation()
  const preselected = location.state?.insuranceType ?? ''

  const [values, setValues] = useState({ ...EMPTY, insurance_type: preselected })
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)

  // Coming from a product's "request this cover" button: the type is pre-selected, so jump straight to the name field.
  useEffect(() => {
    if (!preselected) return
    const timer = setTimeout(() => document.getElementById('f-name')?.focus({ preventScroll: true }), 500)
    return () => clearTimeout(timer)
  }, [preselected])

  const setFieldError = (name, error) => setErrors((prev) => ({ ...prev, [name]: error }))

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setFieldError(name, validateField(name, value, lang))
  }

  const handleBlur = (event) => {
    const { name, value } = event.target
    if (value) setFieldError(name, validateField(name, value, lang))
  }

  const focusFirstError = (form, fieldErrors) => {
    const first = FIELDS.find((name) => fieldErrors[name])
    if (first) form.elements[first]?.focus()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget

    const clientErrors = validateAll(values, lang)
    setErrors(clientErrors)
    if (Object.keys(clientErrors).length) {
      focusFirstError(form, clientErrors)
      toast(messages.checkFields, 'error')
      return
    }

    setSending(true)
    try {
      await api.sendContactMessage(values)
      setValues(EMPTY)
      setErrors({})
      toast(messages.messageSent, 'success')
    } catch (error) {
      if (error.status === 422) {
        // The API answers in Arabic; in English show our own wording for the same rule.
        const serverErrors = Object.fromEntries(
          Object.entries(error.errors).map(([name, list]) => [
            name,
            lang === 'ar' ? list[0] : (validateField(name, values[name], lang) ?? copy.invalid),
          ]),
        )
        setErrors(serverErrors)
        focusFirstError(form, serverErrors)
        toast(messages.checkFields, 'error')
      } else {
        toast(messages.errors[error.code] ?? messages.errors.generic, 'error')
      }
    } finally {
      setSending(false)
    }
  }

  const inputProps = (name) => ({
    id: `f-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `f-${name}-err` : undefined,
  })

  return (
    <Reveal as="form" className="form-card" type="left" noValidate onSubmit={handleSubmit}>
      <h2>{copy.title}</h2>
      <p>{copy.intro}</p>

      <div className="form-grid">
        <Field name="name" label={copy.name} required error={errors.name}>
          <input {...inputProps('name')} autoComplete="name" placeholder={copy.namePlaceholder} />
        </Field>

        <Field name="phone" label={copy.phone} required error={errors.phone}>
          <input {...inputProps('phone')} type="tel" dir="ltr" autoComplete="tel" placeholder="+218 9X XXX XXXX" />
        </Field>

        <Field name="email" label={copy.email} error={errors.email}>
          <input {...inputProps('email')} type="email" dir="ltr" autoComplete="email" placeholder="name@example.com" />
        </Field>

        <Field name="insurance_type" label={copy.type} required error={errors.insurance_type}>
          <select {...inputProps('insurance_type')}>
            <option value="">{copy.typePlaceholder}</option>
            {Object.entries(PRODUCT_TYPE_LABELS[lang]).map(([type, label]) => (
              <optgroup key={type} label={label}>
                {products[type].map((product) => (
                  <option key={product.slug}>{product.title}</option>
                ))}
              </optgroup>
            ))}
            <option>{copy.general}</option>
          </select>
        </Field>

        <Field name="message" label={copy.message} required full error={errors.message}>
          <textarea {...inputProps('message')} placeholder={copy.messagePlaceholder} />
        </Field>

        <div className="form-submit">
          <small>{copy.required}</small>
          <Button type="submit" icon="send" loading={sending} disabled={sending}>
            {copy.send}
          </Button>
        </div>
      </div>
    </Reveal>
  )
}
