// English versions of the API content, matched by key (product slug, sector icon, form id).
// Anything not listed here (e.g. a product added later in the database) keeps its Arabic text.

const SITE = {
  name: 'The Great Arabia Insurance Company',
  address: 'Head Office, Libya',
  hours: 'Sunday – Thursday | 8:00 AM – 3:00 PM',
}

// Same order as config/site.php → stats.
const STAT_LABELS = [
  'Years of experience',
  'Clients who trust us',
  'Branches & authorized agents',
  'Insurance products',
]

const PRODUCTS = {
  motor: {
    title: 'Motor Insurance',
    description:
      'Complete cover for your car, from compulsory third-party insurance to comprehensive cover against accidents, theft and fire.',
    benefits: [
      'Compulsory insurance (third-party liability)',
      'Comprehensive cover against all risks',
      'Theft and fire cover',
      'Fast inspection and prompt claim payment',
    ],
  },
  health: {
    title: 'Health Insurance',
    description:
      'Healthcare plans for individuals and families that give you peace of mind and cover your treatment costs.',
    benefits: [
      'Inpatient and outpatient treatment',
      'Hospital stays',
      'Medical tests and lab work',
      'A wide network of healthcare providers',
    ],
  },
  travel: {
    title: 'Travel Insurance',
    description: 'Travel with confidence, covered for emergency medical expenses, lost baggage and trip cancellation.',
    benefits: [
      'Emergency medical expenses',
      'Lost or delayed baggage',
      'Trip cancellation or delay',
      'Assistance throughout your trip',
    ],
  },
  'personal-accident': {
    title: 'Personal Accident',
    description: 'Financial compensation for injury or disability caused by accidents, at work or elsewhere.',
    benefits: ['Accidental death', 'Total or partial disability', 'Medical expenses', 'Round-the-clock cover'],
  },
  home: {
    title: 'Home Insurance',
    description: 'Protect your home and its contents against fire, theft and natural hazards at affordable premiums.',
    benefits: ['Building and contents', 'Fire, lightning and explosion', 'Theft and burglary', 'Water damage'],
  },
  life: {
    title: 'Life Insurance',
    description: "Plans that secure your family's future and give them financial security whatever happens.",
    benefits: [
      'Financial protection for your family',
      'Flexible savings plans',
      'Optional extra benefits',
      'Affordable premiums',
    ],
  },
  marine: {
    title: 'Marine Insurance',
    description: 'Cover for goods shipped by sea and air, and for ship hulls, against the many risks of transport.',
    benefits: ['Cargo insurance (imports and exports)', 'Hull and machinery', 'Marine liability'],
  },
  engineering: {
    title: 'Engineering Insurance',
    description:
      'Protection for construction projects, equipment and machinery, from construction through to operation.',
    benefits: ["Contractors' all risks", 'Erection all risks', 'Machinery and equipment breakdown'],
  },
  'fire-property': {
    title: 'Fire & Property',
    description: 'Insurance for buildings, factories, warehouses and their contents against fire and allied perils.',
    benefits: ['Fire and lightning', 'Explosion and natural hazards', 'Business interruption'],
  },
  liability: {
    title: 'Liability Insurance',
    description: 'Protect your business against legal claims for damage caused to third parties.',
    benefits: ['General third-party liability', 'Professional liability', "Employer's liability"],
  },
  'group-medical': {
    title: 'Group Medical Insurance',
    description: 'Employee healthcare plans that build loyalty and support a stable workplace.',
    benefits: ['Flexible plans for any company size', 'Cover for employees and their families', 'Fast claims handling'],
  },
  'inland-transit': {
    title: 'Inland Transit Insurance',
    description: 'Cover for goods transported by land between cities and countries against accidents and theft.',
    benefits: ['Road accidents', 'Theft and loss', 'Loading and unloading'],
  },
  'oil-energy': {
    title: 'Oil & Energy Insurance',
    description: 'Specialized insurance for the oil, gas and energy sector and its vital facilities.',
    benefits: ['Facilities and equipment', 'Drilling and production operations', 'Third-party liability'],
  },
  money: {
    title: 'Money Insurance',
    description: 'Cover for cash in transit and in safes, and against employee dishonesty.',
    benefits: ['Cash in transit', 'Cash in safes', 'Fidelity guarantee'],
  },
}

const SECTORS = {
  zap: { name: 'Oil & Gas' },
  hardhat: { name: 'Contracting & Construction' },
  ship: { name: 'Trade & Import' },
  building: { name: 'Industry' },
  truck: { name: 'Transport & Logistics' },
  wallet: { name: 'Banks & Financial Institutions' },
  heart: { name: 'Healthcare' },
  users: { name: 'Education & Services' },
}

const FORM_CATEGORIES = { claims: 'Claims', apply: 'Insurance Applications', general: 'General Forms' }

const FORMS = {
  1: {
    title: 'Motor Accident Notification Form',
    description: 'Fill in after an accident to report it and start the claim process.',
  },
  2: { title: 'Health Claim Form', description: 'To request reimbursement of covered treatment expenses.' },
  3: { title: 'Property Claim Form', description: 'To report fire, theft or other damage.' },
  4: {
    title: 'Motor Insurance Application',
    description: 'To issue a compulsory or comprehensive policy for your car.',
  },
  5: { title: 'Travel Insurance Application', description: 'To issue a travel insurance policy before your trip.' },
  6: { title: 'Marine (Cargo) Insurance Application', description: 'To insure imported or exported shipments.' },
  7: {
    title: 'Fire & Property Insurance Application',
    description: 'To insure buildings, facilities and their contents.',
  },
  8: {
    title: 'Group Medical Insurance Application',
    description: 'For companies that want health cover for their employees.',
  },
  9: { title: 'Customer Details Update Form', description: 'To update your contact and personal information.' },
  10: {
    title: 'Complaint or Suggestion Form',
    description: 'Share your feedback so we can keep improving our services.',
  },
}

const translate = (items, key, translations) => items.map((item) => ({ ...item, ...translations[item[key]] }))

/** Returns the content (API data or bundled fallback) with its English text swapped in. */
export function toEnglish(content) {
  return {
    site: {
      ...content.site,
      ...SITE,
      stats: content.site.stats.map((stat, index) => ({ ...stat, label: STAT_LABELS[index] ?? stat.label })),
    },
    products: {
      personal: translate(content.products.personal, 'slug', PRODUCTS),
      business: translate(content.products.business, 'slug', PRODUCTS),
    },
    sectors: translate(content.sectors, 'icon', SECTORS),
    forms: translate(content.forms, 'id', FORMS).map((form) => ({
      ...form,
      category_label: FORM_CATEGORIES[form.category] ?? form.category_label,
    })),
    formCategories: Object.fromEntries(
      Object.entries(content.formCategories).map(([key, label]) => [key, FORM_CATEGORIES[key] ?? label]),
    ),
  }
}
