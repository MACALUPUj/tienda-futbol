/* ==========================================================
   Fútbol Store · LÓGICA DE LA PÁGINA
   Construye la página, filtros, carro de compras y envío del pedido
   (los datos están en datos.js y los dibujos en dibujos.js)
   ========================================================== */
'use strict';

/* ---------- Utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const soles = n => 'S/ ' + n.toFixed(2);
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const icono = n => `<svg class="ico" aria-hidden="true"><use href="#i-${n}"/></svg>`;

/* ---------- Construcción de la página ---------- */
function imagen(i) {
  const [, nom, , tipo, ...datos] = P[i];
  return `<div class="producto-img">${wrap(DIBUJO[tipo](...datos))}<img src="${P[i].src}" alt="${nom}" loading="lazy" onerror="this.remove()"></div>`;
}

function tarjeta(i) {
  const [cat, nom, precio] = P[i];
  const lista = TALLAS_CAT[cat];
  const tallas = lista
    ? `<label class="visually-hidden" for="t${i}">Talla de ${nom}</label><select id="t${i}" class="form-select form-select-sm">${lista.map(t => `<option>${t}</option>`).join('')}</select>`
    : '';
  return `<div class="col col-prod" data-nombre="${norm(nom)}">
    <article class="producto">
      ${imagen(i)}
      <div class="producto-cuerpo">
        <h3 class="producto-nombre">${nom}</h3>
        <p class="precio">${soles(precio)}</p>
        ${tallas}
        <button type="button" class="btn btn-cancha" data-add="${i}">Agregar al carro</button>
      </div>
    </article>
  </div>`;
}

/* Aviso para categorías que todavía no tienen productos cargados */
function consulta(id, t) {
  const texto = encodeURIComponent('Hola, quiero consultar por ' + t.toLowerCase() + ': modelos, tallas y precios.');
  return `<div class="col-12 col-prod" data-nombre="${norm(t)}">
    <div class="consulta">
      <span class="mini">${icono(id)}</span>
      <div><h3>${t} de fútbol</h3><p>Escríbenos para conocer modelos, tallas y precios.</p></div>
      <a class="btn btn-cancha" href="https://wa.me/${CONF.wsp}?text=${texto}" target="_blank" rel="noopener">Consultar por WhatsApp</a>
    </div>
  </div>`;
}

function armarPagina() {
  $('#chips').innerHTML =
    `<button type="button" class="chip" data-cat="todas" aria-pressed="true">Todo</button>` +
    CATS.map(([id, t]) => `<button type="button" class="chip" data-cat="${id}" aria-pressed="false">${t}</button>`).join('');

  $('#nav').innerHTML =
    `<li class="nav-item"><a class="nav-link activo" href="#inicio">${icono('inicio')}Inicio</a></li>` +
    CATS.map(([id, t]) => `<li class="nav-item"><a class="nav-link" href="#${id}">${icono(id)}${t}</a></li>`).join('');

  /* tarjetas de acceso rápido a cada categoría */
  $('#accesos').innerHTML = CATS.map(([id, t]) => {
    const n = P.filter(p => p[0] === id).length;
    return `<a class="acceso" href="#${id}"><span class="mini">${icono(id)}</span><strong>${t}</strong><small>${n ? n + ' productos' : 'Consulta modelos'}</small></a>`;
  }).join('');

  $('#catalogo').innerHTML = CATS.map(([id, t]) => {
    const idx = P.map((p, i) => i).filter(i => P[i][0] === id);
    return `<section id="${id}" class="seccion" aria-labelledby="h-${id}">
      <h2 id="h-${id}" class="titulo-seccion">${t} <small>${idx.length ? idx.length + ' productos' : 'Consulta modelos'}</small></h2>
      <div class="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3">${idx.length ? idx.map(tarjeta).join('') : consulta(id, t)}</div>
    </section>`;
  }).join('');
}

/* ---------- Filtros y buscador ---------- */
let catActiva = 'todas';

function filtrar() {
  const q = norm($('#buscar').value.trim());
  let visibles = 0;
  $$('.seccion').forEach(sec => {
    const categoriaOk = catActiva === 'todas' || sec.id === catActiva;
    let n = 0;
    $$('.col-prod', sec).forEach(col => {
      const ok = categoriaOk && col.dataset.nombre.includes(q);
      col.hidden = !ok;
      if (ok) n++;
    });
    sec.hidden = n === 0;
    visibles += n;
  });
  $('#vacio').hidden = visibles > 0;
  $('#bloque-cats').hidden = q !== ''; /* al buscar, los resultados salen junto al buscador */
}

