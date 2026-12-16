// Google Analytics con consentimiento de cookies (ES / EN).
// Analytics solo se carga si la persona pulsa "Aceptar".
(function () {
  var GA_ID = 'G-CZ9GCLXRMM';
  var KEY = 'yd-consent';
  var en = document.documentElement.lang === 'en';
  var t = en ? {
    text: 'I use Google Analytics cookies to understand how this website is used. They are only activated if you accept.',
    more: 'Cookie policy',
    policy: 'Responsible: Yessica Diaz Studio (hola@yessicadiazstudio.es). Analytics cookies _ga and _ga_CZ9GCLXRMM, provided by Google, measure visits and clicks in aggregate and last up to 2 years. Your choice is saved in this browser and you can change it at any time from the “Cookies” link at the bottom of the page.',
    yes: 'Accept', no: 'Reject', link: 'Cookies'
  } : {
    text: 'Uso cookies de Google Analytics para saber cómo se usa esta web. Solo se activan si las aceptas.',
    more: 'Política de cookies',
    policy: 'Responsable: Yessica Diaz Studio (hola@yessicadiazstudio.es). Las cookies de análisis _ga y _ga_CZ9GCLXRMM, de Google, miden visitas y clics de forma agregada y duran como máximo 2 años. Tu elección se guarda en este navegador y puedes cambiarla cuando quieras desde el enlace «Cookies» al final de la página.',
    yes: 'Aceptar', no: 'Rechazar', link: 'Cookies'
  };
  var loaded = false;

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadGA() {
    window['ga-disable-' + GA_ID] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function stopGA() {
    window['ga-disable-' + GA_ID] = true;
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') !== 0) return;
      var gone = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
      document.cookie = gone;
      document.cookie = gone + '; domain=.' + location.hostname.replace(/^www\./, '');
    });
  }

  function track(name, params) {
    if (read() === 'granted' && window.gtag) window.gtag('event', name, params || {});
  }

  var css = document.createElement('style');
  css.textContent =
    '.cookie{position:fixed;left:18px;bottom:18px;z-index:60;width:360px;max-height:calc(100vh - 36px);overflow:auto;padding:20px 22px;background:var(--cream,#F8F5F0);color:var(--espresso,#3A312A);border:1px solid var(--linen,#E4DACD);box-shadow:0 14px 40px rgba(58,49,42,.18);font:14px/1.55 var(--sans,sans-serif)}' +
    '.cookie[hidden]{display:none}.cookie p{margin:0 0 10px}' +
    '.cookie summary{cursor:pointer;text-decoration:underline;margin-bottom:12px}.cookie details p{font-size:12.5px}' +
    '.cookie__actions{display:flex;gap:10px}' +
    '.cookie button{flex:1;cursor:pointer;padding:11px 8px;border:1px solid var(--taupe-dark,#6E6052);background:transparent;color:var(--taupe-dark,#6E6052);font:12px var(--serif-text,serif);letter-spacing:.18em;text-transform:uppercase}' +
    '.cookie button:hover{background:var(--taupe-dark,#6E6052);color:#fff}' +
    '.cookie-link{background:none;border:0;padding:0;cursor:pointer;color:inherit;font:inherit;text-decoration:underline}' +
    '@media (max-width:600px){.cookie{left:10px;right:10px;bottom:10px;width:auto}}';
  document.head.appendChild(css);

  var box = document.createElement('div');
  box.className = 'cookie';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', t.link);
  box.innerHTML = '<p>' + t.text + '</p><details><summary>' + t.more + '</summary><p>' + t.policy + '</p></details>' +
    '<div class="cookie__actions"><button type="button" data-consent="denied">' + t.no + '</button>' +
    '<button type="button" data-consent="granted">' + t.yes + '</button></div>';
  document.body.appendChild(box);

  box.addEventListener('click', function (e) {
    var v = e.target.getAttribute('data-consent');
    if (!v) return;
    save(v);
    box.hidden = true;
    if (v === 'granted') loadGA(); else stopGA();
  });

  var foot = document.querySelector('.footer__bottom');
  if (foot) {
    var link = document.createElement('button');
    link.type = 'button';
    link.className = 'cookie-link';
    link.textContent = t.link;
    link.addEventListener('click', function () { box.hidden = false; });
    foot.appendChild(link);
  }

  // Acciones que interesan: formulario, WhatsApp, Calendly y correo
  var form = document.getElementById('contactForm');
  if (form) form.addEventListener('submit', function () {
    track('generate_lead', { service: form.servicio ? form.servicio.value : '' });
  });
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.getAttribute('href');
    if (h.indexOf('wa.me') > -1) track('click_whatsapp');
    else if (h.indexOf('calendly.com') > -1) track('click_calendly');
    else if (h.indexOf('mailto:') === 0) track('click_email');
  });

  if (read() === 'granted') loadGA();
  else if (read() !== 'denied') box.hidden = false;
})();
