window.PRAXIA = {"ga4": "G-QXD1524FZT", "meta": "1628560602305032", "clarity": "z6kbpnik6e", "medirAntes": false};
var PRAXIA_T = {"en": {"Reanudar el carrusel": "Resume the carousel", "Pausar el carrusel": "Pause the carousel", "Enlace copiado": "Link copied", "Cerrar el menú": "Close the menu", "Abrir el menú": "Open the menu", "El correo no parece válido. Revísalo.": "That email doesn’t look right. Please check it.", "Para escribirte por WhatsApp necesitamos tu teléfono.": "To message you on WhatsApp we need your phone number.", "Falta responder: ": "Please answer: ", "Falta completar: ": "Please fill in: ", "Listo. Quedaste en la lista.": "Done. You’re on the list.", "Recibimos tu hoja de reclamación. Te llega una copia a tu correo.": "We received your complaint form. A copy is on its way to your email.", "Recibimos tu mensaje. Te escribimos pronto.": "We received your message. We’ll write back soon.", "No pudimos enviarlo. Escríbenos a contacto@trypraxia.tech.": "We couldn’t send it. Write to us at contacto@trypraxia.tech.", " Guardado": " Saved", " Guardar": " Save", "Quitar de guardados": "Remove from saved", "Guardar": "Save", "Quitado de tus insights guardados": "Removed from your saved insights", "Agregado a tus insights guardados": "Added to your saved insights", "Ver guardados": "See saved", "Artículo": "Article", "Conversemos": "Let’s talk", "/contacto/": "/en/contact/"}, "pt": {"Reanudar el carrusel": "Retomar o carrossel", "Pausar el carrusel": "Pausar o carrossel", "Enlace copiado": "Link copiado", "Cerrar el menú": "Fechar o menu", "Abrir el menú": "Abrir o menu", "El correo no parece válido. Revísalo.": "O e-mail não parece válido. Confira.", "Para escribirte por WhatsApp necesitamos tu teléfono.": "Para falar com você pelo WhatsApp, precisamos do seu telefone.", "Falta responder: ": "Falta responder: ", "Falta completar: ": "Falta preencher: ", "Listo. Quedaste en la lista.": "Pronto. Você está na lista.", "Recibimos tu hoja de reclamación. Te llega una copia a tu correo.": "Recebemos sua reclamação. Uma cópia chegará ao seu e-mail.", "Recibimos tu mensaje. Te escribimos pronto.": "Recebemos sua mensagem. Responderemos em breve.", "No pudimos enviarlo. Escríbenos a contacto@trypraxia.tech.": "Não conseguimos enviar. Escreva para contacto@trypraxia.tech.", " Guardado": " Salvo", " Guardar": " Salvar", "Quitar de guardados": "Remover dos salvos", "Guardar": "Salvar", "Quitado de tus insights guardados": "Removido dos seus insights salvos", "Agregado a tus insights guardados": "Adicionado aos seus insights salvos", "Ver guardados": "Ver salvos", "Artículo": "Artigo", "Conversemos": "Vamos conversar", "/contacto/": "/pt/contato/"}};
function __t(s) { var d = PRAXIA_T[(document.documentElement.lang || 'es').slice(0, 2)]; return d && d[s] || s; }
/* Copia 1:1 · interacciones y movimiento con los tiempos medidos en el sitio de referencia. */
(function () {
  var doc = document, root = doc.documentElement;
  var motion = root.dataset.motion === 'on';
  function $(s, el) { return (el || doc).querySelector(s); }
  function $$(s, el) { return [].slice.call((el || doc).querySelectorAll(s)); }

  /* ── revelado al bajar */
  var pend = $$('[data-reveal], [data-reveal-group]');
  $$('[data-reveal-group]').forEach(function (g) { [].forEach.call(g.children, function (c, i) { if (!c.style.getPropertyValue('--d')) c.style.setProperty('--d', i); }); });
  function show(el) { el.classList.add('in'); var i = pend.indexOf(el); if (i > -1) pend.splice(i, 1); }
  if (!motion || !('IntersectionObserver' in window)) pend.slice().forEach(show);
  else {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }); }, { threshold: .12, rootMargin: '0px 0px -8% 0px' });
    pend.forEach(function (el) { io.observe(el); });
    var tick = false;
    addEventListener('scroll', function () {
      if (tick || !pend.length) return; tick = true;
      requestAnimationFrame(function () { tick = false; pend.slice().forEach(function (el) { if (el.getBoundingClientRect().bottom < 0) { show(el); io.unobserve(el); } }); });
    }, { passive: true });
  }

  /* ── portada: carrusel de historias */
  var hero = $('.hero[data-slides]');
  if (hero) {
    var slides = JSON.parse($('#hero-data').textContent), cur = 0;
    var bgs = $$('.hero-bg', hero), tabs = $$('.htab', hero), copy = $('.hero-copy', hero);
    var ey = $('.ey', copy), h1 = $('.t60', copy), tx = $('.al .tx', copy), pause = $('.hpause', hero);
    function go(i, first) {
      cur = (i + slides.length) % slides.length; var s = slides[cur];
      bgs.forEach(function (b, k) { b.classList.toggle('on', k === cur); });
      tabs.forEach(function (t, k) {
        t.classList.toggle('on', k === cur); t.setAttribute('aria-selected', k === cur);
        if (k === cur) { var f = $('.fill', t); f.style.animation = 'none'; void f.offsetWidth; f.style.animation = ''; }
      });
      if (first) return;
      copy.href = s.href; ey.textContent = s.ey; h1.textContent = s.h1; tx.textContent = s.link;
      [ey, h1, $('.al', copy)].forEach(function (el, k) { el.classList.remove('enter'); el.classList.remove('swap'); el.style.setProperty('--d', k); void el.offsetWidth; el.classList.add('swap'); });
    }
    tabs.forEach(function (t, k) {
      t.addEventListener('click', function () { go(k); });
      $('.fill', t).addEventListener('animationend', function () { if (k === cur) go(cur + 1); });
    });
    pause.addEventListener('click', function () {
      var p = hero.classList.toggle('paused');
      pause.setAttribute('aria-label', p ? __t('Reanudar el carrusel') : __t('Pausar el carrusel'));
      pause.innerHTML = p ? '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" fill="currentColor"/></svg>' : '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1h3v10H2zM7 1h3v10H7z" fill="currentColor"/></svg>';
    });
    if (!motion) hero.classList.add('paused');
    go(0, true);
  }

  /* ── carrusel de casos (puntos) */
  $$('[data-carousel]').forEach(function (box) {
    var items = $$('[data-slide]', box), dots = $$('.dots button', box);
    window.addEventListener('load', function () { $$('img', box).forEach(function (im) { im.loading = 'eager'; }); });
    function set(i) {
      items.forEach(function (it, k) { it.hidden = k !== i; if (k === i) $$('.sw', it).forEach(function (el, n) { el.classList.remove('swap'); el.style.setProperty('--d', n); void el.offsetWidth; el.classList.add('swap'); }); });
      dots.forEach(function (d, k) { d.classList.toggle('on', k === i); d.setAttribute('aria-selected', k === i); });
    }
    dots.forEach(function (d, k) { d.addEventListener('click', function () { set(k); }); });
  });

  /* ── menús del encabezado */
  var hd = $('.hd');
  if (hd) {
    var open = null, timer;
    function close() { if (!open) return; open.li.classList.remove('open'); open.panel.classList.remove('open'); open.btn.setAttribute('aria-expanded', 'false'); open = null; hd.classList.remove('menu'); }
    function openMenu(li) {
      var panel = doc.getElementById(li.dataset.menu); if (!panel || (open && open.li === li)) return;
      close(); li.classList.add('open'); panel.classList.add('open'); open = { li: li, panel: panel, btn: $('button', li) }; open.btn.setAttribute('aria-expanded', 'true'); hd.classList.add('menu');
    }
    $$('[data-menu]', hd).forEach(function (li) {
      li.addEventListener('mouseenter', function () { clearTimeout(timer); openMenu(li); });
      li.addEventListener('mouseleave', function () { timer = setTimeout(close, 160); });
      $('button', li).addEventListener('click', function (e) { e.preventDefault(); if (open && open.li === li) close(); else openMenu(li); });
    });
    $$('.mega, .drop', hd).forEach(function (p) {
      p.addEventListener('mouseenter', function () { clearTimeout(timer); });
      p.addEventListener('mouseleave', function () { timer = setTimeout(close, 160); });
    });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    doc.addEventListener('click', function (e) { if (open && !hd.contains(e.target)) close(); });
  }

  /* ── acordeones */
  $$('[data-acc] > button').forEach(function (b) {
    b.addEventListener('click', function () {
      var it = b.parentNode, on = it.classList.toggle('open'); b.setAttribute('aria-expanded', on);
    });
  });

  /* ── pestañas / filtros simples */
  $$('[data-tabs]').forEach(function (box) {
    var bs = $$('[data-tab]', box), ps = $$('[data-panel]', box);
    bs.forEach(function (b) {
      b.addEventListener('click', function () {
        bs.forEach(function (x) { x.classList.toggle('on', x === b); });
        ps.forEach(function (p) { p.hidden = !(b.dataset.tab === '*' || p.dataset.panel === b.dataset.tab); });
      });
    });
  });

  /* ── filtro de preguntas */
  var qf = $('[data-qfilter]');
  if (qf) qf.addEventListener('input', function () {
    var v = qf.value.trim().toLowerCase(), n = 0;
    $$('.qrow').forEach(function (r) { var ok = !v || r.textContent.toLowerCase().indexOf(v) > -1; r.hidden = !ok; if (ok) n++; });
    $$('.qsecs section').forEach(function (s) { s.hidden = !$$('.qrow', s).some(function (r) { return !r.hidden; }); });
    $('[data-qcount]').textContent = n;
  });

  /* ── carrusel de tarjetas con flechas */
  $$('[data-strip]').forEach(function (box) {
    var ul = $('.strip', box), bs = $$('.sbtn', box);
    if (!ul) return;
    function sync() { bs[0].disabled = ul.scrollLeft < 4; bs[1].disabled = ul.scrollLeft + ul.clientWidth > ul.scrollWidth - 4; }
    bs.forEach(function (b) { b.addEventListener('click', function () { ul.scrollBy({ left: 340 * Number(b.dataset.dir), behavior: motion ? 'smooth' : 'auto' }); }); });
    ul.addEventListener('scroll', sync, { passive: true }); sync();
  });

  /* ── índice lateral: marca la sección que se está leyendo */
  $$('[data-toc]').forEach(function (nav) {
    var ls = $$('a[href^="#"]', nav), ts = ls.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
    if (!ls.length) return;
    function mark() { var k = 0; ts.forEach(function (t, i) { if (t && t.getBoundingClientRect().top < 160) k = i; }); ls.forEach(function (a, i) { a.classList.toggle('on', i === k); }); }
    ls.forEach(function (a, i) { a.addEventListener('click', function (e) { if (!ts[i]) return; e.preventDefault(); if (window.__lenis) window.__lenis.scrollTo(ts[i], { offset: -16 }); else ts[i].scrollIntoView({ behavior: motion ? 'smooth' : 'auto', block: 'start' }); }); });
    window.addEventListener('scroll', mark, { passive: true }); mark();
  });

  /* ── filtro de artículos por categoría */
  $$('.cats').forEach(function (box) {
    var bs = $$('[data-cat]', box), sec = box.closest('section') || document, cards = $$('.cards3 > li', sec);
    bs.forEach(function (b) {
      b.addEventListener('click', function () {
        bs.forEach(function (x) { x.classList.toggle('on', x === b); });
        cards.forEach(function (c) { var k = $('.deep', c); c.hidden = !(b.dataset.cat === '*' || (k && k.textContent.trim() === b.dataset.cat)); });
      });
    });
  });

  /* ── contador de caracteres de los campos largos */
  $$('textarea[maxlength]').forEach(function (t) {
    var out = t.parentNode.querySelector('.cnt');
    if (!out) return;
    var max = Number(t.getAttribute('maxlength')), fmt = function (n) { return String(n).replace(/\B(?=(\d{3})+$)/g, ','); };
    var pintar = function () { out.textContent = fmt(t.value.length) + ' de ' + fmt(max) + ' caracteres'; };
    t.addEventListener('input', pintar);
    if (t.form) t.form.addEventListener('reset', function () { setTimeout(pintar, 0); });
  });

  /* ── copiar el enlace del artículo */
  $$('[data-copy]').forEach(function (b) {
    var lab = $('span', b), txt = lab.textContent;
    b.addEventListener('click', function () {
      var done = function () { lab.textContent = __t('Enlace copiado'); setTimeout(function () { lab.textContent = txt; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(location.href).then(done, done); else done();
    });
  });

  /* ── menú de celular */
  var burger = $('.burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = root.classList.toggle('mnav-open');
      burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? __t('Cerrar el menú') : __t('Abrir el menú'));
    });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('mnav-open')) burger.click(); });
    matchMedia('(min-width: 1024px)').addEventListener('change', function (e) { if (e.matches) root.classList.remove('mnav-open'); });
  }

  /* ── repetir la entrada */
  var rep = $('.vbar button');
  if (rep) rep.addEventListener('click', function () { scrollTo(0, 0); location.reload(); });
})();

