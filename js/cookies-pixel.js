/* Cinegraphya - aviso de cookies + Pixel da Meta (Site Cinegraphya)
   O pixel só carrega depois que o visitante clica em "Aceitar".
   A escolha fica guardada no navegador do visitante. */
(function () {
  var PIXEL_ID = '1004184272771153';
  var CHAVE = 'cg_cookies';

  function ler() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function gravar(v) { try { localStorage.setItem(CHAVE, v); } catch (e) {} }

  var pixelLigado = false;
  function ligarPixel() {
    if (pixelLigado) return;
    pixelLigado = true;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
      n.queue = []; t = b.createElement(e); t.async = !0; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
    if (location.pathname.indexOf('/proposta') === 0) {
      fbq('track', 'ViewContent', { content_name: 'Proposta comercial' });
    }
  }

  // Cliques que viram evento: WhatsApp = Lead; link para a proposta = evento próprio.
  document.addEventListener('click', function (ev) {
    if (!pixelLigado || !window.fbq) return;
    var a = ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (/whatsapp\.com|wa\.me/i.test(href)) {
      fbq('track', 'Lead', { content_name: 'WhatsApp', content_category: location.pathname });
    } else if (/\/proposta\//.test(href) && location.pathname.indexOf('/proposta') !== 0) {
      fbq('trackCustom', 'CliqueProposta', { origem: location.pathname });
    }
  }, true);

  function mostrarAviso() {
    var css = document.createElement('style');
    css.textContent =
      '#cg-cookies{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;' +
      'background:#2A2218;color:#F9F6F2;border-radius:10px;padding:14px 16px;display:flex;gap:12px;align-items:center;' +
      'box-shadow:0 6px 24px rgba(0,0,0,.25);font:14px/1.45 Barlow,Arial,sans-serif}' +
      '#cg-cookies p{margin:0;flex:1}' +
      '#cg-cookies button{border:0;border-radius:6px;padding:9px 14px;font:600 14px Barlow,Arial,sans-serif;cursor:pointer}' +
      '#cg-ok{background:#F9F6F2;color:#2A2218}' +
      '#cg-nao{background:transparent;color:#F9F6F2;text-decoration:underline;padding:9px 4px!important}' +
      '@media(max-width:480px){#cg-cookies{flex-wrap:wrap}#cg-cookies p{flex-basis:100%}}';
    document.head.appendChild(css);
    var box = document.createElement('div');
    box.id = 'cg-cookies';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Aviso de cookies');
    box.innerHTML = '<p>Este site utiliza cookies para melhorar a sua experiência.</p>' +
      '<button type="button" id="cg-nao">Recusar</button>' +
      '<button type="button" id="cg-ok">Aceitar</button>';
    document.body.appendChild(box);
    document.getElementById('cg-ok').onclick = function () { gravar('sim'); box.remove(); ligarPixel(); };
    document.getElementById('cg-nao').onclick = function () { gravar('nao'); box.remove(); };
  }

  function iniciar() {
    var escolha = ler();
    if (escolha === 'sim') ligarPixel();
    else if (escolha !== 'nao') mostrarAviso();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
