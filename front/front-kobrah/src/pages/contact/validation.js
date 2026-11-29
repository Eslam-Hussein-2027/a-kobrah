// Client-side rules for the contact form — mirror StoreContactMessageRequest on the backend.
const RULES = {
  name: {
    test: (v) => v.trim().length >= 3,
    message: { ar: 'يرجى إدخال الاسم الكامل', en: 'Please enter your full name' },
  },
  phone: {
    test: (v) => /^\+?[\d\s-]{9,16}$/.test(v.trim()),
    message: { ar: 'يرجى إدخال رقم هاتف صحيح', en: 'Please enter a valid phone number' },
  },
  email: {
    test: (v) => !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    message: { ar: 'صيغة البريد الإلكتروني غير صحيحة', en: 'Please enter a valid email address' },
  },
  insurance_type: {
    test: (v) => Boolean(v),
    message: { ar: 'يرجى اختيار نوع التأمين', en: 'Please choose an insurance type' },
  },
  message: {
    test: (v) => v.trim().length >= 10,
    message: { ar: 'يرجى كتابة رسالة لا تقل عن 10 أحرف', en: 'Please write a message of at least 10 characters' },
  },
}

export const FIELDS = Object.keys(RULES)

/** Returns the error message for a field (in `lang`), or null when the value is valid or the field unknown. */
export function validateField(name, value, lang = 'ar') {
  const rule = RULES[name]
  return !rule || rule.test(value ?? '') ? null : rule.message[lang]
}

/** Returns `{ field: message }` for every invalid field. */
export function validateAll(values, lang = 'ar') {
  return Object.fromEntries(
    FIELDS.map((name) => [name, validateField(name, values[name], lang)]).filter(([, error]) => error),
  )
}
