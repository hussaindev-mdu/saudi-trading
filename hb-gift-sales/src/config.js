export const config = {
  companyName: 'Badr Abdullah Habibullah for Trading',
  legalName: 'Supply & Printing of Corporate & Promotional Gift Items',
  // Specific techniques (silk screen, embroidery, UV, laser marking, indoor & outdoor printing)
  // are pending client confirmation — see brandingTechniquesPendingConfirmation in data/content.js.
  services: 'Custom logo branding on corporate and promotional gifts',
  commercialRegistration: '4030492042',
  vatNumber: '311468323300003',
  email: 'hasan@hbgiftsales.com',
  // Shown on the site as a second way to reach the team.
  altEmail: 'hbgiftsales@gmail.com',
  phone: '+966 55 992 7064',
  whatsapp: '+966 55 992 7064',
  catalogUrl: 'https://thegiftscatalog.com/saudi-gifts-27/',
  // Formspree form ID (the part after /f/ in https://formspree.io/f/xxxxxxxx).
  // Quote requests are emailed to the address the Formspree form is set up with.
  // Leave empty to fall back to "prepare request → send by email / WhatsApp".
  // `?.` lets Node import this file too (scripts/seo-build.mjs reads company details via data/seo.js).
  formspreeId: import.meta.env?.VITE_FORMSPREE_ID || 'xnpvqalq',
}
