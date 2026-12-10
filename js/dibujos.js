/* ==========================================================
   Fútbol Store · DIBUJOS DE RESPALDO (SVG)
   Se ven solo si falta la foto del producto en la carpeta img/
   ========================================================== */
'use strict';

let nId = 0;
const nuevoId = () => 'g' + (++nId);
const wrap = s => `<svg viewBox="0 0 100 100" aria-hidden="true">${s}</svg>`;
const fondo = a => `<rect width="100" height="100" fill="${a}"/>`;
const linea = (d, c = '#000', o = .25, w = .6, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-opacity="${o}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
const costura = (d, c = '#808080') => linea(d, c, .75, .35, 'stroke-dasharray="1.2 .9"');
const sombra = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="2.6" fill="#0b2415" opacity=".18"/>`;

/* Recorta el diseño con la silueta y le da volumen y textura de tela */
function pieza(d, x, tejido = true) {
  const c = nuevoId(), v = nuevoId(), l = nuevoId(), t = nuevoId();
  return `<defs>
    <clipPath id="${c}"><path d="${d}"/></clipPath>
    <linearGradient id="${v}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".38"/><stop offset=".25" stop-color="#000" stop-opacity="0"/><stop offset=".42" stop-color="#fff" stop-opacity=".2"/><stop offset=".65" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient>
    <linearGradient id="${l}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
    <pattern id="${t}" width="1.6" height="1.6" patternUnits="userSpaceOnUse"><circle cx=".5" cy=".5" r=".3" fill="#000" opacity=".13"/><circle cx="1.3" cy="1.3" r=".25" fill="#fff" opacity=".16"/></pattern>
  </defs><g clip-path="url(#${c})">${x}${tejido ? fondo(`url(#${t})`) : ''}${fondo(`url(#${v})`)}${fondo(`url(#${l})`)}</g><path d="${d}" fill="none" stroke="#000" stroke-opacity=".28" stroke-width=".6"/>`;
}

const SH = 'M35 12Q50 17 65 12L77 16Q84 19 87 25L95 41L81 48L74 37Q72 55 74 72L75 88Q50 93 25 88L26 72Q28 55 26 37L19 48L5 41L13 25Q16 19 23 16Z';
const polo = (a, b, d) => {
  const x = ['',
    [0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${11 + i * 12.4}" width="5.6" height="100" fill="${b}"/>`).join(''),
    `<rect y="46" width="100" height="14" fill="${b}"/><rect y="42.5" width="100" height="1.6" fill="${b}"/><rect y="62" width="100" height="1.6" fill="${b}"/>`,
    [[0, 0], [3.6, -2.2], [-3.6, 2.2]].slice(0, 3).map(([dx, dy]) => `<g stroke="${b}" stroke-width="2"><path d="M${7 + dx} ${34 + dy}L${22 + dx} ${42 + dy}"/><path d="M${93 - dx} ${34 + dy}L${78 - dx} ${42 + dy}"/></g>`).join(''),
    `<polygon points="22,94 22,73 78,26 78,47" fill="${b}"/>`][d];
  const puno = `<path d="M5 41L19 48L21 44.500L7 37.300Z" fill="${b}"/><path d="M95 41L81 48L79 44.500L93 37.300Z" fill="${b}"/>`;
  return sombra(50, 94, 29) + pieza(SH, fondo(a) + x + puno) +
    linea('M26 37Q27 27 30 15M74 37Q73 27 70 15') +
    linea('M31 48Q35 62 30 78M69 52Q65 66 71 80M42 80Q48 84 58 81', '#000', .14, 1.4) +
    costura('M26 85Q50 90 74 85') +
    `<path d="M35 12Q50 17 65 12Q61 24 50 24Q39 24 35 12Z" fill="#0b2415" opacity=".45"/>` +
    `<path d="M35 12Q39 25 50 25Q61 25 65 12L61.500 12.800Q59 21.500 50 21.500Q41 21.500 38.500 12.800Z" fill="${b}" stroke="#000" stroke-opacity=".3" stroke-width=".5"/>` +
    `<path d="M59 30h8v5q0 4-4 5.500q-4-1.500-4-5.500Z" fill="#fff" stroke="#14532d" stroke-width=".8"/><circle cx="63" cy="34.500" r="2" fill="#14532d"/>`;
};

