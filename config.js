// Ringside site settings: the one place to change contact details, links, prices and legal details.
// Anything still in [SQUARE BRACKETS] is treated as "not set": the placeholder stays visible on the
// page, and links that need it fall back to the contact section.
window.RINGSIDE_CONFIG = {
  // Contact email: used by the "Send an email" button, the email fallback of the form and the privacy page
  email: "[CONTACT_EMAIL]",
  // Booking page for the free 15-minute audit (e.g. a Calendly or Google Calendar link)
  calendarLink: "[CALENDAR_LINK]",
  // Prices shown in the Pricing section, e.g. "€390" and "€290/month"
  setupPrice: "[SETUP_PRICE]",
  monthlyPrice: "[MONTHLY_PRICE]",
  // WhatsApp number in international format, digits only (e.g. 34600111222). The WhatsApp button
  // only appears once this is set.
  whatsappNumber: "[WHATSAPP NUMBER]",
  // Where the contact form is sent: Ringside Scout's inbound endpoint. If empty, the form opens
  // the visitor's email app instead.
  inboundUrl: "https://scout.urawise.eu/api/inbound",
  // Where Ringside is based, shown in the hero and the contact section
  location: "Plaça del Mercat 24, El Clot, Barcelona",
  // GA4 measurement ID (own Ringside property)
  ga4Id: "G-V2EL07BWHQ",
  // Legal identification, shown in the footer and the privacy policy
  legal: {
    name: "Urawise",
    form: "sole trader",
    taxId: "Portuguese NIF 335038131",
    address: "Avda. Francesc Botey 51, Sant Adrià de Besòs (Barcelona)",
    country: "Spain"
  }
};
