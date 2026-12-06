# RingSide: one-page site

Static HTML/CSS/JS with no build step, no database and no secrets. Deployed on Vercel (project `ringside-site`) at https://ringside.urawise.eu/. Pushing `main` deploys; other branches get a preview URL.

| File | What it is |
| --- | --- |
| `index.html` | The page (English only): offer, channels (Google, Meta, Microsoft, ChatGPT ads, SEO), how it works, examples, pricing, contact form |
| `privacy.html` | Privacy policy, served at `/privacy` (draft, to be reviewed by a gestor) |
| `config.js` | **Your settings**: contact email, calendar link, prices, WhatsApp, form endpoint, location, GA4 ID, legal details |
| `site.js` | Fills values from `config.js` into both pages (prices, email, legal details, year) |
| `main.js` | Booking/email/WhatsApp links, the contact form (sent to RingSide Scout, email fallback, spam field), GA4 after consent |
| `styles.css` | Dark theme: near-black, lime accent, 1px lines |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `og-image.png` | Icons and social preview image |
| `robots.txt`, `sitemap.xml`, `vercel.json` | SEO and hosting |
| `_assets-src/` | Source files used to render the PNGs (not deployed) |

## Run locally

```bash
python3 -m http.server 4173 --directory ringside-site
```

Then open http://localhost:4173. Locally `/privacy` is `/privacy.html`; Vercel serves both.

The contact form only works from `ringside.urawise.eu`: RingSide Scout accepts posts from that origin only. On localhost and on Vercel preview URLs it shows "could not be sent" with the email fallback.

## Placeholders to fill in (all in `config.js`)

While a value is still in [brackets], it shows as-is on the page and links that need it fall back to the contact form.

1. `calendarLink` → `[CALENDAR_LINK]`: every "Book a free audit" button and the top banner

Already set: `email` (ringsideads@gmail.com: "Send an email" button, form fallback, privacy page), `phone` (+34 611 314 844: "Call" button), `whatsappNumber` (+351 925 673 825: "WhatsApp (messages only)" button only, never shown as a phone number), and `setupPrice` / `monthlyPrice` as "Fixed fee" / "Monthly fee", quoted after the free audit. Put amounts there if you want to publish prices.

`location` in `config.js` (Plaça del Mercat 24, Barcelona) is the headquarters and the only street address on the site (hero, contact section, footer, privacy page). `legal` in `config.js` holds the Portuguese sole-trader registration and a note that it is being transferred to Spain; update both once the transfer is done. The privacy policy itself still needs a gestor's review.

## Analytics

GA4 `G-V2EL07BWHQ` loads only after Accept (consent mode v2, basic). Events: `cta_review_click` (booking buttons, with `location`), `contact_email`, `contact_phone`, `contact_whatsapp`, `cta_demo_click` (Scout demo link), `generate_lead` (form). In GA4, set Admin → Data retention to 14 months to match the privacy policy.

## Form interests

RingSide Scout accepts only `ads`, `website`, `ai` and `scout` as form interests. The labels on the page can change freely ("Ads (Google, Meta, ChatGPT and more)", "Website or SEO"), but a new value needs a matching change in Scout's `lib/inbound.ts` first, or the form returns an error.