/* Envío de formularios (contacto, aliados y boletín). En producción la función del servidor los guarda en GoHighLevel,
   igual que /api/funnel en la web actual. La dirección se puede cambiar con window.PRAXIA_FORM_URL. En local no hay servidor y avisa. */
(function () {
  var DESTINO = window.PRAXIA_FORM_URL || '/api/contacto';
  var slug = function (t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
  document.querySelectorAll('form[data-form]').forEach(function (f) {
    var msg = document.createElement('p'); msg.className = 'form-msg'; msg.setAttribute('role', 'status'); msg.hidden = true;
    var btn = f.querySelector('[type=submit]');
    if (f.classList.contains('form') && btn && btn.parentElement !== f) btn.parentElement.insertAdjacentElement('afterend', msg); else f.insertAdjacentElement('afterend', msg);
    var decir = function (t, ok) { msg.textContent = t; msg.classList.toggle('ok', !!ok); msg.hidden = false; };
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = { tipo: f.dataset.form, idioma: document.documentElement.lang || 'es', pagina: location.pathname, campos: {}, origen: { referrer: document.referrer } };
      var falta = null;
      f.querySelectorAll('input:not(.hp), select, textarea').forEach(function (c) {
        var lab = c.closest('label'), nombre = c.dataset.nombre || c.getAttribute('aria-label') || (lab && lab.querySelector('.lab span') ? lab.querySelector('.lab span').textContent : c.name || c.type);
        var v = c.type === 'checkbox' ? c.checked : c.value.trim();
        if (c.tagName === 'SELECT' && c.selectedIndex === 0) v = '';
        d.campos[c.dataset.clave || slug(nombre)] = v;
        var opcional = lab && lab.querySelector('.lab em');
        if (!falta && !opcional && c.type !== 'checkbox') {
          if (!v) falta = { c: c, nombre: nombre };
          else if (c.type === 'email' && !/^\S+@\S+\.\S+$/.test(v)) falta = { c: c, texto: __t('El correo no parece válido. Revísalo.') };
        }
      });
      var medio = f.querySelector('select[data-contacto]'), tel = f.querySelector('input[type=tel]');
      if (!falta && medio && tel && medio.value === 'WhatsApp' && !tel.value.trim()) falta = { c: tel, texto: __t('Para escribirte por WhatsApp necesitamos tu teléfono.') };
      d.web = (f.querySelector('.hp') || {}).value || '';
      new URLSearchParams(location.search).forEach(function (v, k) { if (/^utm_|^fbclid$/.test(k)) d.origen[k] = v; });
      if (falta) { decir(falta.texto || (/^¿/.test(falta.nombre) ? __t('Falta responder: ') + falta.nombre : __t('Falta completar: ') + falta.nombre.toLowerCase() + '.')); falta.c.focus(); return; }
      btn.disabled = true;
      fetch(DESTINO, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); f.reset(); document.dispatchEvent(new CustomEvent('praxia:envio', { detail: f.dataset.form })); decir(f.dataset.form === 'boletin' ? __t('Listo. Quedaste en la lista.') : f.dataset.form === 'reclamo' ? __t('Recibimos tu hoja de reclamación. Te llega una copia a tu correo.') : __t('Recibimos tu mensaje. Te escribimos pronto.'), true); })
        .catch(function () { decir(__t('No pudimos enviarlo. Escríbenos a contacto@trypraxia.tech.')); })
        .finally(function () { btn.disabled = false; });
    });
  });
})();


