// The email confirmation page (Supabase Auth's Site URL), moved out of confirmed.html so the page's
// Content-Security-Policy can refuse every inline script (security phase 2, D4; red team RT-16).
// A link that worked brings a `?code=` (PKCE: useless without the verifier on the phone that signed
// up) or, from an email sent before PKCE, the session in the #fragment; one that expired or was
// already used brings an error there instead. No server sees the #fragment; this reads the address,
// then drops it from the address bar. With neither, the page only says to go back to the app.
var params = new URLSearchParams(location.hash.slice(1));
new URLSearchParams(location.search).forEach(function (value, key) { params.append(key, value); });
var state = params.has('error') || params.has('error_code') ? 'failed'
  : params.has('access_token') || params.has('code') ? 'confirmed'
  : null;
if (location.hash || location.search) history.replaceState(null, '', location.pathname);
var TEXT = {
  confirmed: {
    icon: '✅',
    en: ['Email confirmed', 'Go back to the Vital app to continue.'],
    es: ['Email confirmado', 'Vuelve a la app Vital para continuar.']
  },
  failed: {
    icon: '⚠️',
    en: ['This link didn’t work', 'It may have expired or been used already. Go back to Vital and enter the 6-digit code from the email, or ask for a new one.'],
    es: ['Este enlace no funcionó', 'Puede que haya caducado o que ya se haya usado. Vuelve a Vital y escribe el código de 6 cifras del email, o pide uno nuevo.']
  }
};
if (state) {
  var text = TEXT[state];
  document.getElementById('icon').textContent = text.icon;
  document.getElementById('en-title').textContent = text.en[0];
  document.getElementById('en-body').textContent = text.en[1];
  document.getElementById('es-title').textContent = text.es[0];
  document.getElementById('es-body').textContent = text.es[1];
  document.title = 'Vital — ' + text.en[0];
}
// The phone's language first (QA, 2026-10-29: a Spanish phone read the English first).
if ((navigator.language || '').toLowerCase().startsWith('es')) {
  var en = document.getElementById('en'), es = document.getElementById('es');
  en.parentNode.insertBefore(es, en);
  document.documentElement.lang = 'es';
  if (state) document.title = 'Vital — ' + TEXT[state].es[0];
}