function elegirCategoria(id) {
  catActiva = id;
  $$('.chip').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.cat === id)));
  filtrar();
}

/* ---------- Carro de compras (se guarda en el celular) ---------- */
const cart = {};
const LLAVE = 'futbolstore.carro.v1';

function guardar() {
  try {
    localStorage.setItem(LLAVE, JSON.stringify(Object.values(cart).map(v => [v.i, v.t, v.q])));
  } catch (e) { /* si el navegador no deja guardar, el carro igual funciona */ }
}

function cargar() {
  try {
    JSON.parse(localStorage.getItem(LLAVE) || '[]').forEach(([i, t, q]) => {
      if (P[i] && q > 0) cart[i + '|' + t] = { i, t, q };
    });
  } catch (e) { /* carro guardado dañado: se ignora */ }
}

function lineas() {
  return Object.entries(cart)
    .filter(([, v]) => v.q > 0)
    .map(([k, v]) => ({ k, t: v.t, q: v.q, nom: P[v.i][1], pr: P[v.i][2] }));
}

function agregar(i, boton) {
  const sel = document.getElementById('t' + i);
  const t = sel ? sel.value : '';
  const k = i + '|' + t;
  cart[k] = cart[k] || { i, t, q: 0 };
  cart[k].q++;
  dibujarCarro();
  aviso(`${P[i][1]}${t ? ' (talla ' + t + ')' : ''} agregado al carro`);
  boton.textContent = '✔ Agregado';
  setTimeout(() => { boton.textContent = 'Agregar al carro'; }, 900);
}

function cambiar(k, d) {
  if (!cart[k]) return;
  cart[k].q += d;
  if (cart[k].q <= 0) delete cart[k];
  dibujarCarro();
}

function dibujarCarro() {
  elegirVendedor(false); /* si cambia el carro, se vuelve a confirmar */
  const ls = lineas();
  let total = 0, cant = 0;

  $('#lista').innerHTML = ls.map(v => {
    total += v.pr * v.q;
    cant += v.q;
    return `<li class="item-carro">
      <div>
        <div class="nombre">${v.nom}${v.t ? ' (' + v.t + ')' : ''}</div>
        <small>${soles(v.pr)} c/u · ${soles(v.pr * v.q)}</small>
      </div>
      <div class="cantidad" role="group" aria-label="Cantidad">
        <button type="button" data-chg="${v.k}" data-d="-1" aria-label="Quitar uno">−</button>
        <span>${v.q}</span>
        <button type="button" data-chg="${v.k}" data-d="1" aria-label="Agregar uno">+</button>
      </div>
    </li>`;
  }).join('') || '<li class="text-muted py-3">Tu carro está vacío. Agrega productos para armar tu pedido.</li>';

  $('#total').textContent = soles(total);
  $('#cnt').textContent = cant;
  $('#env').disabled = !cant;
  $('#vaciar').hidden = !cant;

  /* barra inferior para celulares */
  $('#barra-cant').textContent = cant + (cant === 1 ? ' producto' : ' productos');
  $('#barra-total').textContent = soles(total);
  $('#barra-carro').hidden = !cant;
  document.body.classList.toggle('con-barra', cant > 0);

  guardar();
}

function aviso(texto) {
  const cont = $('#avisos');
  const div = document.createElement('div');
  div.className = 'toast align-items-center text-white border-0';
  div.style.background = '#0e4a27';
  div.setAttribute('role', 'status');
  div.setAttribute('aria-live', 'polite');
  div.innerHTML = `<div class="d-flex"><div class="toast-body"></div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Cerrar"></button></div>`;
  $('.toast-body', div).textContent = texto;
  cont.appendChild(div);
  const t = new bootstrap.Toast(div, { delay: 1800 });
  div.addEventListener('hidden.bs.toast', () => div.remove());
  t.show();
}

/* ---------- Envío del pedido: correo (FormSubmit) con respaldo por WhatsApp ---------- */
function mensaje(tipo, html) {
  $('#msg').innerHTML = `<div class="alert alert-${tipo}" role="alert">${html}</div>`;
}

/* Muestra u oculta la elección del correo del vendedor */
function elegirVendedor(ver) {
  $('#elegir').hidden = !ver;
  $('#env').hidden = ver;
}