const SP = 'M26 18Q50 15 74 18L77 30L85 79Q71 85 55 82L50 52L45 82Q29 85 15 79L23 30Z';
const short = (a, b) => sombra(50, 88, 34) +
  pieza(SP, fondo(a) + `<path d="M0 14H100V28Q50 24 0 28Z" fill="${b}"/><path d="M25 28L18 82" stroke="${b}" stroke-width="3.6"/><path d="M75 28L82 82" stroke="${b}" stroke-width="3.6"/>`) +
  [31, 36, 41, 46, 54, 59, 64, 69].map(x => linea(`M${x} 17.5V25.500`, '#000', .18, .5)).join('') +
  linea('M50 26V52', '#000', .35) + linea('M29 29Q32 40 24 46M71 29Q68 40 76 46', '#000', .3) +
  linea('M38 48Q32 62 35 76M62 48Q68 62 64 76', '#000', .13, 1.6) +
  costura('M17 75.500Q29 80.500 44 78.500M56 78.500Q71 80.500 83 75.500') +
  linea('M48 25Q44 31 45 39M52 25Q57 30 56 37', '#f1f5f2', 1, 1.1) + linea('M45 37.500V40M56 35.500V38', '#9ca3a0', 1, 1.8) +
  `<circle cx="48" cy="24" r=".9" fill="#333"/><circle cx="52" cy="24" r=".9" fill="#333"/>`;

/* Sombreado de tela tipo foto: volumen cilíndrico, tejido y costillas (coordenadas locales, centro en x=0) */
function tela(d, x, y0, y1) {
  const c = nuevoId(), g = nuevoId(), v = nuevoId(), k = nuevoId(), r = nuevoId();
  return `<defs>
    <clipPath id="${c}"><path d="${d}"/></clipPath>
    <linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="-16" y1="0" x2="16" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".17" stop-color="#000" stop-opacity=".08"/><stop offset=".36" stop-color="#fff" stop-opacity=".3"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset=".82" stop-color="#000" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity=".52"/></linearGradient>
    <linearGradient id="${v}" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${y1}"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".15" stop-color="#000" stop-opacity="0"/><stop offset=".85" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient>
    <pattern id="${k}" width="1.1" height="1.1" patternUnits="userSpaceOnUse"><path d="M0 0L.55 1.1L1.1 0" fill="none" stroke="#000" stroke-opacity=".2" stroke-width=".28"/></pattern>
    <pattern id="${r}" width="1.8" height="4" patternUnits="userSpaceOnUse"><rect width=".7" height="4" fill="#000" opacity=".22"/><rect x=".9" width=".5" height="4" fill="#fff" opacity=".14"/></pattern>
  </defs><g clip-path="url(#${c})">${x(r)}<rect x="-20" y="0" width="40" height="100" fill="url(#${k})"/><rect x="-20" y="0" width="40" height="100" fill="url(#${g})"/><rect x="-20" y="0" width="40" height="100" fill="url(#${v})"/></g><path d="${d}" fill="none" stroke="#000" stroke-opacity=".4" stroke-width=".5"/>`;
}
const costilla = (r, y, h) => `<rect x="-20" y="${y}" width="40" height="${h}" fill="url(#${r})"/>`;

function unaMedia(a, b, alta, grip) {
  const t = alta ? 5 : 38, m = t + (70 - t) * .55;
  const d = `M-15 ${t}Q0 ${t - 2} 15 ${t}L13.500 ${m}Q11.500 68 13 78Q15 91 6.500 94.500Q0 96.500 -6.500 94.500Q-15 91 -13 78Q-11.500 68 -13.500 ${m}Z`;
  const rayas = alta ? `<rect x="-20" y="${t + 14}" width="40" height="3" fill="${b}"/><rect x="-20" y="${t + 19.500}" width="40" height="3" fill="${b}"/>` : `<rect x="-20" y="${t}" width="40" height="7" fill="${b}"/>`;
  const dots = grip ? [0, 1, 2, 3].map(j => [0, 1, 2, 3, 4].map(i => `<circle cx="${-8 + i * 4}" cy="${79 + j * 4.200}" r="1.100" fill="${b}"/>`).join('')).join('') : '';
  return tela(d, r => `<rect x="-20" y="0" width="40" height="100" fill="${a}"/>${rayas}${costilla(r, t, 12)}${costilla(r, 64, 6)}
    <path d="M-14 87Q0 82 14 87V97H-14Z" fill="${b}" opacity=".9"/>${dots}
    <ellipse cx="0" cy="77" rx="6" ry="5" fill="#fff" opacity=".12"/>`, t, 96) +
    [-5, 0, 5].map(x => linea(`M${x} ${t + 14}v${alta ? 0 : 0}`, '#000', 0)).join('') +
    linea(`M-12.500 ${t + 3}Q0 ${t + 5.500} 12.500 ${t + 3}`, '#fff', .3, .5) +
    linea('M-11 66Q0 70 11 66M-10.500 71Q0 75 10.500 71', '#000', .25, .8) +
    linea(`M-9 ${m - 6}Q-6 ${m} -8.500 ${m + 8}`, '#000', .1, 1.600);
}
const media = (a, b, alta, grip) => sombra(50, 96, 40) +
  `<g transform="translate(31 ${alta ? 2 : 0})">${unaMedia(a, b, alta, grip)}</g><g transform="translate(68 ${alta ? 0 : 1}) scale(1.02)">${unaMedia(a, b, alta, grip)}</g>`;

