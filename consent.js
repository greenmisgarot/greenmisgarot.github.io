/* Google Analytics only after the visitor says yes. Choice kept in localStorage. */
(function(){
  var GA_ID = 'G-FPH0KNBL5C';
  var KEY = 'gm-analytics-consent';
  var loaded = false;

  function get(){ try { return localStorage.getItem(KEY); } catch(e){ return null; } }
  function set(v){ try { localStorage.setItem(KEY, v); } catch(e){} }

  function loadGA(){
    if (loaded) return; loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function clearGACookies(){
    document.cookie.split(';').forEach(function(c){
      var n = c.split('=')[0].trim();
      if (n.indexOf('_ga') === 0) {
        document.cookie = n + '=; Max-Age=0; path=/';
        document.cookie = n + '=; Max-Age=0; path=/; domain=' + location.hostname;
      }
    });
  }

  var css = '#gm-consent{position:fixed;inset-inline:12px;bottom:12px;z-index:9999;max-width:560px;margin-inline:auto;'
    + 'background:#1b201e;color:#ece6da;border:1px solid #2c3431;border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,.4);'
    + 'padding:16px 18px;font:15px/1.6 Heebo,Arial,sans-serif;direction:rtl}'
    + '#gm-consent p{margin:0 0 12px}#gm-consent a{color:#4cd57c}'
    + '#gm-consent .b{display:flex;gap:10px;flex-wrap:wrap}'
    + '#gm-consent button{font:700 15px Heebo,Arial,sans-serif;border-radius:8px;padding:10px 18px;cursor:pointer;min-height:44px}'
    + '#gm-consent .y{background:#1fb955;color:#06210f;border:0}'
    + '#gm-consent .n{background:transparent;color:#ece6da;border:1px solid #b3b8b3}'
    + '#gm-consent button:focus-visible{outline:3px solid #fff;outline-offset:2px}';

  function banner(){
    if (document.getElementById('gm-consent')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var d = document.createElement('div');
    d.id = 'gm-consent';
    d.setAttribute('role', 'region');
    d.setAttribute('aria-label', 'הסכמה לסטטיסטיקה');
    d.innerHTML = '<p>נשמח למדוד כמה אנשים נכנסים לאתר ומאיפה הם הגיעו, עם Google Analytics. זה שומר עוגיות בדפדפן שלכם. '
      + 'בלי אישור שלכם לא נמדוד כלום. <a href="legal.html#cookies">פרטים</a></p>'
      + '<div class="b"><button type="button" class="y">מאשר</button><button type="button" class="n">לא, תודה</button></div>';
    document.body.appendChild(d);
    d.querySelector('.y').onclick = function(){ set('yes'); d.remove(); loadGA(); };
    d.querySelector('.n').onclick = function(){ set('no'); d.remove(); clearGACookies(); };
  }

  window.gmConsentReset = function(){
    set(''); clearGACookies();
    if (loaded) { location.reload(); return; }
    banner();
    var y = document.querySelector('#gm-consent .y'); if (y) y.focus();
  };

  // Count WhatsApp clicks (only reaches Google if the visitor agreed and GA is loaded)
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href*="wa.me"]');
    if (a && loaded && window.gtag) gtag('event', 'whatsapp_click', { link_id: a.id || a.className || 'link' });
  });

  function start(){
    var c = get();
    if (c === 'yes') loadGA();
    else if (c !== 'no') banner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