/* Solo en la versión publicada: scroll suave, aviso de cookies con medición, insights guardados, compartir y botón fijo en celular. */
(function () {
  var doc = document, root = doc.documentElement, C = window.PRAXIA || {};
  function $(s, el) { return (el || doc).querySelector(s); }
  function $$(s, el) { return [].slice.call((el || doc).querySelectorAll(s)); }
  function leer(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function guardar(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ── scroll suave (Lenis). En pantallas táctiles el scroll queda nativo. */
  if (window.Lenis && root.dataset.motion === 'on') {
    $$('.mnav, .mega, .drop, .strip, .tabla').forEach(function (el) { el.setAttribute('data-lenis-prevent', ''); });
    var lenis = new window.Lenis({ lerp: .11, wheelMultiplier: 1, anchors: { offset: -16 } });
    var raf = function (t) { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    window.__lenis = lenis;
    var burger = $('.burger');
    if (burger) burger.addEventListener('click', function () { if (root.classList.contains('mnav-open')) lenis.stop(); else lenis.start(); });
  }

  /* ── medición: GA4, píxel de Meta y Clarity. Cargan cuando la persona acepta las cookies. */
  var midiendo = false;
  function medir() {
    if (midiendo) return; midiendo = true;
    if (C.ga4) {
      var g = doc.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + C.ga4; doc.head.appendChild(g);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date()); window.gtag('config', C.ga4);
    }
    if (C.meta) {
      (function (f, b, e, v, n, t, s) {
        if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
        if (!f._fbq) f._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
        t = b.createElement(e); t.async = true; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
      })(window, doc, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('set', 'autoConfig', false, C.meta); window.fbq('init', C.meta); window.fbq('track', 'PageView');
    }
    if (C.clarity) {
      (function (c, l, a, r, i, t, y) {
        c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
        t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i; y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
      })(window, doc, 'clarity', 'script', C.clarity);
    }
  }
  doc.addEventListener('praxia:envio', function (e) {
    if (window.gtag) window.gtag('event', 'generate_lead', { formulario: e.detail });
    if (window.fbq && e.detail !== 'boletin') window.fbq('track', 'Lead');
  });

  /* ── aviso de cookies: «todas» mide, «necesarias» no carga nada. Se puede reabrir desde el pie. */
  var ck = $('.ck'), eleccion = leer('praxia-ck');
  if (eleccion === 'todas' || (C.medirAntes && eleccion !== 'necesarias')) medir();
  if (ck) {
    if (!eleccion) ck.classList.add('on');
    $$('button', ck).forEach(function (b, i) {
      b.addEventListener('click', function () {
        var v = i === 0 ? 'todas' : 'necesarias', antes = leer('praxia-ck');
        guardar('praxia-ck', v); ck.classList.remove('on');
        if (v === 'todas') medir();
        else if (antes === 'todas' || midiendo) location.reload();   // quitó el permiso: se recarga para dejar de medir
      });
    });
    $$('[data-ck-open]').forEach(function (b) { b.addEventListener('click', function () { ck.classList.add('on'); var f = $('button', ck); if (f) f.focus(); }); });
  }

  /* ── insights guardados (se quedan en este navegador) */
  function lista() { try { var l = JSON.parse(leer('praxia-guardados') || '[]'); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
  function contar() { var n = lista().length; $$('.hd a[href="/guardados/"] span').forEach(function (s) { s.textContent = '(' + n + ')'; }); }
  function pintar(b, on) {
    b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
    var p = $('path', b); if (p) p.setAttribute('fill', on ? 'currentColor' : 'none');
    if (b.classList.contains('txt')) b.lastChild.textContent = on ? __t(' Guardado') : __t(' Guardar'); else b.setAttribute('aria-label', on ? __t('Quitar de guardados') : __t('Guardar'));
  }
  function enlazar(b) {
    var u = b.dataset.u;
    pintar(b, lista().some(function (x) { return x.u === u; }));
    b.addEventListener('click', function (e) {
      e.preventDefault();
      var l = lista(), ya = l.some(function (x) { return x.u === u; });
      l = ya ? l.filter(function (x) { return x.u !== u; }) : [{ u: u, t: b.dataset.t, c: b.dataset.c, f: b.dataset.f, i: b.dataset.i }].concat(l).slice(0, 60);
      guardar('praxia-guardados', JSON.stringify(l));
      $$('.save').forEach(function (o) { if (o.dataset.u === u) pintar(o, !ya); });
      contar();
      var caja = $('[data-guardados]'); if (caja) render(caja);
      avisar(ya ? __t('Quitado de tus insights guardados') : __t('Agregado a tus insights guardados'));
    });
  }
  /* aviso corto al guardar o quitar un insight, con el enlace a la página de guardados (Álvaro, 16-dic) */
  var avisoT;
  function avisar(txt) {
    var t = $('.aviso-g');
    if (!t) {
      t = el('div', 'aviso-g'); t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite');
      t.appendChild(el('span')); var a = el('a', '', __t('Ver guardados')); a.href = '/guardados/'; t.appendChild(a);
      doc.body.appendChild(t);
    }
    t.firstChild.textContent = txt;
    $('a', t).hidden = location.pathname === '/guardados/';
    t.classList.add('on'); clearTimeout(avisoT);
    avisoT = setTimeout(function () { t.classList.remove('on'); }, 3200);
  }
  function el(tag, cls, txt) { var n = doc.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; }
  function render(caja) {
    var l = lista().filter(function (x) { return x && typeof x.u === 'string' && /^\/blog\/[a-z0-9-]+\/$/.test(x.u); });
    caja.textContent = ''; caja.hidden = !l.length;
    $$('[data-guardados-vacio]').forEach(function (p) { p.hidden = !!l.length; });
    l.forEach(function (x) {
      var li = el('li', 'post in'), a = el('a', 'media r169 zoom'), im = doc.createElement('img');
      a.href = x.u; a.tabIndex = -1; a.setAttribute('aria-hidden', 'true');
      if (/^\/sitio\/blog\/[a-z0-9-]+\.webp$/.test(x.i || '')) { im.src = x.i; im.alt = ''; im.loading = 'lazy'; a.appendChild(im); }
      var h = el('h2', 't21h mt8'), ha = el('a', '', x.t || __t('Artículo')); ha.href = x.u; h.appendChild(ha);
      var meta = el('div', 'post-meta'), b = el('button', 'save');
      b.type = 'button'; b.dataset.u = x.u; b.dataset.t = x.t || ''; b.dataset.c = x.c || ''; b.dataset.f = x.f || ''; b.dataset.i = x.i || '';
      b.innerHTML = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M5 2.500h10v15l-5-4-5 4z" fill="none"/></svg>';
      meta.appendChild(el('p', 't15 mute2', __t('Artículo') + (x.f ? ' · ' + x.f : ''))); meta.appendChild(b);
      li.appendChild(a); li.appendChild(el('p', 't16 deep mt20', x.c || '')); li.appendChild(h); li.appendChild(meta);
      caja.appendChild(li); enlazar(b);
    });
  }
  $$('.save').forEach(function (b) {
    if (b.dataset.u) enlazar(b);
    else b.addEventListener('click', function (e) { e.preventDefault(); pintar(b, !b.classList.contains('on')); });
  });
  contar();
  var caja = $('[data-guardados]'); if (caja) render(caja);

  /* ── compartir el artículo (donde el navegador lo permite) */
  $$('[data-share]').forEach(function (b) {
    if (!navigator.share) { b.hidden = true; return; }
    b.addEventListener('click', function () { navigator.share({ title: doc.title, url: location.href }).catch(function () {}); });
  });

  /* ── fotos del carrusel de portada que no son la primera: se piden cuando la página ya cargó */
  var diferidas = function () { doc.querySelectorAll('img[data-src]').forEach(function (i) { i.src = i.dataset.src; i.removeAttribute('data-src'); }); };
  if (doc.readyState === 'complete') diferidas(); else window.addEventListener('load', diferidas);

  /* ── botón fijo «Conversemos» en celular: aparece al bajar, y no en la página de contacto */
  if (!/^\/(contacto|aliados|libro-reclamaciones)\//.test(location.pathname)) {
    var fijo = el('a', 'cta-fijo', __t('Conversemos')); fijo.href = __t('/contacto/'); doc.body.appendChild(fijo);
    var ver = function () { fijo.classList.toggle('on', scrollY > 700 && !(ck && ck.classList.contains('on')) && scrollY + innerHeight < doc.body.scrollHeight - 500); };
    addEventListener('scroll', ver, { passive: true }); ver();
  }
})();
