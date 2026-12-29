/* Segundo paso de /contacto/: después de enviar la ficha, la persona elige entre agendar su
   diagnóstico o que le escribamos primero. Escucha «praxia:envio», que lanza sitio.js al guardar.
   Turnos: GET /api/funnel. Reserva y preferencia: POST /api/agenda. */
(function () {
  var f = document.querySelector('form[data-form="contacto"]');
  if (!f) return;
  var sec = f.closest('section'), q = new URLSearchParams(location.search), cid = q.get('cid') || '';
  if (!/^[A-Za-z0-9]{10,40}$/.test(cid)) cid = '';
  // El id del DM viaja con la ficha, así GHL une el mensaje de Instagram con estos datos.
  if (cid) { var h = document.createElement('input'); h.type = 'hidden'; h.value = cid; h.dataset.clave = 'cid'; h.dataset.nombre = 'cid'; f.appendChild(h); }

  var persona = {};
  // sitio.js limpia la ficha antes de avisar: se guarda lo necesario al enviar.
  f.addEventListener('submit', function () {
    persona = { nombre: f.elements.nombre.value.trim().split(/\s+/)[0], correo: f.elements['correo-de-trabajo'].value.trim() };
  }, true);

  function el(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt) n.textContent = txt; return n; }
  function boton(cls, txt, fn) { var b = el('button', cls, txt); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function mayus(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function dia(d, largo) { return mayus(d.toLocaleDateString('es-PE', largo ? { weekday: 'long', day: 'numeric', month: 'long' } : { weekday: 'short', day: 'numeric', month: 'short' }).replace(/\./g, '')); }
  function hora(d) { return d.toLocaleTimeString('es-PE', { hour: 'numeric', minute: '2-digit' }); }
  function enviar(d) {
    // Quién es va en la cookie que dejó /api/contacto; acá solo viaja lo que eligió.
    return fetch('/api/agenda', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
  }
  var caja = el('div', 'ag'); caja.setAttribute('aria-live', 'polite');
  function pantalla(titulo, texto) {
    caja.textContent = '';
    var t = el('h2', 't28', titulo); t.tabIndex = -1; caja.appendChild(t);
    if (texto) caja.appendChild(el('p', 'serif mute ag-p', texto));
    t.focus({ preventScroll: true });
    var y = sec.getBoundingClientRect().top + scrollY - 120;
    if (window.__lenis) window.__lenis.scrollTo(y); else scrollTo(0, y);
  }

  function elegir() {
    pantalla('Gracias' + (persona.nombre ? ', ' + persona.nombre : '') + '. ¿Cómo prefieres seguir?', 'Ya recibimos tus datos.');
    var ops = el('div', 'ag-ops');
    [['Agendar mi diagnóstico inicial gratis', '15 minutos por Google Meet. Eliges el día y la hora ahora.', agendar],
     ['Prefiero que me escriban primero', 'Te escribimos por el medio que elegiste.', escribir]].forEach(function (o) {
      var b = boton('ag-op', '', o[2]); b.appendChild(el('strong', '', o[0])); b.appendChild(el('span', '', o[1])); ops.appendChild(b);
    });
    caja.appendChild(ops);
  }

  function escribir() {
    // Sus datos ya están guardados: si esto falla, igual le escribimos.
    enviar({ accion: 'escribir' }).catch(function () {});
    pantalla('Listo. Te escribimos nosotros.', 'Una persona del equipo de Praxia te contactará por el medio que elegiste.');
  }

  function agendar(aviso) {
    aviso = typeof aviso === 'string' ? aviso : '';
    pantalla('Elige el día y la hora', 'Buscando horarios libres…');
    fetch('/api/funnel').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
      // Se agrupa por el día de quien mira, no por el de Lima.
      var dias = [], por = {};
      (j.dias || []).forEach(function (d) { d.turnos.forEach(function (t) {
        var x = new Date(t), k = x.toDateString();
        if (!por[k]) { por[k] = { fecha: x, turnos: [] }; dias.push(por[k]); }
        por[k].turnos.push(t);
      }); });
      if (!dias.length) throw 0;
      calendario(dias, aviso);
    }).catch(sinHorarios);
  }

  function sinHorarios() {
    pantalla('No pudimos mostrar los horarios', 'Tus datos ya nos llegaron. Prueba otra vez o deja que te escribamos.');
    var p = el('div', 'ag-pie'); p.appendChild(boton('btn solid', 'Probar otra vez', agendar)); p.appendChild(boton('btn', 'Que me escriban', escribir)); caja.appendChild(p);
  }

  function calendario(dias, aviso) {
    var zona = Intl.DateTimeFormat().resolvedOptions().timeZone.split('/').pop().replace(/_/g, ' ');
    pantalla('Elige el día y la hora', 'Dura 15 minutos y es por Google Meet. Horarios en tu hora local (' + zona + ').');
    var err = el('p', 'form-msg', aviso); err.setAttribute('role', 'alert'); err.hidden = !aviso; caja.appendChild(err);
    var filaDias = el('div', 'ag-dias'), horas = el('div', 'ag-horas'), pie = el('div', 'ag-pie'), turno = null;
    var ok = boton('btn solid', 'Confirmar', function () {
      ok.disabled = true; ok.textContent = 'Reservando…'; err.hidden = true;
      enviar({ accion: 'agendar', turno: turno }).then(function (r) {
        if (r.status === 409) return agendar('Ese horario se acaba de ocupar. Elige otro, por favor.');
        if (!r.ok) throw 0;
        var d = new Date(turno);
        pantalla('Tu diagnóstico quedó agendado', dia(d, true) + ', ' + hora(d) + ' Te llega la invitación con el link de Google Meet a ' + persona.correo + '.');
        if (window.gtag) window.gtag('event', 'agendar_diagnostico');
        if (window.fbq) window.fbq('track', 'Schedule');
      }).catch(function () {
        err.textContent = 'No pudimos reservar. Prueba otra vez o escríbenos a contacto@trypraxia.tech.'; err.hidden = false;
        ok.disabled = false; ok.textContent = 'Confirmar';
      });
    });
    ok.disabled = true;
    function marcar(grupo, b) { [].forEach.call(grupo.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', x === b); }); }
    function verDia(d, b) {
      marcar(filaDias, b); horas.textContent = ''; turno = null; ok.disabled = true; ok.textContent = 'Confirmar';
      [['Mañana', function (h) { return h < 12; }], ['Tarde', function (h) { return h >= 12; }]].forEach(function (g) {
        var ts = d.turnos.filter(function (t) { return g[1](new Date(t).getHours()); });
        if (!ts.length) return;
        horas.appendChild(el('h3', 'ag-h', g[0]));
        var fila = el('div', 'ag-fila');
        ts.forEach(function (t) {
          var x = new Date(t), c = boton('ag-b', hora(x), function () { marcar(horas, c); turno = t; ok.disabled = false; ok.textContent = 'Confirmar: ' + dia(x) + ', ' + hora(x); });
          c.setAttribute('aria-pressed', 'false'); fila.appendChild(c);
        });
        horas.appendChild(fila);
      });
    }
    dias.forEach(function (d, i) {
      var b = boton('ag-b', dia(d.fecha), function () { verDia(d, b); }); b.hidden = i > 5; filaDias.appendChild(b);
      if (!i) verDia(d, b);
    });
    caja.appendChild(filaDias);
    if (dias.length > 6) { var mas = boton('ag-mas', 'Ver más fechas', function () { [].forEach.call(filaDias.children, function (x) { x.hidden = false; }); mas.remove(); }); caja.appendChild(mas); }
    caja.appendChild(horas);
    pie.appendChild(ok); pie.appendChild(boton('ag-mas', 'Prefiero que me escriban primero', escribir)); caja.appendChild(pie);
  }

  document.addEventListener('praxia:envio', function (e) {
    if (e.detail !== 'contacto') return;
    [].forEach.call(sec.children, function (n) { n.style.display = 'none'; });
    sec.appendChild(caja); elegir();
  });
})();
