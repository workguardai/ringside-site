(function () {
  var cfg = window.RINGSIDE_CONFIG || {};
  var isSet = window.RINGSIDE_IS_SET;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var SUBJECT = 'RingSide free ad audit';

  /* ---------- Contact links ---------- */
  var mailTo = isSet(cfg.email) ? cfg.email : '';

  // "Book a free audit": the calendar link once it is set, the contact form until then
  document.querySelectorAll('[data-review-link]').forEach(function (a) {
    if (isSet(cfg.calendarLink)) {
      a.href = cfg.calendarLink;
      if (/^https?:/.test(cfg.calendarLink)) { a.target = '_blank'; a.rel = 'noopener'; }
    } else {
      a.href = '#contact-form';
    }
  });
  document.querySelectorAll('[data-email-link]').forEach(function (a) {
    a.href = mailTo ? 'mailto:' + mailTo + '?subject=' + encodeURIComponent(SUBJECT) : '#contact-form';
  });
  // WhatsApp only appears once a number is set
  document.querySelectorAll('[data-whatsapp]').forEach(function (a) {
    if (!isSet(cfg.whatsappNumber)) { a.hidden = true; return; }
    a.href = 'https://wa.me/' + cfg.whatsappNumber.replace(/\D/g, '') + '?text=' + encodeURIComponent("Hi, I'd like a free ad audit from RingSide.");
    a.hidden = false;
  });
  // Call button only appears once a phone number is set
  document.querySelectorAll('[data-phone-link]').forEach(function (a) {
    if (!isSet(cfg.phone)) { a.hidden = true; return; }
    a.href = 'tel:+' + cfg.phone.replace(/\D/g, '');
    a.textContent = 'Call ' + cfg.phone;
    a.hidden = false;
  });

  /* ---------- Contact form: sent to RingSide Scout, email as the fallback ---------- */
  var form = document.getElementById('contact-form');
  var err = form.querySelector('.form-error:not([data-form-rate]):not([data-form-fail])');
  var rateErr = form.querySelector('[data-form-rate]');
  var failErr = form.querySelector('[data-form-fail]');
  var success = document.querySelector('[data-form-success]');
  var submit = form.querySelector('button[type="submit"]');
  var shownAt = Date.now();

  function values() {
    var d = new FormData(form);
    return {
      name: (d.get('name') || '').trim(),
      business: (d.get('business') || '').trim(),
      contact: (d.get('contact') || '').trim(),
      message: (d.get('message') || '').trim(),
      interests: d.getAll('interests'),
      hp: d.get('hp') || '',
      consent: form.querySelector('[name="consent"]').checked
    };
  }
  function interestLabels(list) {
    return list.map(function (v) {
      var el = form.querySelector('input[name="interests"][value="' + v + '"] + span');
      return el ? el.textContent : v;
    }).join(', ');
  }
  function sendByEmail(v) {
    var body = [
      'Name: ' + v.name,
      'Business / website: ' + v.business,
      'Contact: ' + v.contact,
      'Interested in: ' + interestLabels(v.interests),
      '',
      v.message
    ].join('\n');
    track('generate_lead', { method: 'mailto_form' });
    window.location.href = 'mailto:' + mailTo + '?subject=' + encodeURIComponent(SUBJECT + ': ' + v.name) + '&body=' + encodeURIComponent(body);
  }
  function preselect(interest) {
    var box = form.querySelector('input[name="interests"][value="' + interest + '"]');
    if (box) box.checked = true;
  }
  var urlInterest = new URLSearchParams(location.search).get('interest');
  if (urlInterest) preselect(urlInterest);
  document.querySelectorAll('[data-interest]').forEach(function (a) {
    a.addEventListener('click', function () { preselect(a.getAttribute('data-interest')); track('cta_demo_click'); });
  });
  failErr.querySelector('[data-fallback]').addEventListener('click', function (e) { e.preventDefault(); sendByEmail(values()); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = values();
    rateErr.hidden = true; failErr.hidden = true;
    if (!v.name || !v.contact || (!v.message && !v.interests.length) || !v.consent) { err.hidden = false; return; }
    err.hidden = true;
    if (!isSet(cfg.inboundUrl)) { sendByEmail(v); return; }

    var label = submit.textContent;
    submit.disabled = true;
    submit.textContent = 'Sending…';
    var payload = {
      name: v.name, business: v.business, contact: v.contact, message: v.message, interests: v.interests,
      lang: 'en', consent: true, hp: v.hp, elapsed_ms: Date.now() - shownAt
    };
    fetch(cfg.inboundUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      .then(function (res) { return res.json().catch(function () { return {}; }).then(function (body) { return { status: res.status, body: body }; }); })
      .then(function (r) {
        if (r.status === 200 && r.body.ok) {
          track('generate_lead', { method: 'scout_form', interests: v.interests.join(',') });
          form.hidden = true;
          success.hidden = false;
          success.setAttribute('tabindex', '-1');
          success.focus();
        } else if (r.status === 429) {
          rateErr.hidden = false;
        } else if (r.status === 400) {
          err.hidden = false;
        } else {
          failErr.hidden = false;
        }
      })
      .catch(function () { failErr.hidden = false; })
      .then(function () { submit.disabled = false; submit.textContent = label; });
  });

  /* ---------- Analytics: GA4 only after consent (consent mode v2, basic) ---------- */
  var banner = document.querySelector('.cookie-banner');
  var gaOn = isSet(cfg.ga4Id);
  var loaded = false;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  function loadGA() {
    if (loaded || !gaOn) return;
    loaded = true;
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(cfg.ga4Id);
    document.head.appendChild(s);
    gtag('js', new Date());
    // Keep the GA cookie on this subdomain only, separate from other urawise.eu sites
    gtag('config', cfg.ga4Id, { cookie_domain: location.hostname });
  }
  function track(name, params) { if (loaded) gtag('event', name, params || {}); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    if (a.hasAttribute('data-whatsapp')) track('contact_whatsapp');
    else if (a.hasAttribute('data-review-link')) track('cta_review_click', { location: a.getAttribute('data-review-link') || '' });
    else if (a.hasAttribute('data-email-link')) track('contact_email');
    else if (a.hasAttribute('data-phone-link')) track('contact_phone');
  });

  function clearGaCookies() {
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name === '_ga' || name.indexOf('_ga_') === 0) {
        document.cookie = name + '=; Max-Age=0; path=/; domain=' + location.hostname;
        document.cookie = name + '=; Max-Age=0; path=/';
      }
    });
  }
  function setConsent(value) {
    store.set('ringside-consent', value);
    banner.hidden = true;
    if (value === 'granted') loadGA();
    else {
      if (loaded) gtag('consent', 'update', { analytics_storage: 'denied' });
      clearGaCookies();
    }
  }
  var consent = store.get('ringside-consent');
  if (gaOn) {
    if (consent === 'granted') loadGA();
    else if (!consent) banner.hidden = false;
  }
  banner.querySelectorAll('[data-consent]').forEach(function (b) {
    b.addEventListener('click', function () { setConsent(b.getAttribute('data-consent')); });
  });
  document.querySelector('[data-cookie-settings]').addEventListener('click', function () { banner.hidden = false; });
  if (new URLSearchParams(location.search).get('cookies') === '1') banner.hidden = false;
})();
