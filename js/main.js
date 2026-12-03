/* TreeHouse EcoLodge · prueba del moodboard */
(() => {
  const d = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const NS = 'http://www.w3.org/2000/svg';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = $('.hero-b');
  const esCelu = () => innerWidth < 768;

  /* ---------- anillos irregulares (los usan la intro y la rodaja) ---------- */
  function anillo(r, seed, amp, paso = 4) {
    let p = '';
    for (let a = 0; a <= 360; a += paso) {
      const t = a * Math.PI / 180;
      const rr = r + amp * (Math.sin(t * 3 + seed) * .5 + Math.sin(t * 7 + seed * 2.1) * .3 + Math.sin(t * 13 + seed * .7) * .2);
      p += (a ? 'L' : 'M') + (500 + rr * Math.cos(t)).toFixed(1) + ',' + (500 + rr * Math.sin(t)).toFixed(1);
    }
    return p + 'Z';
  }
  function el(tag, attrs, parent) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  /* ---------- intro ---------- */
  const intro = $('#intro');
  const g = $('#introAnillos');
  if (g) {
    [70, 125, 185, 250, 320, 395, 470].forEach((r, i) => {
      const p = el('path', { d: anillo(r, i * 1.7 + .4, 5 + i * 1.6) }, g);
      const len = Math.ceil(p.getTotalLength());
      p.style.setProperty('--len', len);
      p.style.setProperty('--i', i);
    });
  }
  const heroImg = $('img', hero);
  const listo = Promise.race([
    Promise.all([document.fonts ? document.fonts.ready : 0, heroImg && heroImg.decode ? heroImg.decode().catch(() => 0) : 0]),
    new Promise(r => setTimeout(r, esCelu() ? 1500 : 2400))
  ]);
  const minimo = new Promise(r => setTimeout(r, esCelu() ? 1000 : 1500));

  function arrancar() {
    hero.classList.add('visto');
    iniciarB();
  }
  if (d.classList.contains('con-intro')) {
    Promise.all([listo, minimo]).then(() => {
      intro.classList.add('abre');
      setTimeout(arrancar, 150);
      setTimeout(() => { d.classList.remove('con-intro'); intro.remove(); }, 900);
    });
  } else {
    arrancar();
  }

  /* ---------- Hero B · Dos casas ---------- */
  function iniciarB() {
    const dos = $('#dos');
    const casas = $$('.casa');
    let tocado = false, lado = 0;
    const abrir = (c, forzado) => {
      const a = c.dataset.casa === 'achara';
      dos.style.setProperty('--s', forzado ?? (esCelu() ? (a ? .6 : .4) : (a ? .64 : .36)));
      casas.forEach(x => { x.classList.toggle('abierta', x === c); x.classList.toggle('chica', x !== c && forzado == null); });
    };
    casas.forEach(c => {
      c.addEventListener('click', e => { if (e.target.closest('a')) return; tocado = true; abrir(c); });
      c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tocado = true; abrir(c); } });
      if (matchMedia('(hover: hover)').matches) c.addEventListener('pointerenter', () => { tocado = true; abrir(c); });
    });
    dos.addEventListener('pointerleave', () => { if (matchMedia('(hover: hover)').matches) { dos.style.setProperty('--s', .5); casas.forEach(x => x.classList.remove('abierta', 'chica')); } });

  }

  /* ---------- WOW · Contá los anillos ---------- */
  const ANILLOS = [
    { dist: 'A 3 m del suelo', tit: 'Tu casa', txt: 'Salamandra a leña, ventanales al bosque y nada de wifi: a propósito, para que el tiempo vuelva a ser tuyo.', foto: 'img/a-casa.webp', corto: 'Tu casa' },
    { dist: 'En tu deck', tit: 'El desayuno de Sara', txt: 'Lo prepara Sara con mucho amor y está incluido en tu estadía, todos los días, sin mirar el reloj.', foto: 'img/a-desayuno.webp', corto: 'Desayuno' },
    { dist: 'Arriba tuyo', tit: 'El techo verde', txt: 'Techos verdes, agua de lluvia y aguas grises recicladas: la casa también es parte del bosque.', foto: 'img/a-techo.webp', corto: 'Techo verde' },
    { dist: '10.000 m² de pinos', tit: 'Baño de bosque', txt: 'Shinrin-yoku: una hora entre los pinos, sin celular ni cámara, con los cinco sentidos.', foto: 'img/a-bosque.webp', corto: 'Bosque' },
    { dist: 'A 100 m y a minutos', tit: 'La laguna y el mar', txt: 'La Laguna Blanca a 100 m y las playas a 10 minutos en bici. De noche se escucha el mar.', foto: 'img/a-mar.webp', corto: 'Laguna y mar' }
  ];
  const R = [196, 248, 298, 348, 398, 450];
  const bandas = $('#bandas'), lineas = $('#lineas'), textos = $('#textos'), marcas = $('#marcas'), ondas = $('#ondas');
  if (bandas) {
    lineas.classList.add('lineas');
    // corteza
    el('path', { d: anillo(488, 9.1, 9, 3), fill: '#232A1F' }, bandas);
    // bandas de afuera hacia adentro: la de adentro tapa a la de afuera, así cada toque cae en su anillo
    const bandEls = [];
    for (let i = 4; i >= 0; i--) {
      const p = el('path', { d: anillo(R[i + 1], i * 2.3 + 1, 6 + i), fill: i % 2 ? '#525E48' : '#48543F', class: 'banda', 'data-i': i }, bandas);
      bandEls[i] = p;
      // vetas finas dentro de cada anillo
      const span = R[i + 1] - R[i];
      [.33, .66].forEach((k, j) => el('path', { d: anillo(R[i] + span * k, i * 3.1 + j, 4 + i * .6), style: 'opacity:.22;stroke-width:1.4' }, lineas));
      el('path', { d: anillo(R[i + 1], i * 2.3 + 1, 6 + i) }, lineas);
    }
    // textos sobre cada anillo (desktop), centrados arriba a la izquierda
    const defs = $('.rodaja__svg defs');
    ANILLOS.forEach((a, i) => {
      const rm = (R[i] + R[i + 1]) / 2 - 8;
      el('path', { id: 'arco' + i, d: `M${500 - rm},500 A${rm},${rm} 0 0 1 ${500 + rm},500` }, defs);
      const t = el('text', { class: 'ring-txt', 'data-i': i }, textos);
      const tp = el('textPath', { href: '#arco' + i, startOffset: '31%', 'text-anchor': 'middle' }, t);
      tp.textContent = a.corto;
    });
    // marcas numeradas sobre un radio, como contando los anillos
    const ang = -38 * Math.PI / 180;
    el('line', { x1: 500 + 198 * Math.cos(ang), y1: 500 + 198 * Math.sin(ang), x2: 500 + 486 * Math.cos(ang), y2: 500 + 486 * Math.sin(ang), stroke: '#EFE8DC', 'stroke-width': 2, 'stroke-dasharray': '6 8', opacity: .55 }, marcas);
    const mEls = ANILLOS.map((a, i) => {
      const rm = (R[i] + R[i + 1]) / 2;
      const gx = el('g', { class: 'marca-n', 'data-i': i, tabindex: 0, role: 'button', 'aria-label': `Anillo ${i + 1}: ${a.tit}` }, marcas);
      const cx = 500 + rm * Math.cos(ang), cy = 500 + rm * Math.sin(ang);
      el('circle', { class: 'toque', cx, cy, r: 44 }, gx);
      el('circle', { cx, cy, r: 21 }, gx);
      el('text', { x: cx, y: cy }, gx).textContent = i + 1;
      return gx;
    });
    // invitación
    const inv = [0, 1.2].map(dl => el('circle', { class: 'invita', cx: 500, cy: 500, r: 470, style: `animation-delay:${dl}s` }, ondas));

    const corA = $('#corA'), corB = $('#corB'), revC = $('#revelaC'), pines = $('#corPinos');
    const placa = $('#placa'), pDist = $('#pDist'), pTit = $('#pTit'), pTxt = $('#pTxt');
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { ANILLOS.forEach(a => { const im = new Image(); im.src = a.foto; }); o.disconnect(); } }, { rootMargin: '400px' }).observe($('#anillos'));
    let sel = -1, revAnim = 0;

    function elegir(i) {
      if (i === sel) return;
      sel = i;
      inv.forEach(c => c.remove());
      bandEls.forEach((b, k) => b.classList.toggle('sel', k === i));
      mEls.forEach((m, k) => m.classList.toggle('sel', k === i));
      $$('.ring-txt').forEach((t, k) => t.classList.toggle('sel', k === i));
      const a = ANILLOS[i];
      pDist.textContent = `${i + 1} · ${a.dist}`; pTit.textContent = a.tit; pTxt.textContent = a.txt;
      placa.classList.remove('cambia'); void placa.offsetWidth; placa.classList.add('cambia');
      const o = el('circle', { class: 'onda', cx: 500, cy: 500, r: (R[i] + R[i + 1]) / 2 }, ondas);
      setTimeout(() => o.remove(), 1200);
      // la foto nueva crece desde el centro, como un anillo
      corB.setAttribute('href', a.foto);
      cancelAnimationFrame(revAnim);
      const t0 = performance.now();
      const paso = now => {
        const t = Math.max(0, Math.min(1, (now - t0) / (reduce ? 1 : 650)));
        revC.setAttribute('r', (210 * (1 - Math.pow(1 - t, 3))).toFixed(1));
        if (t < 1) revAnim = requestAnimationFrame(paso);
        else { corA.setAttribute('href', a.foto); revC.setAttribute('r', 0); pines.style.opacity = 0; }
      };
      revAnim = requestAnimationFrame(paso);
    }
    bandEls.forEach((b, i) => b.addEventListener('click', () => elegir(i)));
    mEls.forEach((m, i) => {
      m.addEventListener('click', () => elegir(i));
      m.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(i); } });
    });
    $('#ant').addEventListener('click', () => elegir(sel <= 0 ? 4 : sel - 1));
    $('#sig').addEventListener('click', () => elegir(sel >= 4 ? 0 : sel + 1));
  }

  /* ---------- entradas ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); }
  }), { threshold: .18 });
  $$('.rv-t:not(.hero .rv-t), .rv-c').forEach(n => io.observe(n));

  /* ---------- barra: aparece al pasar la primera pantalla ---------- */
  const barra = $('.barra');
  new IntersectionObserver(es => barra.classList.toggle('ver', !es[0].isIntersecting || es[0].intersectionRatio < .35), { threshold: [0, .35, 1] }).observe(hero);

  const tapan = new Set();
  const ioTapa = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? tapan.add(e.target) : tapan.delete(e.target)); barra.classList.toggle('oculta', tapan.size > 0); }, { threshold: 0 });
  [$('.pie'), $('#placa'), $('#ticket'), $('#mosaico'), $('.llegar__acciones'), ...$$('.tarjeta__pie')].forEach(n => n && ioTapa.observe(n));

  /* ---------- botón: el color crece desde donde tocás ---------- */
  $$('.btn').forEach(b => b.addEventListener('pointerdown', e => {
    const r = b.getBoundingClientRect();
    b.style.setProperty('--x', (e.clientX - r.left) + 'px'); b.style.setProperty('--y', (e.clientY - r.top) + 'px');
  }));
  $$('.btn').forEach(b => b.addEventListener('pointerenter', e => {
    const r = b.getBoundingClientRect();
    b.style.setProperty('--x', (e.clientX - r.left) + 'px'); b.style.setProperty('--y', (e.clientY - r.top) + 'px');
  }));

  /* ---------- Tu estadía: casas, calendario y cuenta ---------- */
  const CASAS = [
    { id: 'achara', nombre: 'Achará', linea: 'Casa del árbol · cama queen · salamandra a leña', nota: 'Para 2 adultos · 4,91 en Airbnb (149 opiniones)',
      fotos: [['a1','El cuarto de Achará con ventanal al bosque'],['a2','La cama mirando al deck'],['a3','Achará de noche, iluminada'],['a4','Cama queen y ventilador de techo'],['a5','Sillón en el deck'],['a6','El baño, en madera y azulejo'],['a7','El bosque de pinos alrededor']] },
    { id: 'guazuvira', nombre: 'Guazuvirá', linea: 'Casa del árbol · cama queen · deck entre las copas', nota: 'Para 2 adultos · 4,89 en Airbnb (65 opiniones)',
      fotos: [['g1','El cuarto de Guazuvirá con la cama queen'],['g2','Guazuvirá, abrazada a un pino'],['g3','Ventanales de piso a techo'],['g4','El desayuno de Sara en el deck'],['g5','El deck con sillones entre los pinos'],['g6','El rincón de la mesa'],['g7','El baño']] }
  ];
  const WA = '59896390232';
  const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const DSEM = ['dom','lun','mar','mié','jue','vie','sáb'];
  // tarifas por noche para 2 (las de Airbnb, con tarifas incluidas)
  const tarifa = f => { const m = f.getMonth(); return m === 0 ? 416 : m === 1 ? 220 : 125; };
  const usd = n => 'USD ' + n.toLocaleString('es-AR');
  const iso = f => f.getFullYear() + '-' + String(f.getMonth() + 1).padStart(2, '0') + '-' + String(f.getDate()).padStart(2, '0');
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  // temporada con tarifas conocidas: hasta el 31 de marzo (la salida puede ser el 1 de abril)
  const limiteSalida = new Date(hoy.getMonth() > 2 ? hoy.getFullYear() + 1 : hoy.getFullYear(), 3, 1);
  // ocupación de ejemplo, fija por casa
  const OCUPADAS = {};
  CASAS.forEach((c, k) => {
    const set = new Set(); const f = new Date(hoy);
    let semilla = k ? 7 : 3;
    for (let i = 0; i < 150; i++) {
      semilla = (semilla * 9301 + 49297) % 233280;
      const r = semilla / 233280;
      const enero = f.getMonth() === 0, finde = f.getDay() === 5 || f.getDay() === 6;
      if ((enero && r < .25) || (finde && r < .5) || r < .12) {
        const largo = 1 + Math.floor(r * 4);
        for (let j = 0; j < largo; j++) { const g = new Date(f); g.setDate(g.getDate() + j); set.add(iso(g)); }
        f.setDate(f.getDate() + largo);
      }
      f.setDate(f.getDate() + 1);
    }
    OCUPADAS[c.id] = set;
  });

  const st = { casa: 'achara', llegada: null, salida: null, huespedes: 2, mes: new Date(hoy.getFullYear(), hoy.getMonth(), 1) };
  const casasEl = $('#casas');
  casasEl.innerHTML = CASAS.map(c => `
    <article class="tarjeta" data-casa="${c.id}">
      <div class="carr">
        <div class="carr__pista" tabindex="0" aria-label="Fotos de ${c.nombre}">
          ${c.fotos.map(([f, alt], i) => `<figure class="carr__f"><img src="img/c-${f}-s.webp" alt="${alt}" loading="${i ? 'lazy' : 'lazy'}" decoding="async" width="720" height="540"></figure>`).join('')}
        </div>
        <button class="carr__fl carr__fl--a" type="button" aria-label="Foto anterior">‹</button>
        <button class="carr__fl carr__fl--s" type="button" aria-label="Foto siguiente">›</button>
        <button class="carr__ver" type="button">Ver las ${c.fotos.length} fotos</button>
        <span class="carr__cont">1 / ${c.fotos.length}</span>
      </div>
      <div class="tarjeta__pie">
        <div class="tarjeta__txt"><b>${c.nombre}</b><span>${c.linea}</span><small>${c.nota}</small></div>
        <button class="elegir" type="button" aria-pressed="false">Elegir</button>
      </div>
    </article>`).join('');

  $$('.carr__f img').forEach(img => {
    const ok = () => img.closest('figure').classList.add('ok');
    if (img.complete && img.naturalWidth) ok(); else img.addEventListener('load', ok, { once: true });
  });

  // arrastre con el mouse en cualquier carrusel (el dedo usa el scroll nativo)
  function arrastrable(pista, onTap) {
    let x0 = 0, s0 = 0, mov = false, activo = false;
    pista.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || pista.classList.contains('zoom')) return;
      activo = true; mov = false; x0 = e.clientX; s0 = pista.scrollLeft;
      pista.setPointerCapture(e.pointerId);
    });
    pista.addEventListener('pointermove', e => {
      if (!activo) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 4) { mov = true; pista.classList.add('arrastra'); }
      if (mov) pista.scrollLeft = s0 - dx;
    });
    const fin = e => {
      if (!activo) return; activo = false;
      const w = pista.clientWidth, dx = e.clientX - x0;
      if (mov) {
        let i = Math.round(s0 / w); if (dx < -40) i++; else if (dx > 40) i--;
        i = Math.max(0, Math.min(pista.children.length - 1, i));
        pista.classList.remove('arrastra');
        pista.scrollTo({ left: i * w, behavior: 'smooth' });
      } else if (onTap) onTap(e);
    };
    pista.addEventListener('pointerup', fin);
    pista.addEventListener('pointercancel', fin);
  }
  const indice = p => Math.round(p.scrollLeft / Math.max(1, p.clientWidth));
  const ir = (p, i) => p.scrollTo({ left: Math.max(0, Math.min(p.children.length - 1, i)) * p.clientWidth, behavior: reduce ? 'auto' : 'smooth' });

  $$('.tarjeta').forEach(t => {
    const p = $('.carr__pista', t), cont = $('.carr__cont', t), n = p.children.length;
    const c = CASAS.find(x => x.id === t.dataset.casa);
    let raf = 0;
    p.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { cont.textContent = `${indice(p) + 1} / ${n}`; }); }, { passive: true });
    arrastrable(p, () => abrirVisor(setCasa(c), indice(p)));
    p.addEventListener('click', e => { if (e.pointerType !== 'mouse' && e.detail) abrirVisor(setCasa(c), indice(p)); });
    p.addEventListener('keydown', e => { if (e.key === 'ArrowRight') ir(p, indice(p) + 1); if (e.key === 'ArrowLeft') ir(p, indice(p) - 1); if (e.key === 'Enter') abrirVisor(setCasa(c), indice(p)); });
    $('.carr__fl--a', t).addEventListener('click', () => ir(p, indice(p) - 1));
    $('.carr__fl--s', t).addEventListener('click', () => ir(p, indice(p) + 1));
    $('.carr__ver', t).addEventListener('click', () => abrirVisor(setCasa(c), indice(p)));
    $('.elegir', t).addEventListener('click', () => elegirCasa(c.id, true));
  });

  // visor a pantalla completa (fotos enteras; doble toque o doble clic acerca)
  const visor = $('#visor'), vPista = $('#vPista');
  let vSet = null, vVolver = null;
  function abrirVisor(set, i) {
    vSet = set; vVolver = document.activeElement;
    $('#vNombre').textContent = set.titulo;
    vPista.innerHTML = set.fotos.map(([src, alt]) => `<figure class="visor__f"><img src="${src}" alt="${alt}" decoding="async" draggable="false"></figure>`).join('');
    $$('img', vPista).forEach(img => { const ok = () => img.closest('figure').classList.add('ok'); if (img.complete && img.naturalWidth) ok(); else img.addEventListener('load', ok, { once: true }); });
    visor.hidden = false; d.classList.add('con-visor');
    requestAnimationFrame(() => { vPista.scrollLeft = i * vPista.clientWidth; contV(); });
    $('#vX').focus();
  }
  const setCasa = c => ({ titulo: c.nombre, casa: c.id, fotos: c.fotos.map(([f, alt]) => [`img/c-${f}.webp`, alt]) });
  function cerrarVisor() { sinZoom(); visor.hidden = true; d.classList.remove('con-visor'); vVolver?.focus?.(); }
  const contV = () => { $('#vCont').textContent = `${indice(vPista) + 1} / ${vPista.children.length}`; };
  vPista.addEventListener('scroll', () => requestAnimationFrame(contV), { passive: true });
  arrastrable(vPista);
  const pasar = k => { sinZoom(); ir(vPista, indice(vPista) + k); };
  $('#vX').addEventListener('click', cerrarVisor);
  $('#vAnt').addEventListener('click', () => pasar(-1));
  $('#vSig').addEventListener('click', () => pasar(1));
  $('#vFechas').addEventListener('click', e => { e.preventDefault(); const c = vSet?.casa; cerrarVisor(); elegirCasa(c || st.casa, true); });
  visor.addEventListener('click', e => { if (zoom) return; if (e.target === visor || e.target.classList.contains('visor__f')) cerrarVisor(); });
  addEventListener('keydown', e => {
    if (visor.hidden) return;
    if (e.key === 'Escape') { zoom ? sinZoom() : cerrarVisor(); }
    if (e.key === 'ArrowRight') pasar(1);
    if (e.key === 'ArrowLeft') pasar(-1);
  });
  // zoom: la foto se ve entera; doble toque/clic la acerca 2,4x en ese punto y se arrastra para recorrerla
  const ZS = 2.4; let zoom = null;
  function sinZoom() {
    if (!zoom) return;
    zoom.img.style.transform = ''; zoom.fig.classList.remove('zoom'); vPista.classList.remove('zoom'); zoom = null;
  }
  function acercar(fig, x, y) {
    const img = $('img', fig); if (!img) return;
    if (zoom) { sinZoom(); return; }
    const r = img.getBoundingClientRect();
    const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2);
    zoom = { fig, img, w: r.width, h: r.height, tx: -dx * (ZS - 1), ty: -dy * (ZS - 1) };
    limitar(); fig.classList.add('zoom'); vPista.classList.add('zoom'); pintarZoom();
  }
  function limitar() { const mx = zoom.w * (ZS - 1) / 2, my = zoom.h * (ZS - 1) / 2; zoom.tx = Math.max(-mx, Math.min(mx, zoom.tx)); zoom.ty = Math.max(-my, Math.min(my, zoom.ty)); }
  const pintarZoom = () => { zoom.img.style.transform = `translate(${zoom.tx}px,${zoom.ty}px) scale(${ZS})`; };
  const figActual = () => vPista.children[indice(vPista)];
  vPista.addEventListener('dblclick', e => { const f = figActual(); if (f) acercar(f, e.clientX, e.clientY); });
  let ultimoToque = 0, pan = null;
  vPista.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') {
      const ahora = performance.now();
      if (ahora - ultimoToque < 300) { const f = figActual(); if (f) { acercar(f, e.clientX, e.clientY); ultimoToque = 0; return; } }
      ultimoToque = ahora;
    }
    if (zoom) { pan = { x: e.clientX, y: e.clientY, tx: zoom.tx, ty: zoom.ty }; vPista.setPointerCapture(e.pointerId); }
  });
  vPista.addEventListener('pointermove', e => { if (!zoom || !pan) return; zoom.tx = pan.tx + e.clientX - pan.x; zoom.ty = pan.ty + e.clientY - pan.y; limitar(); pintarZoom(); });
  const finPan = () => { pan = null; };
  vPista.addEventListener('pointerup', finPan); vPista.addEventListener('pointercancel', finPan);

  function elegirCasa(id, irCal) {
    if (st.casa !== id) { st.casa = id; st.llegada = st.salida = null; }
    $$('.tarjeta').forEach(t => { const s = t.dataset.casa === id; t.classList.toggle('sel', s); const b = $('.elegir', t); b.setAttribute('aria-pressed', s); b.textContent = s ? 'Elegida' : 'Elegir'; });
    pintarCal(); pintarCuenta();
    if (irCal) { const y = $('.cal-caja').getBoundingClientRect().top + scrollY - 16; scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); }
  }
  $$('[data-elegir]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); elegirCasa(a.dataset.elegir, true); }));

  // calendario
  const meses = $('#calMeses');
  const cuantosMeses = () => innerWidth >= 900 ? 2 : 1;
  function libreRango(a, b) { // noches [a, b)
    const f = new Date(a);
    while (f < b) { if (OCUPADAS[st.casa].has(iso(f))) return false; f.setDate(f.getDate() + 1); }
    return true;
  }
  function pintarCal() {
    const n = cuantosMeses(); let html = '';
    for (let k = 0; k < n; k++) {
      const m0 = new Date(st.mes.getFullYear(), st.mes.getMonth() + k, 1);
      const off = (m0.getDay() + 6) % 7, dias = new Date(m0.getFullYear(), m0.getMonth() + 1, 0).getDate();
      let g = ['L','M','M','J','V','S','D'].map(x => `<span class="mes__d" aria-hidden="true">${x}</span>`).join('');
      for (let i = 0; i < 42; i++) {
        const nd = i - off + 1;
        if (nd < 1 || nd > dias) { g += '<span class="dia vacio"></span>'; continue; }
        const f = new Date(m0.getFullYear(), m0.getMonth(), nd), key = iso(f);
        const pasado = f < hoy || f > limiteSalida, ocu = OCUPADAS[st.casa].has(key);
        const a = st.llegada, b = st.salida;
        let cls = 'dia';
        if (pasado) cls += ' pasado';
        if (a && +f === +a) cls += ' ini';
        if (b && +f === +b) cls += ' fin';
        if (a && b && f > a && f < b) cls += ' rango';
        if (a && b && (+f === +a || +f === +b)) cls += ' rango';
        // eligiendo la salida: se puede salir un día ocupado (esa noche no la usás)
        const eligeSalida = a && !b;
        let des = pasado;
        if (!des && !eligeSalida && ocu) des = true;
        if (!des && !eligeSalida && f >= new Date(limiteSalida.getFullYear(), limiteSalida.getMonth(), limiteSalida.getDate() - 1)) des = true;
        if (!des && eligeSalida && f > a && !libreRango(a, f)) des = true;
        if (ocu && !(eligeSalida && !des) && !(b && +f === +b)) cls += ' ocu';
        const label = `${DSEM[f.getDay()]} ${nd} de ${MESES[f.getMonth()]}${ocu ? ', ocupada' : ''}`;
        g += `<button type="button" class="${cls}" data-f="${key}" ${des ? 'disabled' : ''} aria-label="${label}"><span>${nd}</span></button>`;
      }
      html += `<div class="mes"><div class="mes__t">${MESES[m0.getMonth()]} ${m0.getFullYear()}</div><div class="mes__g">${g}</div></div>`;
    }
    meses.innerHTML = html;
    $('#calAnt').disabled = st.mes <= new Date(hoy.getFullYear(), hoy.getMonth(), 1);
    $('#calSig').disabled = new Date(st.mes.getFullYear(), st.mes.getMonth() + n, 1) > new Date(limiteSalida.getFullYear(), 2, 1);
    $('#calAyuda').textContent = !st.llegada ? 'Tocá el día que llegás' : !st.salida ? 'Ahora tocá el día que te vas' : 'Listo. Podés cambiarlo cuando quieras';
  }
  meses.addEventListener('click', e => {
    const b = e.target.closest('.dia'); if (!b || b.disabled) return;
    const [y, m, dd] = b.dataset.f.split('-').map(Number); const f = new Date(y, m - 1, dd);
    if (!st.llegada || st.salida || f <= st.llegada) { st.llegada = f; st.salida = null; }
    else st.salida = f;
    pintarCal(); pintarCuenta();
  });
  $('#calAnt').addEventListener('click', () => { st.mes = new Date(st.mes.getFullYear(), st.mes.getMonth() - 1, 1); pintarCal(); });
  $('#calSig').addEventListener('click', () => { if ($('#calSig').disabled) return; st.mes = new Date(st.mes.getFullYear(), st.mes.getMonth() + 1, 1); pintarCal(); });
  let ancho = innerWidth;
  const ajustarMes = () => { const tope = new Date(limiteSalida.getFullYear(), 3 - cuantosMeses(), 1); if (st.mes > tope) st.mes = tope; };
  addEventListener('resize', () => { if ((innerWidth >= 900) !== (ancho >= 900)) { ajustarMes(); pintarCal(); } ancho = innerWidth; });

  // la cuenta
  $$('.chip').forEach(c => c.addEventListener('click', () => {
    st.huespedes = +c.dataset.h; $$('.chip').forEach(x => x.setAttribute('aria-pressed', x === c)); pintarCuenta();
  }));
  const fechaLarga = f => `${DSEM[f.getDay()]} ${f.getDate()} de ${MESES[f.getMonth()]}`;
  function pintarCuenta() {
    const c = CASAS.find(x => x.id === st.casa);
    const lin = $('#tLineas'), wa = $('#tWa');
    if (!st.llegada || !st.salida) {
      $('#tQue').textContent = st.llegada ? `${c.nombre} · llegás el ${fechaLarga(st.llegada)}` : `${c.nombre} · elegí las fechas`;
      lin.innerHTML = `<p class="ticket__vacio">${st.llegada ? 'Falta el día que te vas.' : 'Cuando elijas las fechas, acá ves el total.'}</p>`;
      $('#tTotal').textContent = 'USD —';
      wa.setAttribute('aria-disabled', 'true'); wa.href = `https://wa.me/${WA}`;
      return;
    }
    const grupos = new Map(); let total = 0, noches = 0;
    for (const f = new Date(st.llegada); f < st.salida; f.setDate(f.getDate() + 1)) {
      const t = tarifa(f), k = MESES[f.getMonth()] + '|' + t;
      grupos.set(k, (grupos.get(k) || 0) + 1); total += t; noches++;
    }
    $('#tQue').textContent = `${c.nombre} · ${fechaLarga(st.llegada)} → ${fechaLarga(st.salida)} · ${noches} ${noches === 1 ? 'noche' : 'noches'}`;
    lin.innerHTML = [...grupos].map(([k, n]) => { const [mes, t] = k.split('|'); return `<div class="linea"><span>${n} ${n === 1 ? 'noche' : 'noches'} de ${mes} × ${usd(+t)}</span><b>${usd(n * t)}</b></div>`; }).join('')
      + `<div class="linea"><span>Desayuno de Sara</span><b>incluido</b></div>`
      + `<div class="linea${noches > 3 ? '' : ' linea--suave'}"><span>Limpieza durante la estadía</span><b>${noches > 3 ? 'incluida' : 'desde 4 noches'}</b></div>`
      + `<div class="linea linea--suave"><span>Wifi</span><b>no hay, a propósito</b></div>`;
    $('#tTotal').textContent = usd(total);
    const msg = `¡Hola Alfonso y Sara! Quiero reservar la casa del árbol ${c.nombre} del ${fechaLarga(st.llegada)} al ${fechaLarga(st.salida)} de ${st.salida.getFullYear()} (${noches} ${noches === 1 ? 'noche' : 'noches'}, ${st.huespedes === 2 ? '2 adultos' : '1 adulto'}). En la web me figura un total de ${usd(total)}. ¿Está disponible?`;
    wa.href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
    wa.setAttribute('aria-disabled', 'false');
    const tk = $('#ticket'); tk.classList.remove('late'); void tk.offsetWidth; tk.classList.add('late');
  }
  elegirCasa('achara', false);


  /* ---------- Galería ---------- */
  const GAL = [
    { id: 'bosque', t: 'El bosque', fotos: ['Sendero entre los pinos','El bosque y las casas','La hamaca del baño de bosque','El camino de tierra','Los pinos desde la casa','Agujas de pino','Flores del monte'] },
    { id: 'casas', t: 'Las casas', fotos: ['Casa del árbol sobre pilotes','La escalera caracol','Casa entre los pinos','La casa y su deck','El techo verde desde arriba','Casa del árbol en el bosque','Las casas entre los pinos'] },
    { id: 'desayunos', t: 'Desayunos', fotos: ['El desayuno de Sara al aire libre','Frutillas y café en la cama','Café y sándwiches','La mesa del desayuno','Desayuno en el deck','La pizarra del desayuno','La cocina del desayuno'] },
    { id: 'noche', t: 'De noche', fotos: ['La casa iluminada de noche','El deck con velas','Farol en el deck','Luz cálida adentro','Hojas de noche','La noche en el bosque'] }
  ];
  const galSet = g => ({ titulo: g.t, fotos: g.fotos.map((alt, i) => [`img/g-${g.id}${i + 1}.webp`, alt]) });
  let galSel = 0;
  const chips = $('#galChips'), mos = $('#mosaico'), galVer = $('#galVer');
  chips.innerHTML = GAL.map((g, i) => `<button type="button" class="chip chip--gal" role="tab" aria-selected="${i === 0}" data-i="${i}">${g.t}</button>`).join('');
  function pintarGal() {
    const g = GAL[galSel];
    mos.innerHTML = `<div class="mosaico__pista">${g.fotos.map((alt, i) => `<figure class="mos__f" data-i="${i}" style="--k:${i}"><img src="img/g-${g.id}${i + 1}-s.webp" alt="${alt}" loading="lazy" decoding="async" draggable="false"></figure>`).join('')}</div>`;
    $$('.mos__f img', mos).forEach(img => { const ok = () => img.closest('figure').classList.add('ok'); if (img.complete && img.naturalWidth) ok(); else img.addEventListener('load', ok, { once: true }); });
    $('span', galVer).textContent = `Ver las ${g.fotos.length} fotos de ${g.t.toLowerCase()}`;
    const pista = $('.mosaico__pista', mos);
    arrastrable(pista, e => { const f = e.target.closest?.('.mos__f') || document.elementFromPoint(e.clientX, e.clientY)?.closest('.mos__f'); if (f) abrirVisor(galSet(g), +f.dataset.i); });
    pista.addEventListener('click', e => { if (e.pointerType === 'mouse') return; const f = e.target.closest('.mos__f'); if (f) abrirVisor(galSet(g), +f.dataset.i); });
    mos.classList.remove('cambia'); void mos.offsetWidth; mos.classList.add('cambia');
  }
  chips.addEventListener('click', e => {
    const b = e.target.closest('.chip--gal'); if (!b) return;
    galSel = +b.dataset.i; $$('.chip--gal', chips).forEach(x => x.setAttribute('aria-selected', x === b)); pintarGal();
  });
  galVer.addEventListener('click', () => abrirVisor(galSet(GAL[galSel]), 0));
  pintarGal();

})();
