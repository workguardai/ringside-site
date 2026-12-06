// RingSide site settings: the one place to change contact details, links, prices and legal details.
// Anything still in [SQUARE BRACKETS] is treated as "not set": the placeholder stays visible on the
// page, and links that need it fall back to the contact section.
window.RINGSIDE_CONFIG = {
  // Contact email: used by the "Send an email" button, the email fallback of the form and the privacy page
  email: "ringsideads@gmail.com",
  // Booking page for the free 15-minute audit (e.g. a Calendly or Google Calendar link)
  calendarLink: "[CALENDAR_LINK]",
  // Shown as the headline of the Setup and Monthly cards in the Pricing section. Put an amount
  // here (e.g. "€390", "€290/month") when you want to publish fixed prices.
  setupPrice: "Fixed fee",
  monthlyPrice: "Monthly fee",
  // Phone number, shown as it should read on the page. The "Call" button only appears once this is set.
  phone: "+34 611 314 844",
  // WhatsApp number in international format, digits only (e.g. 34600111222). Used only for the
  // "WhatsApp (messages only)" button, never shown as a phone number. The WhatsApp button
  // only appears once this is set.
  whatsappNumber: "351925673825",
  // Where the contact form is sent: RingSide Scout's inbound endpoint. If empty, the form opens
  // the visitor's email app instead.
  inboundUrl: "https://scout.urawise.eu/api/inbound",
  // Headquarters: the one street address used on the site (hero, contact section, footer, privacy policy)
  location: "Plaça del Mercat 24, Barcelona",
  // GA4 measurement ID (own RingSide property)
  ga4Id: "G-V2EL07BWHQ",
  // Legal identification, shown in the footer and the privacy policy
  legal: {
    name: "Urawise",
    form: "sole trader",
    registeredIn: "Portugal",
    taxId: "NIF 335038131",
    // Shown in the privacy policy after the legal identification
    note: "The business was first registered in Portugal and its registration is being transferred to Spain; until then it trades under its Portuguese tax number."
  }
};
