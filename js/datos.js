/* ==========================================================
   Fútbol Store · DATOS DE LA TIENDA
   Aquí se cambia: teléfonos, categorías, tallas y productos
   ========================================================== */
'use strict';

/* ---------- 1. Contacto (WhatsApp y teléfonos) ---------- */
const CONF = {
  wsp: '51934081336',
  tel: '934 081 336',
  tel2: '912 376 652'
};

/* ---------- 2. Categorías: [id, nombre que se muestra] ---------- */
const CATS = [
  ['medias', 'Medias'],
  ['polos', 'Polos'],
  ['shorts', 'Shorts'],
  ['cintas', 'Cintas'],
  ['precortadas', 'Medias pre cortadas'],
  ['canilleras', 'Canilleras cortas'],
  ['zapatillas', 'Zapatillas']
];

/* ---------- 3. Tallas que se pueden elegir ---------- */
const TALLAS = ['S', 'M', 'L', 'XL'];
/* Tallas que se pueden elegir en cada categoría */
const TALLAS_CAT = { polos: TALLAS, shorts: TALLAS, zapatillas: ['39', '40', '41', '42', '43'] };

/* ---------- 4. Productos: [categoría, nombre, precio S/, tipo, ...datos del dibujo] ---------- */
const P = [
  ['medias', 'Media grip corta negra', 29.9, 'media', '#111111', '#ffffff', 0, 1],
  ['medias', 'Media corta blanca', 29.9, 'media', '#ffffff', '#198754', 0],
  ['medias', 'Media grande roja', 34.9, 'media', '#c8102e', '#ffffff', 1],
  ['medias', 'Media grande azul', 34.9, 'media', '#0d47a1', '#ffffff', 1],
  ['medias', 'Media grande verde', 34.9, 'media', '#1b8a3c', '#ffffff', 1],
  ['polos', 'Polo blanco 3 franjas', 79.9, 'polo', '#ffffff', '#111111', 3],
  ['polos', 'Polo rojo rayas verticales', 74.9, 'polo', '#c8102e', '#ffffff', 1],
  ['polos', 'Polo azul franja horizontal', 74.9, 'polo', '#0d47a1', '#ffffff', 2],
  ['polos', 'Polo verde mangas con franjas', 69.9, 'polo', '#1b8a3c', '#ffffff', 3],
  ['polos', 'Polo amarillo banda diagonal', 79.9, 'polo', '#f9c80e', '#111111', 4],
  ['polos', 'Polo negro cuello blanco', 69.9, 'polo', '#111111', '#ffffff', 0],
  ['shorts', 'Short negro con diseño', 49.9, 'short', '#111111', '#9e9e9e'],
  ['shorts', 'Short blanco', 49.9, 'short', '#ffffff', '#198754'],
  ['shorts', 'Short azul', 49.9, 'short', '#0d47a1', '#ffffff'],
  ['shorts', 'Short rojo', 49.9, 'short', '#c8102e', '#111111'],
  ['shorts', 'Short amarillo', 49.9, 'short', '#f9c80e', '#111111'],
  ['cintas', 'Cinta verde', 18.9, 'cinta', '#3cb043'],
  ['cintas', 'Cinta roja', 18.9, 'cinta', '#d62828'],
  ['cintas', 'Cinta blanca', 18.9, 'cinta', '#f5f5f5'],
  ['cintas', 'Cinta negra', 18.9, 'cinta', '#222222'],
  ['cintas', 'Cinta amarilla', 18.9, 'cinta', '#f9c80e'],
  ['cintas', 'Cinta azul', 18.9, 'cinta', '#1565c0'],
  ['precortadas', 'Media pre cortada blanca', 24.9, 'manga', '#ffffff', '#c8c8c8'],
  ['precortadas', 'Media pre cortada negra', 24.9, 'manga', '#111111', '#ffffff'],
  ['precortadas', 'Media pre cortada roja', 24.9, 'manga', '#c8102e', '#ffffff'],
  ['precortadas', 'Media pre cortada azul', 24.9, 'manga', '#0d47a1', '#ffffff'],
  ['precortadas', 'Media pre cortada amarilla', 24.9, 'manga', '#f9c80e', '#111111'],
  ['precortadas', 'Media pre cortada verde', 24.9, 'manga', '#1b8a3c', '#ffffff'],
  ['canilleras', 'Canillera corta negra', 34.9, 'cani', '#111111', '#ffffff', 0],
  ['canilleras', 'Canillera corta blanca lisa', 34.9, 'cani', '#f5f5f5', '#111111', 0],
  ['canilleras', 'Canillera corta azul con franja', 34.9, 'cani', '#0d47a1', '#ffffff', 1],
  ['canilleras', 'Canillera corta roja con puntos', 37.9, 'cani', '#c8102e', '#ffffff', 2],
  ['canilleras', 'Canillera corta verde con franja', 34.9, 'cani', '#1b8a3c', '#ffffff', 1],
  ['zapatillas', 'Zapatilla Deportiva lii rojo negro', 129.9, 'zapa', '#111111', '#c8102e'],
  ['zapatillas', 'Zapatilla Futbol Chimpun - Hombre', 129.9, 'zapa', '#c8102e', '#111111'],
  ['zapatillas', 'Zapatilla Futbol Mujer - Rosa', 129.9, 'zapa', '#f4a6c0', '#ffffff'],
  ['zapatillas', 'Zapatillas New Athletic Football Slabs89 Blanco Con Rojo Juvenil', 129.9, 'zapa', '#ffffff', '#111111'],
  ['zapatillas', 'Nike Jr. Mercurial Vapor 15 Academy', 319.9, 'zapa', '#ff2d8a', '#b7f000']
];

/* ---------- 5. Fotos ---------- */
/* Fotos reales: ponlas en la carpeta img/ con nombres como medias-1.jpg. Si no existen, se ve el dibujo. */
const EXT = '.jpg';
const contador = {};
P.forEach(p => {
  contador[p[0]] = (contador[p[0]] || 0) + 1;
  p.src = `img/${p[0]}-${contador[p[0]]}${EXT}`;
});
