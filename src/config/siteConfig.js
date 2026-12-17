export const siteConfig = {
  brandName: 'MAYUR HARDWARE',
  shortName: 'Mayur Hardware',
  tagline: 'Quality Hardware. Reliable Security.',
  // Update this single number (with country code, no '+' or spaces) when the business WhatsApp number is ready.
  whatsappNumber: '910000000000',
  phonePlaceholder: '+91 00000 00000 (Placeholder)',
  emailPlaceholder: 'enquiry@mayurhardware.example',
  addressPlaceholder: 'Business Address Placeholder — City, State, PIN',
  mapsPlaceholderNote: 'Google Maps Location Placeholder (Embed business coordinates when finalized)',
  copyrightYear: new Date().getFullYear(),
};

/**
 * Generates a WhatsApp deep-link with a pre-filled product or general enquiry message.
 */
export function buildWhatsAppUrl(product = null, customMessage = '') {
  const baseUrl = `https://wa.me/${siteConfig.whatsappNumber}`;

  if (customMessage) {
    return `${baseUrl}?text=${encodeURIComponent(customMessage)}`;
  }

  if (product) {
    const codePart = product.code ? `, Product Code: ${product.code}` : '';
    const sizePart = product.size ? `, Size: ${product.size}` : '';
    const message = `Hello Mayur Hardware, I am interested in ${product.name}${codePart}${sizePart}. Please share more details.`;
    return `${baseUrl}?text=${encodeURIComponent(message)}`;
  }

  const defaultMsg =
    'Hello Mayur Hardware, I would like to enquire about your padlock and security hardware products. Please share more details.';
  return `${baseUrl}?text=${encodeURIComponent(defaultMsg)}`;
}