/* Paso 1: revisar los datos y preguntar a qué vendedor va el pedido */
function enviar(ev) {
  ev.preventDefault();
  const f = $('#fp');
  if (!f.checkValidity()) { f.classList.add('was-validated'); return; }
  if (!lineas().length) return;
  $('#msg').innerHTML = '';
  elegirVendedor(true);
  $('#elegir').scrollIntoView({ block: 'nearest' });
}

/* Paso 2: enviar el pedido al correo elegido */
async function mandar(correo) {
  elegirVendedor(false);
  const f = $('#fp');
  if (!f.checkValidity()) { f.classList.add('was-validated'); return; }

  const nombre = $('#nom').value.trim();
  const cel = $('#tel').value.trim();
  const ls = lineas();
  if (!ls.length) return;

  let total = 0;
  const detalle = ls.map(v => {
    total += v.pr * v.q;
    return `${v.q} x ${v.nom}${v.t ? ' (talla ' + v.t + ')' : ''} = ${soles(v.pr * v.q)}`;
  });

  const b = $('#env');
  b.disabled = true;
  b.textContent = 'Enviando...';

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20000);

  try {
    const r = await fetch('https://formsubmit.co/ajax/' + correo, {
      method: 'POST',
      signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        _subject: 'Nuevo pedido - ' + nombre,
        _template: 'table',
        _captcha: 'false',
        Cliente: nombre,
        Celular: cel,
        Pedido: detalle.join('\n'),
        Total: soles(total)
      })
    });
    const d = await r.json();
    if (d.success !== true && d.success !== 'true') throw new Error(d.message || 'no enviado');

    mensaje('success', '<strong>¡Pedido enviado a ' + correo + '!</strong> Te contactaremos pronto al ' + cel + '.');
    Object.keys(cart).forEach(k => delete cart[k]);
    f.reset();
    f.classList.remove('was-validated');
    dibujarCarro();
  } catch (e) {
    console.error('FormSubmit:', e);
    const texto = encodeURIComponent('Hola, quiero hacer este pedido:\n' + detalle.join('\n') + '\nTotal: ' + soles(total) + '\nNombre: ' + nombre + '\nCelular: ' + cel);
    mensaje('danger', 'No se pudo enviar el pedido por correo. <a class="alert-link" href="https://wa.me/' + CONF.wsp + '?text=' + texto + '" target="_blank" rel="noopener">Envíalo por WhatsApp</a> o llámanos al ' + CONF.tel + ' o al ' + CONF.tel2 + '.');
  } finally {
    clearTimeout(timer);
    b.textContent = 'Enviar pedido a la tienda';
    b.disabled = lineas().length === 0;
  }
}

/* ---------- Eventos ---------- */
function eventos() {
  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) return agregar(+add.dataset.add, add);

    const chg = e.target.closest('[data-chg]');
    if (chg) return cambiar(chg.dataset.chg, +chg.dataset.d);

    const chip = e.target.closest('.chip');
    if (chip) {
      elegirCategoria(chip.dataset.cat);
      return $('#catalogo').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    /* al ir a una sección, quitar filtros para que siempre se vea */
    const ir = e.target.closest('#nav .nav-link, .acceso');
    if (ir) {
      $('#buscar').value = '';
      elegirCategoria('todas');
      $$('#nav .nav-link').forEach(a => a.classList.toggle('activo', a.getAttribute('href') === ir.getAttribute('href')));
    }

    /* en celular, cerrar el menú al tocar un enlace */
    const enlace = e.target.closest('#nav .nav-link, #menu .btn');
    const menu = $('#menu');
    if (enlace && menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });

  $('#buscar').addEventListener('input', filtrar);
  $('#fp').addEventListener('submit', enviar);
  $$('.opcion-correo').forEach(b => b.addEventListener('click', () => {
    /* se revisan otra vez los datos por si se cambiaron */
    if (!$('#fp').checkValidity()) { $('#fp').classList.add('was-validated'); return elegirVendedor(false); }
    mandar(b.dataset.correo);
  }));
  $('#cancelar').addEventListener('click', () => elegirVendedor(false));
  $('#vaciar').addEventListener('click', () => {
    Object.keys(cart).forEach(k => delete cart[k]);
    dibujarCarro();
  });

  /* el celular solo acepta números y un máximo de 9 dígitos */
  $('#tel').addEventListener('input', e => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 9);
  });
}

/* ---------- Inicio ---------- */
armarPagina();
cargar();
dibujarCarro();
eventos();

if (location.protocol === 'file:') {
  mensaje('warning', 'Estás abriendo la página como archivo. Para que el correo funcione, súbela a un hosting (GitHub Pages, Netlify) o usa XAMPP.');
}
