// Short UI notices shown in toasts.
export const MESSAGES = {
  ar: {
    formFileMissing: 'ملف هذا النموذج غير متوفر حاليًا، يرجى التواصل معنا للحصول عليه',
    checkFields: 'يرجى مراجعة الحقول المطلوبة',
    messageSent: 'تم إرسال رسالتك بنجاح، سنتواصل معك قريبًا',
    errors: {
      network: 'تعذّر الاتصال بالخادم، يرجى المحاولة لاحقًا',
      tooMany: 'لقد أرسلت عدة طلبات متتالية، يرجى المحاولة بعد دقيقة',
      generic: 'حدث خطأ غير متوقع، يرجى المحاولة لاحقًا',
    },
  },
  en: {
    formFileMissing: 'This form is not available for download yet. Please contact us to get a copy.',
    checkFields: 'Please review the required fields.',
    messageSent: 'Your message has been sent. We will get back to you soon.',
    errors: {
      network: 'We could not reach the server. Please try again later.',
      tooMany: 'You have sent several requests in a row. Please try again in a minute.',
      generic: 'Something went wrong. Please try again later.',
    },
  },
}
