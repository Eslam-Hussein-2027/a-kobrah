export const BRAND = { ar: 'العربية الكبرى للتأمين المساهمة', en: 'The Great Arabia Insurance Company' }

export const ROUTES = {
  home: '/',
  about: '/about',
  personal: '/personal',
  business: '/business',
  forms: '/forms',
  contact: '/contact',
}

// Main navigation (header, mobile drawer, footer quick links).
export const NAV_LINKS = [
  { to: ROUTES.home, label: { ar: 'الرئيسية', en: 'Home' }, icon: 'home' },
  { to: ROUTES.about, label: { ar: 'من نحن', en: 'About Us' }, icon: 'info' },
  { to: ROUTES.personal, label: { ar: 'تأمين الأفراد', en: 'Personal Insurance' }, icon: 'user' },
  { to: ROUTES.business, label: { ar: 'تأمين الشركات', en: 'Business Insurance' }, icon: 'briefcase' },
  { to: ROUTES.forms, label: { ar: 'النماذج', en: 'Forms' }, icon: 'file' },
  { to: ROUTES.contact, label: { ar: 'اتصل بنا', en: 'Contact Us' }, icon: 'phone' },
]

export function pageTitle(pathname, lang = 'ar') {
  const link = NAV_LINKS.find((item) => item.to === pathname)
  return !link || link.to === ROUTES.home ? BRAND[lang] : `${link.label[lang]} | ${BRAND[lang]}`
}
