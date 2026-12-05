// Shared by every page: fills in values from config.js (email, prices, legal details) and the year.
(function () {
  var cfg = window.RINGSIDE_CONFIG || {};
  var legal = cfg.legal || {};
  var isSet = function (v) { return typeof v === 'string' && v.trim() !== '' && v.trim().charAt(0) !== '['; };
  window.RINGSIDE_IS_SET = isSet;

  function fill(selector, text) {
    document.querySelectorAll(selector).forEach(function (el) { el.textContent = text; });
  }

  // Plain values: <span data-cfg="setupPrice">[SETUP_PRICE]</span>
  document.querySelectorAll('[data-cfg]').forEach(function (el) {
    var v = cfg[el.getAttribute('data-cfg')];
    if (typeof v === 'string' && v) el.textContent = v;
  });

  // Email links: <a data-cfg-email>…</a> shows the address and mails it once it is set
  document.querySelectorAll('[data-cfg-email]').forEach(function (a) {
    a.textContent = cfg.email || '[CONTACT_EMAIL]';
    if (isSet(cfg.email)) a.href = 'mailto:' + cfg.email;
    else a.removeAttribute('href');
  });

  // Legal identification
  fill('[data-legal-footer]', 'RingSide is a service of ' + legal.name + ', ' + legal.form + ', ' + legal.taxId + ' · ' + legal.address);
  fill('[data-legal-full]', 'RingSide is a service of ' + legal.name + ', ' + legal.form + ' with ' + legal.taxId + ', ' + legal.address + ', ' + legal.country + '.');

  fill('[data-year]', String(new Date().getFullYear()));
})();