function unaManga(a, b) {
  const d = 'M-14.500 8Q0 5 14.500 8Q15.500 34 13 58Q12 74 13.500 90Q0 93 -13.500 90Q-12 74 -13 58Q-15.500 34 -14.500 8Z';
  return tela(d, r => `<rect x="-20" y="0" width="40" height="100" fill="${a}"/><rect x="-20" y="5" width="40" height="17" fill="${b}"/><rect x="-20" y="26" width="40" height="2.600" fill="${b}"/>${costilla(r, 5, 18)}${costilla(r, 80, 12)}`, 5, 92) +
    linea('M-13 22Q0 25 13 22', '#fff', .3, .5) + linea('M-12 82Q0 85 12 82', '#000', .3, .6) +
    linea('M-9 40Q-6 58 -8.500 76M7 40Q9 58 8 76', '#000', .1, 1.600);
}
const manga = (a, b) => sombra(50, 95, 38) +
  `<g transform="translate(31 0) rotate(-2)">${unaManga(a, b)}</g><g transform="translate(68 2) rotate(2)">${unaManga(a, b)}</g>`;

const KD = 'M35 16Q50 8 65 16Q72 22 70 38L65 74Q62 87 50 88Q38 87 35 74L30 38Q28 22 35 16Z';
function unaCani(a, b, d) {
  const x = ['',
    `<path d="M43 0H57L54 100H46Z" fill="${b}"/>`,
    [0, 1, 2].map(i => [0, 1, 2, 3, 4].map(j => `<circle cx="${41 + i * 9}" cy="${24 + j * 13}" r="2.600" fill="${b}"/>`).join('')).join('')][d];
  return `<path d="${KD}" fill="#1f2a24" transform="translate(2.500 2.500)"/>` + pieza(KD, fondo(a) + x, false) +
    `<path d="${KD}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1" transform="translate(50 49) scale(.86) translate(-50 -49)"/>` +
    linea('M39 24Q35 36 39 58', '#fff', .6, 3.2) + linea('M43 80Q50 83 57 80M42 19Q50 15 58 19', '#000', .25, 1.2);
}
const cani = (a, b, d) => sombra(50, 92, 33) +
  `<g transform="translate(-19 1) rotate(-6 50 50)">${unaCani(a, b, d)}</g><g transform="translate(19 1) rotate(6 50 50)">${unaCani(a, b, d)}</g>`;

/* rollo de cinta visto en perspectiva */
const cinta = a => {
  const lado = 'M16 42A34 22 0 0 0 84 42V62A34 22 0 0 1 16 62Z';
  const cara = 'M16 42a34 22 0 1 0 68 0a34 22 0 1 0-68 0Z';
  return sombra(50, 87, 36) + pieza(lado, fondo(a)) + pieza(cara, fondo(a)) +
    `<ellipse cx="50" cy="42" rx="15" ry="9.500" fill="#b08a5a" stroke="#000" stroke-opacity=".35" stroke-width=".6"/>
     <ellipse cx="50" cy="43" rx="11.500" ry="6.800" fill="#5c4326"/><path d="M39.500 46Q50 52.500 60.500 46Q56 50.500 50 50.500Q44 50.500 39.500 46Z" fill="#e8f3ec"/>` +
    linea('M22 42a28 17.500 0 1 0 56 0a28 17.500 0 1 0-56 0', '#808080', .4, .4) + linea('M28 42a22 14 0 1 0 44 0a22 14 0 1 0-44 0', '#808080', .4, .4) +
    `<path d="M70 59Q81 55 84 50V70Q79 76 70 79Z" fill="${a}" stroke="#000" stroke-opacity=".35" stroke-width=".6"/>` + linea('M24 33Q34 23 52 22', '#fff', .55, 2.200);
};
/* dibujo de respaldo de zapatilla (se ve solo si falta la foto) */
const zapa = (a, b) => sombra(50, 78, 38) + pieza('M10 60Q12 38 30 36L40 28Q46 34 58 38L84 52Q94 56 92 66Q90 72 80 72H14Q10 70 10 60Z', fondo(a) + `<rect y="62" width="100" height="14" fill="${b}"/>`);
const DIBUJO = { polo, short, media, manga, cani, cinta, zapa };
