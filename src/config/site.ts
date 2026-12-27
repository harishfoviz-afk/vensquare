/**
 * Centralized brand & inquiry configuration.
 * Update the WhatsApp number and email before publishing publicly.
 */
export const SITE_CONFIG = {
  brandName: 'Ven² Innovations',
  brandSubtitle: 'Web, Dashboard & PWA Studio',
  whatsappNumber: '919573718787',
  displayPhone: '+91 95737 18787',
  email: 'labs@vensquare.in',
  location: 'Hyderabad, India',
  availability: 'Available for Q1 2027 Builds',
  /** Tawk.to live chat embed URL (same widget pattern used on Foviz). Replace to route to a separate inbox. */
  tawkToEmbedUrl: 'https://embed.tawk.to/6a7fc0d25981892f72ddd1b7/1k01jnupa',
};

export function buildInquiryWhatsAppUrl(projectName?: string): string {
  const message = projectName
    ? `Hi Ven² Innovations! I saw "${projectName}" in your portfolio and would like to discuss building something similar.`
    : `Hi Ven² Innovations! I reviewed your portfolio and would like to discuss a website, dashboard, or PWA project.`;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
