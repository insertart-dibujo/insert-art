/* INSERT ART · EPVA 1.º ESO · Nivel 02 · Pictogramas del aula
   Teoría en 3 días, juegos (escalera de iconicidad, icono/símbolo/pictograma, figura y fondo,
   juego de escuadras, detective de la señal, retícula), trazados animados y evaluación formativa.
   Todo lo que se marca se guarda solo en el navegador del alumno. */
(function () {
  const NS = 'EPVA1N2', KEY = 'insertart-epva1-n2-';
  const { G, S } = window.GEO;
  const P = G.P;
  const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(KEY + k)) ?? d; } catch (e) { return d; } };
  const guardar = (k, v) => { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) { } };
  const lang = () => (window.I18N && window.I18N.lang) || 'es';
  const T = k => { const tr = (window[NS] || {})[lang()]; return (tr && tr[k]) || ES[k]; };
  const sfx = n => { if (window.SFX && window.SFX[n]) window.SFX[n](); };
  const svg = (vb, inner, label, cl = '') => `<svg class="fig-ep fig-p2 ${cl}" viewBox="0 0 ${vb[0]} ${vb[1]}" role="img" aria-label="${label}">${inner}</svg>`;
  const tx = (x, y, s, a = 'middle', cl = 'p2-t') => `<text class="${cl}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;

  /* ---------- dibujos propios: una taza vista de más real a más abstracta ---------- */
  const TAZA = [
    /* 1 · dibujo realista (sombras y reflejos) */
    `<defs><linearGradient id="p2g" x1="0" x2="1"><stop offset="0" stop-color="#9aa3b5"/><stop offset=".45" stop-color="#f3efe6"/><stop offset="1" stop-color="#6b7183"/></linearGradient></defs>
     <ellipse cx="50" cy="88" rx="34" ry="6" fill="#000" opacity=".35"/><path d="M24 30 H76 V74 Q76 86 50 86 Q24 86 24 74 Z" fill="url(#p2g)" stroke="#3b3f4a" stroke-width="1.5"/>
     <ellipse cx="50" cy="30" rx="26" ry="6" fill="#4b3a2e" stroke="#3b3f4a" stroke-width="1.5"/><path d="M76 40 q16 0 16 14 t-16 14" fill="none" stroke="#8b92a4" stroke-width="6"/><path d="M34 38 V74" stroke="#fff" stroke-width="3" opacity=".6"/>
     <path d="M42 22 q-4 -8 2 -14 M54 22 q-4 -8 2 -14" stroke="#cfd3dc" stroke-width="2" fill="none" opacity=".8"/>`,
    /* 2 · dibujo de línea */
    `<path d="M24 30 H76 V74 Q76 86 50 86 Q24 86 24 74 Z" fill="none" stroke="#f3efe6" stroke-width="2.5"/><ellipse cx="50" cy="30" rx="26" ry="6" fill="none" stroke="#f3efe6" stroke-width="2.5"/><path d="M76 40 q16 0 16 14 t-16 14" fill="none" stroke="#f3efe6" stroke-width="2.5"/><path d="M42 22 q-4 -8 2 -14 M54 22 q-4 -8 2 -14" stroke="#f3efe6" stroke-width="2" fill="none"/>`,
    /* 3 · silueta */
    `<path d="M24 26 H76 V74 Q76 86 50 86 Q24 86 24 74 Z" fill="#f3efe6"/><path d="M76 40 q16 0 16 14 t-16 14" fill="none" stroke="#f3efe6" stroke-width="7"/>`,
    /* 4 · pictograma geométrico */
    `<rect x="26" y="34" width="44" height="46" rx="4" fill="#f3efe6"/><path d="M70 46 h12 v20 h-12" fill="none" stroke="#f3efe6" stroke-width="7"/><path d="M38 16 v10 M50 12 v14 M62 16 v10" stroke="#f3efe6" stroke-width="5" stroke-linecap="round"/>`,
    /* 5 · signo abstracto */
    `<rect x="30" y="40" width="40" height="40" fill="#f3efe6"/><circle cx="78" cy="60" r="7" fill="none" stroke="#f3efe6" stroke-width="5"/>`
  ];
  const tazaSVG = (k, w = 100) => `<svg viewBox="0 0 100 100" width="${w}" height="${w}" aria-hidden="true">${TAZA[k]}</svg>`;

  /* ---------- señales ---------- */
  const SEN = {
    obl: (c = '#2f6fd0') => `<circle cx="50" cy="50" r="42" fill="${c}"/>`,
    pro: () => `<circle cx="50" cy="50" r="38" fill="#fff" stroke="#d9161e" stroke-width="9"/><path d="M23 23 L77 77" stroke="#d9161e" stroke-width="9"/>`,
    adv: () => `<path d="M50 10 L92 86 H8 Z" fill="#ffd400" stroke="#111" stroke-width="6" stroke-linejoin="round"/>`,
    inf: () => `<rect x="8" y="8" width="84" height="84" rx="4" fill="#1f9e3a"/>`
  };
  const GLIFO = {
    pincel: c => `<g transform="rotate(45 50 50)" fill="${c}"><rect x="46" y="18" width="8" height="34" rx="2"/><rect x="44" y="52" width="12" height="8"/><path d="M44 60 H56 L50 78 Z"/></g>`,
    mano: c => `<g fill="${c}"><rect x="38" y="44" width="26" height="30" rx="6"/><rect x="38" y="26" width="6" height="22" rx="3"/><rect x="46" y="22" width="6" height="24" rx="3"/><rect x="54" y="24" width="6" height="22" rx="3"/><rect x="62" y="32" width="6" height="18" rx="3"/><rect x="26" y="48" width="16" height="6" rx="3" transform="rotate(-30 34 51)"/></g>`,
    gota: c => `<path d="M50 20 C40 38 32 48 32 60 a18 18 0 0 0 36 0 C68 48 60 38 50 20 Z" fill="${c}"/>`,
    excl: c => `<g fill="${c}"><rect x="45" y="32" width="10" height="30" rx="3"/><circle cx="50" cy="72" r="5.5"/></g>`,
    flecha: c => `<path d="M24 44 H56 V32 L80 50 L56 68 V56 H24 Z" fill="${c}"/>`
  };
  const senal = (tipo, glifo, w = 90) => {
    const col = { obl: '#fff', pro: '#111', adv: '#111', inf: '#fff' }[tipo];
    const g = glifo ? GLIFO[glifo](col) : '';
    const sc = tipo === 'pro' ? `<g transform="translate(50 50) scale(.78) translate(-50 -50)">${g}</g>` : tipo === 'adv' ? `<g transform="translate(50 60) scale(.62) translate(-50 -50)">${g}</g>` : g;
    return `<svg viewBox="0 0 100 100" width="${w}" height="${w}" aria-hidden="true">${SEN[tipo]()}${sc}${tipo === 'pro' ? '<path d="M23 23 L77 77" stroke="#d9161e" stroke-width="9"/>' : ''}</svg>`;
  };

  /* ---------- figuras ---------- */
  function figComunica(L) {
    const caja = (x, t, s) => `<g transform="translate(${x} 30)"><rect width="150" height="80" rx="10" class="p2-box"/>${tx(75, 34, L(t), 'middle', 'p2-h')}${tx(75, 58, L(s), 'middle', 'p2-s')}</g>`;
    const fl = x => `<path d="M${x} 70 h40" class="p2-ar"/><path d="M${x + 40} 70 l-9 -6 v12 z" class="p2-arh"/>`;
    return svg([600, 170], caja(10, 'Emisor', 'quien hace la señal') + fl(162) + caja(222, 'Mensaje', 'lo que dice') + fl(374) + caja(434, 'Receptor', 'quien la ve') +
      tx(300, 150, L('El código (formas, colores, dibujos) tiene que conocerlo el emisor y el receptor.'), 'middle', 'p2-s'), L('Elementos de la comunicación visual'));
  }
  function figEscala(L) {
    const n = ['Dibujo realista', 'Dibujo de línea', 'Silueta', 'Pictograma', 'Signo abstracto'];
    return svg([620, 200], TAZA.map((t, k) => `<g transform="translate(${10 + k * 122} 10)"><rect width="110" height="110" rx="8" class="p2-box"/><g transform="translate(5 5)">${t}</g>${tx(55, 140, L(n[k]), 'middle', 'p2-s')}</g>`).join('') +
      `<path d="M20 172 H600" class="p2-ar"/><path d="M600 172 l-10 -6 v12z" class="p2-arh"/>` + tx(20, 192, L('más parecido a la realidad (más icónico)'), 'start', 'p2-s') + tx(600, 192, L('más abstracto'), 'end', 'p2-s'),
      L('Escala de iconicidad de una taza: de más realista a más abstracta'));
  }
  function figPercepcion(L) {
    /* figura-fondo: dos perfiles enfrentados forman una copa (dibujo propio) */
    const copa = `<rect x="0" y="0" width="180" height="170" class="p2-fill"/><path d="M40 8 C50 20 46 36 54 46 L70 62 L60 70 C64 76 64 80 58 84 C64 88 62 94 56 98 C58 108 52 116 46 126 C42 140 40 152 40 165 H140 C140 152 138 140 134 126 C128 116 122 108 124 98 C118 94 116 88 122 84 C116 80 116 76 120 70 L110 62 L126 46 C134 36 130 20 140 8 Z" fill="#141218"/>`;
    const cierre = `<g transform="translate(220 10)"><path d="M75 10 A65 65 0 0 1 140 75" class="p2-line"/><path d="M140 95 A65 65 0 0 1 95 140" class="p2-line"/><path d="M55 140 A65 65 0 0 1 10 95" class="p2-line"/><path d="M10 55 A65 65 0 0 1 55 10" class="p2-line"/></g>`;
    const simple = `<g transform="translate(420 15)"><rect x="20" y="20" width="110" height="110" class="p2-line"/><circle cx="75" cy="75" r="40" class="p2-line"/></g>`;
    return svg([600, 210], copa + tx(90, 196, L('Figura y fondo')) + cierre + tx(295, 196, L('Cierre')) + simple + tx(495, 196, L('Simplicidad')),
      L('Principios de la percepción: figura y fondo, cierre y simplicidad'));
  }
  function figUtiles(L) {
    const esc = `<g transform="translate(20 20)"><path d="M0 150 V0 L150 150 Z" class="p2-tool"/>${tx(30, 140, '90º', 'middle', 'p2-s')}${tx(20, 40, '45º', 'middle', 'p2-s')}${tx(115, 140, '45º', 'middle', 'p2-s')}${tx(75, 178, L('Escuadra'), 'middle', 'p2-h')}</g>`;
    const car = `<g transform="translate(210 20)"><path d="M0 150 V0 L87 150 Z" class="p2-tool"/>${tx(22, 140, '90º', 'middle', 'p2-s')}${tx(14, 36, '30º', 'middle', 'p2-s')}${tx(66, 140, '60º', 'middle', 'p2-s')}${tx(44, 178, L('Cartabón'), 'middle', 'p2-h')}</g>`;
    const comp = `<g transform="translate(400 20)"><path d="M75 0 L40 150 M75 0 L110 150" class="p2-line"/><circle cx="75" cy="6" r="8" class="p2-tool"/><path d="M110 150 l-4 -14 h8 z" fill="#f3efe6"/>${tx(75, 178, L('Compás'), 'middle', 'p2-h')}</g>`;
    return svg([600, 210], esc + car + comp, L('Escuadra, cartabón y compás'));
  }
  function figCirc(L) {
    const O = P(160, 120), r = 90, A = G.polar(O, r, 200), B = G.polar(O, r, 20), C1 = G.polar(O, r, 250), C2 = G.polar(O, r, 320);
    const lbl = (x, y, s) => tx(x, y, L(s), 'start', 'p2-s');
    return svg([600, 250], S.circ(O, r, 'p2-line') + `<path d="M${A.x} ${A.y}L${B.x} ${B.y}" class="p2-k1"/><path d="M${O.x} ${O.y}L${G.polar(O, r, 90).x} ${G.polar(O, r, 90).y}" class="p2-k2"/><path d="M${C1.x} ${C1.y}L${C2.x} ${C2.y}" class="p2-k3"/>` +
      S.arc(O, r + 10, 250, 320, 'p2-k4') + `<circle cx="${O.x}" cy="${O.y}" r="5" fill="#f3efe6"/>` +
      `<g transform="translate(330 40)"><rect width="14" height="4" y="-4" class="p2-c1"/>${lbl(22, 0, 'Diámetro: atraviesa por el centro')}<rect width="14" height="4" y="36" class="p2-c2"/>${lbl(22, 40, 'Radio: del centro a la curva')}<rect width="14" height="4" y="76" class="p2-c3"/>${lbl(22, 80, 'Cuerda: une dos puntos de la curva')}<rect width="14" height="4" y="116" class="p2-c4"/>${lbl(22, 120, 'Arco: un trozo de la curva')}${lbl(0, 160, '● Centro: donde pinchas el compás')}</g>`,
      L('Elementos de la circunferencia'));
  }
  function figGeometrizar(L) {
    const org = `<g transform="translate(20 20)"><path d="M40 150 C30 110 20 90 26 70 C30 58 40 60 42 70 L44 40 C44 30 56 30 56 40 L58 30 C58 20 70 20 70 30 L72 36 C72 26 84 26 84 36 L84 60 C88 50 100 54 96 66 C90 90 86 120 80 150 Z" class="p2-line"/>${tx(60, 178, L('Forma orgánica'), 'middle', 'p2-s')}</g>`;
    const geo = `<g transform="translate(210 20)"><rect x="30" y="76" width="60" height="70" rx="8" class="p2-line"/><rect x="34" y="34" width="12" height="46" rx="6" class="p2-line"/><rect x="50" y="24" width="12" height="54" rx="6" class="p2-line"/><rect x="66" y="30" width="12" height="48" rx="6" class="p2-line"/><rect x="82" y="46" width="12" height="36" rx="6" class="p2-line"/><rect x="6" y="84" width="34" height="12" rx="6" transform="rotate(-35 23 90)" class="p2-line"/>${tx(60, 178, L('Geometrizada'), 'middle', 'p2-s')}</g>`;
    const pic = `<g transform="translate(410 20)">${senal('obl', 'mano', 150).replace('<svg ', '<svg x="-15" y="0" ')}${tx(60, 178, L('Pictograma'), 'middle', 'p2-s')}</g>`;
    const fl = x => `<path d="M${x} 95 h36" class="p2-ar"/><path d="M${x + 36} 95 l-9 -6 v12z" class="p2-arh"/>`;
    return svg([600, 210], org + fl(150) + geo + fl(340) + pic, L('Geometrizar: de la mano real al pictograma'));
  }
  function figFotosPicto(L) {
    const F = [['jeroglificos-seti', 'Jeroglíficos de la tumba de Seti I', 'Egipto, hacia 1290-1279 a. C. Relieve pintado', 'Hieroglyphs_from_the_tomb_of_Seti_I.jpg'],
      ['aiga-aseos', 'Aseos · AIGA', 'Roger Cook y Don Shanosky para el Departamento de Transporte de EE. UU., 1974', 'Aiga_toilets_inv.svg'],
      ['aiga-extintor', 'Extintor · AIGA', 'AIGA, 1974-1979', 'Aiga_fire_extinguisher.svg'],
      ['iso-salida-emergencia', 'Salida de emergencia', 'Diseño de Yukio Ota (1979); hoy, norma ISO 7010', 'ISO_7010_E002.svg']];
    return `<div class="e1-fotos" role="group" aria-label="${L('Pictogramas de autor')}">${F.map(([id, t, d, f]) => `<figure class="e1-foto"><a href="https://commons.wikimedia.org/wiki/File:${f}" target="_blank" rel="noopener noreferrer"><img src="img/epva1/${id}.jpg" alt="${L(t)}" loading="lazy"></a><figcaption><b>${L(t)}</b><br>${L(d)}<br><small>${L('Dominio público')} · Wikimedia Commons</small></figcaption></figure>`).join('')}</div>`;
  }
  function figCodigo(L) {
    const it = [['pro', 'Prohibición', 'círculo rojo con barra', 'no lo hagas'], ['obl', 'Obligación', 'círculo azul', 'debes hacerlo'], ['adv', 'Advertencia', 'triángulo amarillo', '¡cuidado!'], ['inf', 'Información', 'cuadrado verde', 'salvamento, salida']];
    return svg([620, 200], it.map(([k, n, f, q], i) => `<g transform="translate(${15 + i * 152} 10)"><g transform="translate(20 0)">${senal(k, k === 'adv' ? 'excl' : k === 'inf' ? 'flecha' : k === 'obl' ? 'mano' : 'pincel', 100)}</g>${tx(70, 128, L(n), 'middle', 'p2-h')}${tx(70, 150, L(f), 'middle', 'p2-s')}${tx(70, 172, '«' + L(q) + '»', 'middle', 'p2-s')}</g>`).join(''),
      L('Código de las señales de seguridad: forma y color'));
  }
  function figReticula(L) {
    const cuad = (x, ok) => { let g = ''; for (let i = 1; i < 6; i++) g += `<path d="M${x + i * 25} 10 V160 M${x} ${10 + i * 25} H${x + 150}" class="p2-grid"/>`;
      const fig = ok ? `<circle cx="${x + 75}" cy="85" r="55" fill="#2f6fd0"/><g transform="translate(${x + 25} 35)">${GLIFO.gota('#fff').replace('<path', '<path transform="scale(1)"')}</g>`
        : `<circle cx="${x + 110}" cy="50" r="38" fill="#2f6fd0"/><g transform="translate(${x + 72} 8) scale(.75)">${GLIFO.gota('#fff')}</g>`;
      return `<rect x="${x}" y="10" width="150" height="150" class="p2-line"/>${g}<path d="M${x} 10 L${x + 150} 160 M${x + 150} 10 L${x} 160" class="p2-dash"/>${fig}`; };
    return svg([600, 210], cuad(60, true) + tx(135, 190, L('✔ Centrada, con margen y equilibrada')) + cuad(390, false) + tx(465, 190, L('✘ Descentrada y sin margen')), L('Composición en la retícula'));
  }
  const figJuego = k => () => `<div class="mix-game p2-game" data-p2="${k}"></div>`;

  /* ---------- construcciones animadas ---------- */
  const tri = (pts, cl = 'g-aux') => S.poly(pts, cl);
  const players = {
    paralelas(L) {
      const r0 = 300;
      const esc = dy => [P(250, r0 - dy), P(370, r0 - dy), P(250, r0 - 120 - dy)];
      const car = [P(250, r0 + 40), P(250, r0 - 230), P(110, r0 + 40)];
      return { title: L('Paralelas con escuadra y cartabón'), vb: [600, 420], yt: 'https://www.youtube.com/watch?v=wFNh_wx_79o', steps: [
        { t: L('Apoya un lado corto (cateto) de la escuadra sobre la recta r.'), d: [S.seg(P(60, r0), P(560, r0), 'g-data'), S.txt(P(575, r0 + 5), 'r', 'g-lbl'), tri(esc(0))] },
        { t: L('Pega el cartabón al otro cateto de la escuadra, como si fuera una regla. El cartabón no se mueve.'), d: [tri(car, 'g-arc')] },
        { t: L('Desliza la escuadra sobre el cartabón y traza rectas. Todas son paralelas a r.'), d: [tri(esc(60)), tri(esc(120)), S.seg(P(60, r0 - 60), P(560, r0 - 60), 'g-res'), S.seg(P(60, r0 - 120), P(560, r0 - 120), 'g-res'), S.seg(P(60, r0 - 180), P(560, r0 - 180), 'g-res')] }
      ] };
    },
    perpendicular(L) {
      const r0 = 330;
      return { title: L('Perpendicular con escuadra y cartabón'), vb: [600, 420], yt: 'https://www.youtube.com/watch?v=wFNh_wx_79o', steps: [
        { t: L('Apoya la escuadra con un lado corto (cateto) sobre la recta r.'), d: [S.seg(P(60, r0), P(560, r0), 'g-data'), S.txt(P(575, r0 + 5), 'r', 'g-lbl'), tri([P(200, r0), P(340, r0), P(200, r0 - 140)])] },
        { t: L('Pega el cartabón al otro cateto de la escuadra.'), d: [tri([P(195, r0 + 40), P(195, r0 - 200), P(60, r0 + 40)], 'g-arc')] },
        { t: L('Gira la escuadra sin mover el cartabón y apóyala en él. Traza: la recta forma 90º con r.'), d: [S.seg(P(200, 60), P(200, 400), 'g-res'), S.ra(P(200, r0), P(1, 0), P(0, -1), 16, 'g-aux')] }
      ] };
    },
    mediatriz(L) {
      const A = P(150, 230), B = P(450, 230), r = 200;
      const [Q, Pp] = G.cc(A, r, B, r).sort((a, b) => b.y - a.y), M = P(300, 230);
      return { title: L('Mediatriz de un segmento'), vb: [600, 420], yt: 'https://www.youtube.com/watch?v=TxvC6A587rM', steps: [
        { t: L('Dibuja el segmento AB.'), d: [S.seg(A, B, 'g-data'), S.pt(A, 'A', -20, 6), S.pt(B, 'B', 10, 6)] },
        { t: L('Con centro en A y una abertura mayor que la mitad de AB, traza un arco por encima y otro por debajo.'), d: [S.mark(A, Pp, 14), S.mark(A, Q, 14)] },
        { t: L('Con centro en B y la misma abertura, traza otros dos arcos. Se cortan en P y Q.'), d: [S.mark(B, Pp, 14), S.mark(B, Q, 14), S.pt(Pp, 'P', 10, -6), S.pt(Q, 'Q', 10, 18)] },
        { t: L('Une P y Q: es la mediatriz. Corta a AB en su punto medio M y forma 90º con él. Sirve para centrar tu pictograma.'), d: [S.line(Pp, Q, 20, 20, 'g-res'), S.ra(M, P(1, 0), P(0, -1), 16, 'g-aux'), S.pt(M, 'M', -24, 22)] }
      ] };
    },
    bisectriz(L) {
      const V = P(110, 330), E1 = G.polar(V, 420, 0), E2 = G.polar(V, 420, -90), r = 170, M = G.polar(V, r, 0), N = G.polar(V, r, -90);
      const Pp = G.cc(M, 150, N, 150).sort((a, b) => G.dist(V, b) - G.dist(V, a))[0];
      return { title: L('Bisectriz de un ángulo recto: la barra de prohibición (45º)'), vb: [600, 420], yt: 'https://www.youtube.com/watch?v=1b8GPGamYfI', steps: [
        { t: L('Dibuja un ángulo recto con vértice V.'), d: [S.seg(V, E1, 'g-data'), S.seg(V, E2, 'g-data'), S.pt(V, 'V', -22, 8)] },
        { t: L('Con centro en V traza un arco que corte los dos lados en M y N.'), d: [S.arc(V, r, -96, 6), S.pt(M, 'M', 6, 22), S.pt(N, 'N', -26, -6)] },
        { t: L('Con centro en M y en N y la misma abertura, traza dos arcos que se corten en P.'), d: [S.mark(M, Pp, 14), S.mark(N, Pp, 14), S.pt(Pp, 'P', 16, -14)] },
        { t: L('Une V con P: es la bisectriz. Divide el ángulo recto en dos de 45º, como la barra de una señal de prohibición.'), d: [S.line(V, Pp, 0, 160, 'g-res')] }
      ] };
    },
    thales(L) {
      const A = P(70, 330), B = P(530, 330), n = 5, step = 78, a = -32;
      const marks = [...Array(n)].map((_, k) => G.polar(A, step * (k + 1), a));
      const d = G.sub(B, marks[n - 1]), divs = marks.slice(0, n - 1).map(m => G.ll(m, d, A, P(1, 0)));
      return { title: L('Dividir un segmento en partes iguales (teorema de Thales)'), vb: [600, 400], yt: 'https://www.youtube.com/watch?v=dqWRtHWI0-c', steps: [
        { t: L('Dibuja el segmento AB que quieres dividir (por ejemplo, en 5 partes).'), d: [S.seg(A, B, 'g-data'), S.pt(A, 'A', -10, 26), S.pt(B, 'B', 4, 26)] },
        { t: L('Desde A traza una semirrecta auxiliar con cualquier inclinación.'), d: [S.seg(A, G.polar(A, step * n + 50, a), 'g-aux')] },
        { t: L('Con el compás, lleva sobre ella 5 medidas iguales: 1, 2, 3, 4 y 5.'), d: marks.map((m, k) => S.mark(k ? marks[k - 1] : A, m, 10) + S.pt(m, String(k + 1), -6, -12)) },
        { t: L('Une la última marca (5) con B.'), d: [S.seg(marks[n - 1], B, 'g-main')] },
        { t: L('Traza paralelas a esa recta por las demás marcas (con escuadra y cartabón). AB queda dividido en 5 partes iguales.'), d: marks.slice(0, n - 1).map((m, k) => S.seg(m, divs[k], 'g-main')).concat(divs.map(p => S.pt(p, '', 0, 0, 'res'))) }
      ] };
    }
  };

  const ES = {
    t: {},
    ui: {
      indice: 'Índice', tocAria: 'Índice de la teoría', cuadernoLabel: 'En tu cuaderno de artista:', misionK: 'MISIÓN',
      diasIntro: 'La teoría está repartida en <b>tres días</b>, uno por sesión. Cada día se lee o se explica en clase en <b>15 minutos como máximo</b> y te prepara para la actividad de esa sesión. Los vídeos de «Para ver más» son para ampliar en casa.',
      diaK: 'DÍA', minutos: '15 min', prepara: 'Te prepara para', actK: 'Actividad',
      dias: ['Las imágenes que hablan', 'Trazar con precisión', 'Del objeto a la señal'],
      saberK: 'Saber básico', verMas: 'Para ver más (en casa)', abreYT: 'Se abre en YouTube',
      subt: 'Los vídeos están en español. En YouTube puedes activar los subtítulos y traducirlos automáticamente a tu idioma.',
      videosT: 'Vídeos de la unidad', videosP: 'Todos los vídeos de la teoría, ordenados por días. Se abren en YouTube.',
      enlacesT: 'Para mirar y aprender',
      recIntro: '<b>Material:</b> cuaderno de artista, lápiz duro (2H) y blando (HB), goma, sacapuntas, regla, escuadra, cartabón, compás, rotulador negro fino, lápices de colores o rotuladores y la plantilla de la actividad 2.'
    },
    enlaces: [
      ['ARASAAC · Pictogramas', 'https://arasaac.org/', 'Miles de pictogramas pensados para que todo el mundo se comunique. Fíjate en lo simples que son.'],
      ['INSST · Señalización de seguridad', 'https://www.insst.es/', 'El organismo oficial que explica las señales de seguridad: forma, color y significado.']
    ],
    sec: {
      comunica: ['Las imágenes también hablan', h => `
        <p class="def">Una <b>señal</b> comunica sin palabras. El <b>lenguaje visual</b> usa formas, colores y dibujos para decir cosas, y lo entiende gente que habla idiomas distintos.</p>
        ${h.fig('comunica')}
        <ul class="cards3">
          <li><b>Finalidad informativa</b><span>Te dice algo: «aquí están los aseos».</span></li>
          <li><b>Finalidad comunicativa</b><span>Te pide que hagas algo: «lávate las manos».</span></li>
          <li><b>Finalidad expresiva y estética</b><span>Transmite emociones o busca la belleza, como un cuadro.</span></li>
        </ul>
        <p class="tip">Una señal tiene <b>significante</b> (lo que ves: un círculo azul con una mano) y <b>significado</b> (lo que quiere decir: «lávate las manos»).</p>`],
      signos: ['Icono, símbolo y pictograma', h => `
        <ul class="cual cual3">
          <li><b>Icono</b><span>Se parece a lo que representa: el dibujo de una taza.</span></li>
          <li><b>Símbolo</b><span>No se parece: hay que aprender lo que significa. El corazón = amor, la paloma = paz.</span></li>
          <li><b>Pictograma</b><span>Un icono muy simplificado, hecho para que se entienda de un vistazo y en cualquier idioma.</span></li>
        </ul>
        ${h.fig('juegoSignos')}`],
      pictoarte: ['Pictogramas con historia: del jeroglífico al diseño', h => `
        <p>Los pictogramas no son solo señales: son <b>diseño gráfico</b>, una manifestación artística que vemos cada día sin darnos cuenta. Tienen una larga historia:</p>
        <ul class="cards3">
          <li><b>Hace más de 3000 años</b><span>Los escribas egipcios escribían con <strong>jeroglíficos</strong>: muchos son pictogramas de aves, ojos o cestas, pintados y tallados en tumbas como la de Seti I.</span></li>
          <li><b>Múnich 1972</b><span>El diseñador alemán <strong>Otl Aicher</strong> creó los pictogramas de los Juegos Olímpicos sobre una retícula, solo con líneas rectas a 90º y 45º. Son el modelo de los pictogramas actuales.</span></li>
          <li><b>1974-1979</b><span><strong>Roger Cook y Don Shanosky</strong> (AIGA) diseñaron para los aeropuertos y estaciones de EE. UU. 50 pictogramas libres de derechos: aseos, extintor, salida… Por eso los ves en todo el mundo.</span></li>
        </ul>
        <p>La <b>salida de emergencia</b> verde, con un hombrecillo que corre hacia una puerta, la diseñó el japonés <b>Yukio Ota</b> en 1979 y hoy es una norma internacional (ISO 7010).</p>
        ${h.fig('fotosPicto')}
        ${h.cuaderno('elige uno de estos pictogramas de autor para el ejercicio 2 de la actividad 1.')}`],
      iconicidad: ['Iconicidad y abstracción', h => `
        <p class="def">La <b>iconicidad</b> es cuánto se parece una imagen a la realidad. Cuanto más se parece, más <b>icónica</b>; cuanto menos, más <b>abstracta</b>.</p>
        ${h.fig('escala')}
        <p>Un pictograma usa solo <b>punto, línea y plano</b>: quita los detalles y deja lo imprescindible para reconocer el objeto.</p>
        <p class="tip"><b>Lectura objetiva y subjetiva:</b> lo que se ve («una taza con vapor») es la <b>denotación</b>; lo que te sugiere («cafetería, descanso») es la <b>connotación</b>.</p>
        ${h.fig('juegoEscalera')}`],
      percepcion: ['Cómo mira el ojo', h => `
        <p>Antes de pensar, el ojo organiza lo que ve. Los pictogramas aprovechan estos <b>principios de la percepción</b>:</p>
        ${h.fig('percepcion')}
        <ul class="cards3">
          <li><b>Figura y fondo</b><span>Separamos lo importante (figura) de lo que hay detrás (fondo). ¿Ves una copa o dos caras de perfil? Con buen contraste se lee mejor.</span></li>
          <li><b>Cierre</b><span>El ojo completa las formas incompletas: ves un círculo aunque esté cortado.</span></li>
          <li><b>Simplicidad</b><span>Reconocemos antes las formas sencillas. Por eso un pictograma tiene pocas formas.</span></li>
        </ul>
        ${h.fig('juegoFondo')}
        ${h.cuaderno('haz la escala de iconicidad de un objeto del aula en 4 casillas y analiza 3 señales del centro (actividad 1).')}`],
      utiles: ['Escuadra, cartabón y compás', h => `
        ${h.fig('utiles')}
        <ul class="cards3">
          <li><b>Escuadra</b><span>Triángulo con ángulos de 90º, 45º y 45º.</span></li>
          <li><b>Cartabón</b><span>Triángulo con ángulos de 90º, 60º y 30º.</span></li>
          <li><b>Compás</b><span>Para circunferencias y arcos. Pincha con cuidado y gíralo desde arriba, sin apretar.</span></li>
        </ul>
        <p class="tip"><b>Lápiz duro (2H)</b> para construir con líneas finas; <b>lápiz blando (HB)</b> o rotulador para el resultado. Limpia las plantillas antes de empezar.</p>
        <h3 class="sub">Juego de escuadras</h3>
        <p>Juntando escuadra y cartabón puedes trazar muchos ángulos sin transportador: 15º, 30º, 45º, 60º, 75º, 90º, 105º, 120º, 135º, 150º.</p>
        ${h.fig('juegoEscuadras')}`],
      paralelas: ['Paralelas y perpendiculares', h => `
        <ul class="cual cual3">
          <li><b>Paralelas</b><span>Nunca se cortan, como los raíles del tren.</span></li>
          <li><b>Perpendiculares</b><span>Se cortan formando 4 ángulos rectos (90º).</span></li>
          <li><b>Para qué</b><span>Marcos, rayas, retículas y la cruz de un pictograma.</span></li>
        </ul>
        ${h.player('paralelas')}
        ${h.player('perpendicular')}`],
      lugares: ['Mediatriz y bisectriz', h => `
        <ul class="cards3 c2">
          <li><b>Mediatriz</b><span>Recta perpendicular que pasa por el punto medio de un segmento. Te sirve para centrar.</span></li>
          <li><b>Bisectriz</b><span>Recta que divide un ángulo en dos iguales. La de un ángulo recto da los 45º de la barra de prohibición.</span></li>
        </ul>
        ${h.player('mediatriz')}
        ${h.player('bisectriz')}`],
      circunferencia: ['Circunferencia y Thales', h => `
        ${h.fig('circ')}
        <p>La señal de obligación y la de prohibición son <b>circunferencias</b>: se trazan con compás pinchando en el centro.</p>
        <p>Con el <b>teorema de Thales</b> divides un segmento en partes iguales sin medir con la regla: útil para repartir franjas o dedos de una mano.</p>
        ${h.player('thales')}
        ${h.cuaderno('haz la página de trazados exprés y anota el que más te costó y cómo lo resolviste (actividad 2).')}`],
      geometrizar: ['Geometrizar: de lo orgánico a lo geométrico', h => `
        <p class="def">Las <b>formas orgánicas</b> son irregulares, como una mano o una hoja. Las <b>formas geométricas</b> son regulares: círculo, cuadrado, triángulo, rectángulo. <b>Geometrizar</b> es convertir una forma orgánica en formas geométricas.</p>
        ${h.fig('geometrizar')}
        <p>Las formas geométricas también están en la arquitectura del centro: ventanas rectangulares, puertas, baldosas en retícula…</p>
        <p class="ojo"><b>Una señal para todo el mundo.</b> Si dibujas una persona, usa una <b>figura neutra</b>: cabeza redonda y cuerpo sencillo. Evita estereotipos (por ejemplo, la falda para decir «mujer»): una señal no debe excluir ni ofender a nadie.</p>`],
      codigo: ['El código de las señales: forma y color', h => `
        <p>En las señales de seguridad la <b>forma</b> y el <b>color</b> dicen el tipo de mensaje antes de mirar el dibujo:</p>
        ${h.fig('codigo')}
        <p class="tip">Usa <b>colores planos</b> y mucho <b>contraste</b> entre figura y fondo. El color se repasa con lo que aprendiste en la unidad 1.</p>
        ${h.fig('juegoDetective')}`],
      composicion: ['Componer en la retícula', h => `
        <ul class="cards3">
          <li><b>Equilibrio</b><span>Centra la figura con las diagonales y la mediatriz.</span></li>
          <li><b>Proporción</b><span>La figura ocupa casi todo, pero deja media casilla de margen.</span></li>
          <li><b>Simetría</b><span>Si la figura es simétrica, se lee más rápido.</span></li>
        </ul>
        ${h.fig('reticula')}
        <h3 class="sub">Retícula de pictogramas</h3>
        ${h.fig('juegoReticula')}
        ${h.cuaderno('pega la hoja 1 de la plantilla con tus bocetos (actividad 2).')}`]
    },
    mision: {
      titulo: 'Pictogramas del aula',
      reto: 'El aula de plástica tiene sus normas: limpiar los pinceles, recoger, cortar con cuidado… Tu reto: diseñar <b>una señal sin palabras</b> que recuerde una de esas normas, trazada con <b>escuadra, cartabón y compás</b>. Todas las señales del grupo se colgarán en el aula durante el curso.',
      fasesT: 'Cómo se juega',
      fases: [['Mira', 'Descubre cómo comunican las señales del centro.'], ['Traza', 'Domina la escuadra, el cartabón y el compás.'], ['Diseña', 'Convierte tu norma en un pictograma.'], ['Comparte', 'Explica tu señal y cuélgala en el aula.']],
      entregasT: 'Qué tienes que entregar',
      entregas: ['El <b>cuaderno de artista</b> con los tres ejercicios de la actividad 1: escala de iconicidad, análisis de pictogramas y señales, y trazados.', 'La <b>plantilla</b> de la actividad 2: hoja 1 pegada en el cuaderno y hoja 2 (arte final) recortada.', 'La <b>explicación</b> de tu señal.'],
      pista: 'Si alguien no entiende tu señal en 3 segundos, quítale detalles.'
    },
    act: {
      intro: 'Dos actividades, cada una con <b>tres ejercicios cortos</b>. Cada actividad tiene una herramienta para que veas cómo vas antes de la nota (no pone nota). Lo que no termines en clase, acábalo en casa.',
      acts: [
        ['Del objeto al pictograma', 'Actividad 1 · 3 ejercicios · sesiones 1 y 2', {
          cuaderno: true,
          obj: 'Analizar pictogramas de autor y señales del centro, y preparar con los útiles de dibujo los trazados de tu futura señal.',
          pasos: [['<b>Ejercicio 1 · Escala de iconicidad.</b> Elige un objeto del aula de plástica y dibújalo en 4 casillas de 5 × 5 cm:', ['dibujo realista;', 'dibujo de línea;', 'silueta rellena;', 'pictograma con formas geométricas.']], 'Debajo, escribe una frase: ¿cuál de las 4 se reconoce más rápido y por qué? Usa las palabras <b>iconicidad</b>, <b>simplicidad</b> o <b>figura y fondo</b>.', ['<b>Ejercicio 2 · Pictogramas de autor y del centro.</b> Elige <b>1 pictograma de autor</b> de la teoría (jeroglíficos egipcios, pictogramas AIGA o la salida de emergencia de Yukio Ota) y <b>2 señales del instituto</b>. Dibújalos en pequeño y escribe de cada uno:', ['sus rasgos: formas geométricas, colores y figura y fondo;', 'qué significa y para qué sirve (informar, obligar, prohibir o avisar);', 'quién lo pone (emisor) y a quién va dirigido (receptor);', 'si es icono o símbolo.']], 'Termina con una frase: ¿en qué se parecen el pictograma de autor y las señales del centro?', ['<b>Ejercicio 3 · Trazados para mi señal.</b> Divide otra página en 6 recuadros y haz un trazado en cada uno, con lápiz duro:', ['cinco paralelas con escuadra y cartabón;', 'una perpendicular a una recta;', 'ángulos de 15º, 75º y 135º con el juego de escuadras;', 'la mediatriz de un segmento;', 'la bisectriz de un ángulo recto (45º: la barra de prohibición);', 'una circunferencia con su diámetro dividido en 5 partes con Thales.']], 'Al lado de cada trazado, escribe <b>para qué parte de una señal lo usarías</b> (por ejemplo: «bisectriz → barra de prohibición»). Debajo, escribe <b>el trazado que más te costó</b>, <b>cómo lo resolviste</b> y con quién lo compartiste.'],
          donde: 'En el cuaderno de artista.',
          entrega: 'Las páginas del cuaderno, que revisa el profesor.'
        }, '<div class="fw" data-fw="cotejo"></div>'],
        ['Mi pictograma del aula de plástica', 'Actividad 2 · 3 ejercicios · sesión 3', {
          cuaderno: true,
          obj: 'Convertir en una señal sin palabras la norma del aula de plástica que más te importa, trazarla con instrumentos y explicar su significado.',
          pasos: ['Descarga e imprime la <b>plantilla</b> con el botón de abajo (o pídesela al profesor). Tiene dos hojas.', ['<b>Ejercicio 1 · Mi norma y mis bocetos</b> (hoja 1):', ['elige la norma que <b>más te importa</b> y escribe por qué;', 'rodea el tipo de señal (obligación, prohibición, advertencia o información);', 'haz 3 bocetos en las retículas pequeñas, solo con círculos, rectángulos y triángulos (si dibujas una persona, que sea una figura neutra);', 'pásale la prueba de los 3 segundos a un compañero o compañera, valora su boceto con respeto (algo que funciona y un consejo) y mejora el tuyo.']], ['<b>Ejercicio 2 · Arte final</b> (hoja 2):', ['marca los trazados que usarás (al menos 2: mediatriz, bisectriz, circunferencia o Thales) y los colores del código (2 + negro);', 'traza la señal en el cuadrado de 15 × 15 cm siguiendo los 6 pasos;', 'coloréala con colores planos y recórtala.']], ['<b>Ejercicio 3 · Explico mi señal:</b>', ['escribe qué significa, a quién va dirigida y para qué sirve;', 'cuéntalo al grupo cuando se cuelgue en el aula.']]],
          donde: 'Hoja 1 pegada en el cuaderno de artista; hoja 2 (arte final) recortada para la exposición del aula.',
          entrega: 'La hoja 1 en el cuaderno y el arte final, al profesor. Las señales se cuelgan en el aula de plástica.'
        }, '<p><a class="btn-dl" href="descargas/epva1-n2-plantilla-pictograma.pdf" download>⬇ Descargar la plantilla del pictograma (PDF · 2 hojas A4)</a></p><div class="fw" data-fw="diana"></div>']
      ],
      cuadSi: '📒 Se realiza en el cuaderno de artista', cuadNo: 'No se realiza en el cuaderno de artista',
      cotejoT: 'Lista de cotejo: ¿cómo vas?',
      cotejoP: 'Marca lo que tienes hecho. Las marcas se guardan solo en este dispositivo.',
      grupos: [
        ['Actividad 1', ['Tengo la escala de iconicidad y mi frase.', 'He analizado 1 pictograma de autor y 2 señales del centro.', 'He escrito en qué se parecen.', 'Tengo los 6 trazados.', 'He escrito para qué parte de una señal usaría cada trazado.', 'He anotado el que más me costó y cómo lo resolví.']],
        ['Actividad 2', ['He elegido mi norma y he escrito por qué me importa.', 'He hecho 3 bocetos y la prueba de los 3 segundos.', 'He valorado con respeto el boceto de un compañero.', 'Tengo el arte final con al menos 2 trazados.', 'Lo he coloreado con el código y recortado.', 'He explicado mi señal.']]
      ],
      progreso: (n, t) => `Llevas ${n} de ${t}`, borrar: 'Borrar mis marcas', confirmar: '¿Seguro? Pulsa otra vez para borrar.'
    },
    rub: {
      intro: 'Así se evalúa esta unidad. Cada indicador se puntúa de 1 a 10 y la nota de cada criterio es la media de sus indicadores. La lista de cotejo, la escala y la diana te orientan durante el trabajo; la nota sale de esta rúbrica.',
      criteriosT: 'Criterios de evaluación',
      criterios: [
        ['2.1', 'Conoce y emplea el proceso creativo desde la intención hasta la realización, comprendiendo las dificultades del mismo mediante el intercambio de experiencias y el diálogo, detectando prejuicios hacia otras expresiones culturales y reflexionando sobre la discriminación y rechazo que estos provocan.'],
        ['2.2', 'Se inicia en el análisis, de forma guiada, de diversas producciones artísticas, incluidas las propias y las de sus iguales, respetando las creaciones, vengan estas de donde vengan, comenzando a establecer un juicio basado en el conocimiento.'],
        ['6.2', 'Identificar la representación de las vivencias y la visión del mundo que habita el alumnado, como un medio válido para aumentar la autoestima y el conocimiento de sí mismo y de sus iguales, favoreciendo los procesos de relación interpersonales.'],
        ['8.1', 'Identificar rasgos básicos de distintas manifestaciones artísticas en el entorno cotidiano, exponiendo de forma individual o colectiva el significado y/o finalidad de las mismas.']
      ],
      niveles: ['Insuficiente (1–4)', 'Suficiente (5)', 'Bien (6)', 'Notable (7–8)', 'Sobresaliente (9–10)'],
      criterio: 'Criterio',
      bloques: [
        ['Actividad 1. Del objeto al pictograma', [
          ['IL 2.2.1', 'Análisis guiado: mi escala de iconicidad', '2.2', 'Hace la escala de iconicidad de un objeto y explica, con el vocabulario de la unidad, cuál se reconoce mejor y por qué.', ['No hace la escala.', 'Escala incompleta y sin explicación.', 'Escala completa con explicación sencilla.', 'Escala clara y explicación razonada.', 'Escala muy cuidada y juicio bien argumentado con el vocabulario.']],
          ['IL 8.1.1', 'Rasgos y finalidad de pictogramas y señales', '8.1', 'Identifica los rasgos básicos (formas, colores, figura y fondo) de un pictograma de autor y de 2 señales del centro, y expone su significado, emisor, receptor y finalidad, y si son icono o símbolo.', ['No analiza los pictogramas.', 'Analiza 1 o 2 con datos incompletos.', 'Analiza los 3 con algún error.', 'Analiza los 3 correctamente y los compara.', 'Análisis completo y preciso, con una comparación bien explicada.']],
          ['IL 2.1.1', 'Los útiles al servicio de mi idea', '2.1', 'Realiza los 6 trazados con escuadra, cartabón y compás y explica para qué parte de una señal usaría cada uno.', ['Menos de 3 trazados o sin útiles.', '3 o 4 trazados, sin relacionarlos con una señal.', 'Los 6 trazados, con algún uso explicado.', 'Los 6 trazados limpios y con su uso explicado.', 'Los 6 trazados precisos y un uso bien pensado para cada uno.']],
          ['IL 2.1.2', 'Dificultades y diálogo', '2.1', 'Explica la dificultad que encontró y cómo la resolvió, intercambiando experiencias con sus compañeros.', ['No lo explica.', 'Nombra la dificultad sin explicar.', 'Explica la dificultad y la solución.', 'Explica la solución y con quién la compartió.', 'Reflexión clara que ayuda a otros a resolverla.']]
        ]],
        ['Actividad 2. Mi pictograma del aula de plástica', [
          ['IL 6.2.1', 'Mi vivencia, geometrizada', '6.2', 'Elige la norma del aula de plástica que más le importa, explica por qué y la representa geometrizando el objeto (de forma orgánica a geométrica).', ['No hay pictograma.', 'El objeto no se reconoce o no está geometrizado, y no explica su elección.', 'Geometrizado con muchas formas o detalles; explica brevemente su elección.', 'Geometrizado con pocas formas y bien reconocible; explica su elección.', 'Geometrizado sintético y original que refleja con claridad por qué la norma le importa.']],
          ['IL 2.2.2', 'Forma y color del código; mirada a los demás', '2.2', 'Usa la forma y el color del código según el tipo de señal, valora con respeto el boceto de un compañero y mejora el suyo.', ['No sigue el código.', 'Sigue el código a medias.', 'Sigue el código y hace la prueba.', 'Sigue el código, hace la prueba y mejora su boceto.', 'Código perfecto y comentarios útiles y respetuosos.']],
          ['IL 6.2.2', 'Trazados y composición', '6.2', 'Traza el arte final usando al menos 2 trazados y lo compone en la retícula con equilibrio y margen.', ['Sin trazados.', 'Un trazado o composición descentrada.', 'Dos trazados con imprecisiones.', 'Dos o más trazados precisos y composición equilibrada.', 'Trazados impecables y composición muy equilibrada.']],
          ['IL 2.1.3', 'Proceso de la intención al arte final', '2.1', 'Sigue el proceso (norma, bocetos, prueba, arte final) con los útiles y sin estereotipos.', ['No sigue el proceso.', 'Salta pasos.', 'Sigue el proceso con algún descuido.', 'Proceso completo y cuidado.', 'Proceso ejemplar y señal inclusiva.']],
          ['IL 8.1.2', 'Explico mi señal', '8.1', 'Expone por escrito y al grupo qué significa su señal, a quién va dirigida y para qué sirve.', ['No la explica.', 'Explicación incompleta.', 'Explica significado y finalidad.', 'Explicación clara y completa.', 'Explicación clara con vocabulario de la unidad.']]
        ]]
      ]
    },
    form: {
      aviso: 'Evaluación formativa: no pone nota. Tu profesor te indica en clase cómo vas y tú lo marcas aquí. Se guarda solo en este dispositivo.',
      borrar: 'Borrar', confirmar: '¿Seguro? Pulsa otra vez.',
      cotejo: { titulo: 'Lista de cotejo · actividad 1', items: [
        ['IL 2.2.1', 'Mi escala tiene 4 casillas, de más realista a más abstracta.'],
        ['IL 2.2.1', 'He explicado cuál se reconoce mejor usando el vocabulario.'],
        ['IL 8.1.1', 'He analizado un pictograma de autor y 2 señales del centro.'],
        ['IL 8.1.1', 'De cada uno he escrito rasgos, significado, emisor, receptor y finalidad.'],
        ['IL 2.1.1', 'He hecho los 6 trazados y he escrito para qué parte de una señal sirve cada uno.'],
        ['IL 2.1.2', 'He explicado el trazado que más me costó y cómo lo resolví.']] },
      escala: { titulo: 'Escala de valoración · actividad 2', niveles: ['Inicial', 'En proceso', 'Conseguido', 'Destacado'], items: [
        ['IL 2.1.1', 'Trazo paralelas y perpendiculares con escuadra y cartabón.'],
        ['IL 2.1.1', 'Consigo los ángulos con el juego de escuadras.'],
        ['IL 2.1.1', 'Trazo la mediatriz, la bisectriz y la circunferencia con compás.'],
        ['IL 2.1.1', 'Divido un segmento con Thales.'],
        ['IL 2.1.2', 'Explico el trazado que más me costó y cómo lo resolví.']] },
      diana: { titulo: 'Diana del pictograma · actividad 2', intro: 'Cada eje es un aspecto de tu señal. Pulsa el anillo en el que estás: cuanto más hacia fuera, mejor. Usa la 1.ª revisión con el boceto y la 2.ª con el arte final.', niveles: ['Inicial', 'En proceso', 'Conseguido', 'Destacado'],
        ejes: [['Geometrizado', 'IL 6.2.1'], ['Trazados', 'IL 6.2.2'], ['Forma y color', 'IL 2.2.2'], ['Proceso', 'IL 2.1.3'], ['Explicación', 'IL 8.1.2']], rondas: ['1.ª revisión', '2.ª revisión'] }
    },
    juegos: {
      signos: { titulo: '¿Icono, símbolo o pictograma?', instr: 'Pulsa un ejemplo y después la columna donde va.', cats: ['Icono', 'Símbolo', 'Pictograma'],
        items: [['El dibujo realista de una taza', 0], ['La fotografía de un pincel', 0], ['Un corazón = amor', 1], ['Una paloma = paz', 1], ['La silueta de un hombrecillo corriendo hacia una puerta (salida)', 2], ['Una taza sencilla con tres rayitas = cafetería', 2]],
        ok: '¡Correcto!', ko: 'Prueba otra vez.', fin: '¡Todo clasificado!', reset: 'Empezar de nuevo' },
      escalera: { titulo: 'Escalera de iconicidad', instr: 'Pulsa las tazas en orden: de la más realista a la más abstracta.', ok: '¡Ordenadas! Del dibujo realista al signo abstracto.', ko: 'Esa no va ahora. Mira cuánto se parece a una taza real.', reset: 'Empezar de nuevo' },
      fondo: { titulo: 'Figura y fondo', instr: 'Pulsa el botón e invierte los colores. ¿Qué ves ahora, la copa o las dos caras?', boton: 'Invertir figura y fondo' },
      escuadras: { titulo: 'Juego de escuadras', instr: 'Elige un ángulo de la escuadra y uno del cartabón, y si los sumas o los restas.', esc: 'Escuadra', car: 'Cartabón', suma: 'Sumar', resta: 'Restar', res: a => `Ángulo que trazas: <b>${a}º</b>`, reto: 'Retos: consigue 15º, 75º, 105º y 135º.', logrado: '¡Reto conseguido!' },
      detective: { titulo: 'Detective de la señal', instr: '¿Qué tipo de señal es? Mira la forma y el color.', ops: ['Prohibición', 'Obligación', 'Advertencia', 'Información'], ok: '¡Bien visto!', ko: 'Fíjate en la forma y el color.', sig: 'Siguiente señal', puntos: (a, n) => `Aciertos: ${a} de ${n}` },
      reticula: { titulo: 'Retícula 6 × 6', instr: 'Elige un color y pulsa las casillas para probar tu pictograma. Solo es una prueba: no se guarda.', colores: ['Azul', 'Rojo', 'Amarillo', 'Verde', 'Negro', 'Borrar'], limpiar: 'Limpiar' }
    }
  };

  /* ---------- juegos ---------- */
  function montarSignos(box) {
    const J = T('juegos').signos; let sel = null; const hecho = {};
    const orden = J.items.map((_, i) => i).sort(() => Math.random() - .5);
    function pintar(msg = '') {
      box.innerHTML = `<div class="mix-head"><b>${J.titulo}</b></div><p class="mix-p">${J.instr}</p>
        <div class="p2-chips">${orden.filter(i => !hecho[i]).map(i => `<button type="button" class="p2-chip${sel === i ? ' on' : ''}" data-i="${i}">${J.items[i][0]}</button>`).join('')}</div>
        <div class="p2-cols">${J.cats.map((c, k) => `<button type="button" class="p2-col" data-c="${k}"><b>${c}</b>${orden.filter(i => hecho[i] && J.items[i][1] === k).map(i => `<span>${J.items[i][0]}</span>`).join('')}</button>`).join('')}</div>
        <p class="mix-pt" aria-live="polite">${msg}</p>${Object.keys(hecho).length === J.items.length ? `<button type="button" class="mix-go" data-r>${J.reset}</button>` : ''}`;
      box.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { sel = +b.dataset.i; sfx('burbuja'); pintar(); });
      box.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { if (sel == null) return; if (J.items[sel][1] === +b.dataset.c) { hecho[sel] = 1; sel = null; sfx('coin'); pintar(Object.keys(hecho).length === J.items.length ? J.fin : J.ok); } else { sfx('laser'); pintar(J.ko); } });
      const r = box.querySelector('[data-r]'); if (r) r.onclick = () => { Object.keys(hecho).forEach(k => delete hecho[k]); pintar(); };
    }
    pintar();
  }
  function montarEscalera(box) {
    const J = T('juegos').escalera; let paso = 0; const orden = [0, 1, 2, 3, 4].sort(() => Math.random() - .5);
    function pintar(msg = '') {
      box.innerHTML = `<div class="mix-head"><b>${J.titulo}</b></div><p class="mix-p">${J.instr}</p>
        <div class="p2-esc">${orden.map(k => `<button type="button" class="p2-taza${k < paso ? ' ok' : ''}" data-k="${k}" ${k < paso ? 'disabled' : ''} aria-label="${k + 1}">${tazaSVG(k, 84)}${k < paso ? `<i>${k + 1}</i>` : ''}</button>`).join('')}</div>
        <p class="mix-pt" aria-live="polite">${msg}</p>${paso === 5 ? `<button type="button" class="mix-go" data-r>${J.reset}</button>` : ''}`;
      box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { if (+b.dataset.k === paso) { paso++; sfx('coin'); pintar(paso === 5 ? J.ok : ''); } else { sfx('laser'); pintar(J.ko); } });
      const r = box.querySelector('[data-r]'); if (r) r.onclick = () => { paso = 0; orden.sort(() => Math.random() - .5); pintar(); };
    }
    pintar();
  }
  function montarFondo(box) {
    const J = T('juegos').fondo; let inv = false;
    function pintar() {
      const a = inv ? '#141218' : '#f3efe6', b = inv ? '#f3efe6' : '#141218';
      box.innerHTML = `<div class="mix-head"><b>${J.titulo}</b></div><p class="mix-p">${J.instr}</p>
        <svg viewBox="0 0 180 170" class="p2-copa" role="img" aria-label="${J.titulo}"><rect width="180" height="170" fill="${a}"/><path d="M40 8 C50 20 46 36 54 46 L70 62 L60 70 C64 76 64 80 58 84 C64 88 62 94 56 98 C58 108 52 116 46 126 C42 140 40 152 40 165 H140 C140 152 138 140 134 126 C128 116 122 108 124 98 C118 94 116 88 122 84 C116 80 116 76 120 70 L110 62 L126 46 C134 36 130 20 140 8 Z" fill="${b}"/></svg>
        <button type="button" class="mix-go">${J.boton}</button>`;
      box.querySelector('button').onclick = () => { inv = !inv; sfx('laser'); pintar(); };
    }
    pintar();
  }
  function montarEscuadras(box) {
    const J = T('juegos').escuadras; let e = 45, c = 30, op = 'suma'; const hechos = new Set(leer('retos', []));
    function pintar() {
      let a = op === 'suma' ? e + c : Math.abs(e - c); if (a > 180) a = 180;
      const nuevo = [15, 75, 105, 135].includes(a) && !hechos.has(a); if (nuevo) { hechos.add(a); guardar('retos', [...hechos]); sfx('coin'); }
      const V = P(150, 150), E = G.polar(V, 120, -a);
      box.innerHTML = `<div class="mix-head"><b>${J.titulo}</b></div><p class="mix-p">${J.instr}</p>
        <div class="p2-esq"><div><p class="mix-p"><b>${J.esc}</b></p>${[45, 90].map(v => `<button type="button" class="p2-chip${e === v ? ' on' : ''}" data-e="${v}">${v}º</button>`).join('')}
        <p class="mix-p"><b>${J.car}</b></p>${[30, 60, 90].map(v => `<button type="button" class="p2-chip${c === v ? ' on' : ''}" data-c="${v}">${v}º</button>`).join('')}
        <p class="mix-p"></p>${['suma', 'resta'].map(v => `<button type="button" class="p2-chip${op === v ? ' on' : ''}" data-o="${v}">${J[v]}</button>`).join('')}</div>
        <svg viewBox="0 0 300 170" class="p2-ang" role="img" aria-label="${a}º"><path d="M30 150 H280" class="p2-line"/><path d="M150 150 L${E.x.toFixed(1)} ${E.y.toFixed(1)}" class="p2-k1"/>${S.arc(V, 40, -a, 0, 'p2-k4')}</svg></div>
        <p class="mix-pt">${J.res(a)}${nuevo ? ' · ' + J.logrado : ''}</p>
        <p class="mix-p">${J.reto} ${[15, 75, 105, 135].map(v => `<span class="p2-badge${hechos.has(v) ? ' on' : ''}">${v}º</span>`).join(' ')}</p>`;
      box.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { e = +b.dataset.e; pintar(); });
      box.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { c = +b.dataset.c; pintar(); });
      box.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { op = b.dataset.o; pintar(); });
    }
    pintar();
  }
  function montarDetective(box) {
    const J = T('juegos').detective, tipos = ['pro', 'obl', 'adv', 'inf'], glifos = { pro: ['pincel', 'gota', 'mano'], obl: ['mano', 'gota', 'pincel'], adv: ['excl'], inf: ['flecha'] };
    let n = 0, ok = 0, cur = null, resp = null;
    const nueva = () => { const t = tipos[Math.floor(Math.random() * 4)], g = glifos[t][Math.floor(Math.random() * glifos[t].length)]; cur = [t, g]; resp = null; };
    function pintar() {
      box.innerHTML = `<div class="mix-head"><b>${J.titulo}</b><span>${J.puntos(ok, n)}</span></div><p class="mix-p">${J.instr}</p>
        <div class="p2-det">${senal(cur[0], cur[1], 120)}</div>
        <div class="p2-chips">${J.ops.map((o, k) => `<button type="button" class="p2-chip${resp != null && k === tipos.indexOf(cur[0]) ? ' ok' : ''}${resp === k && k !== tipos.indexOf(cur[0]) ? ' ko' : ''}" data-k="${k}" ${resp != null ? 'disabled' : ''}>${o}</button>`).join('')}</div>
        <p class="mix-pt" aria-live="polite">${resp == null ? '' : (resp === tipos.indexOf(cur[0]) ? J.ok : J.ko)}</p>${resp != null ? `<button type="button" class="mix-go" data-n>${J.sig}</button>` : ''}`;
      box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { resp = +b.dataset.k; n++; if (resp === tipos.indexOf(cur[0])) { ok++; sfx('coin'); } else sfx('laser'); pintar(); });
      const s = box.querySelector('[data-n]'); if (s) s.onclick = () => { nueva(); pintar(); };
    }
    nueva(); pintar();
  }
  function montarReticula(box) {
    const J = T('juegos').reticula, COL = ['#2f6fd0', '#d9161e', '#ffd400', '#1f9e3a', '#111111', null]; let c = 0; const cel = Array(36).fill(null);
    function pintar() {
      box.innerHTML = `<div class="mix-head"><b>${J.titulo}</b><button type="button" class="mix-go" data-l>${J.limpiar}</button></div><p class="mix-p">${J.instr}</p>
        <div class="p2-pal">${J.colores.map((n, k) => `<button type="button" class="p2-chip${c === k ? ' on' : ''}" data-c="${k}">${COL[k] ? `<i style="background:${COL[k]}"></i>` : ''}${n}</button>`).join('')}</div>
        <div class="p2-ret" role="grid">${cel.map((v, i) => `<button type="button" data-i="${i}" aria-label="${Math.floor(i / 6) + 1}·${i % 6 + 1}" style="${v ? 'background:' + v : ''}"></button>`).join('')}</div>`;
      box.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { c = +b.dataset.c; pintar(); });
      box.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { cel[+b.dataset.i] = COL[c]; sfx('burbuja'); b.style.background = COL[c] || ''; });
      box.querySelector('[data-l]').onclick = () => { cel.fill(null); pintar(); };
    }
    pintar();
  }

  /* ---------- herramientas formativas ---------- */
  function borrarBtn(F, fn) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'fw-borrar'; b.textContent = F.borrar; let armado = false;
    b.onclick = () => { if (!armado) { armado = true; b.textContent = F.confirmar; setTimeout(() => { armado = false; b.textContent = F.borrar; }, 3000); return; } fn(); };
    return b;
  }
  function montarCotejo(box) {
    const F = T('form'), D = F.cotejo, v = leer('cotejo', {});
    box.innerHTML = `<h4>${D.titulo}</h4><p class="fw-aviso">${F.aviso}</p>
      <table class="fw-t"><tbody>${D.items.map(([il, txt], i) => `<tr><td><b>${il}</b></td><td>${txt}</td><td><input type="checkbox" aria-label="${il}" data-i="${i}" ${v[i] ? 'checked' : ''}></td></tr>`).join('')}</tbody></table>
      <div class="fw-bar"><span></span><i><b></b></i></div>`;
    const bar = () => { const s = leer('cotejo', {}), n = D.items.length, k = D.items.filter((x, i) => s[i]).length; box.querySelector('.fw-bar span').textContent = `${k} / ${n}`; box.querySelector('.fw-bar b').style.width = (k / n * 100) + '%'; };
    box.querySelectorAll('input').forEach(i => i.onchange = () => { const s = leer('cotejo', {}); s[i.dataset.i] = i.checked; guardar('cotejo', s); if (i.checked) sfx('coin'); bar(); });
    bar(); box.appendChild(borrarBtn(F, () => { guardar('cotejo', {}); montarCotejo(box); }));
  }
  function montarEscala(box) {
    const F = T('form'), D = F.escala, v = leer('escala', {});
    box.innerHTML = `<h4>${D.titulo}</h4><p class="fw-aviso">${F.aviso}</p>
      <table class="fw-t fw-esc"><thead><tr><th>IL</th><th></th>${D.niveles.map(n => `<th>${n}</th>`).join('')}</tr></thead><tbody>
      ${D.items.map(([il, txt], j0) => `<tr><td><b>${il}</b></td><td>${txt}</td>${D.niveles.map((n, j) => `<td><input type="radio" name="p2esc-${j0}" aria-label="${il} · ${n}" value="${j}" ${v[j0] === j ? 'checked' : ''}></td>`).join('')}</tr>`).join('')}
      </tbody></table><div class="fw-bar"><span></span><i><b></b></i></div>`;
    const bar = () => { const s = leer('escala', {}), n = D.items.length; const pts = D.items.reduce((a, it, j) => a + (s[j] != null ? s[j] + 1 : 0), 0); box.querySelector('.fw-bar span').textContent = `${Math.round(pts / (n * 4) * 100)} %`; box.querySelector('.fw-bar b').style.width = (pts / (n * 4) * 100) + '%'; };
    box.querySelectorAll('input').forEach(i => i.onchange = () => { const s = leer('escala', {}); s[i.name.split('-')[1]] = +i.value; guardar('escala', s); sfx('coin'); bar(); });
    bar(); box.appendChild(borrarBtn(F, () => { guardar('escala', {}); montarEscala(box); }));
  }
  function montarDiana(box) {
    const F = T('form'), D = F.diana; let ronda = leer('dianaR', 0);
    const N = D.ejes.length, CX = 260, CY = 185, R = 120, COL = ['#ff2d6f', '#d6ff3a'];
    const pt = (i, lv) => { const a = -Math.PI / 2 + i * 2 * Math.PI / N, r = R * (lv + 1) / 4; return [CX + r * Math.cos(a), CY + r * Math.sin(a)]; };
    function pintar() {
      const v = leer('diana', [{}, {}]);
      const anillos = [4, 3, 2, 1].map(k => `<circle cx="${CX}" cy="${CY}" r="${R * k / 4}" class="dn-ring"/>`).join('');
      const ejes = D.ejes.map(([n, il], i) => { let [x, y] = pt(i, 4.0); const [x2, y2] = pt(i, 3); const an = Math.abs(x - CX) < 20 ? 'middle' : (x > CX ? 'start' : 'end'); if (y < CY - R) y -= 8; if (y > CY + 20) y += 10; return `<line x1="${CX}" y1="${CY}" x2="${x2}" y2="${y2}" class="dn-eje"/><text x="${x}" y="${y}" text-anchor="${an}" class="dn-l">${n}</text><text x="${x}" y="${y + 13}" text-anchor="${an}" class="dn-s">${il}</text>`; }).join('');
      const zonas = D.ejes.map((e, i) => [0, 1, 2, 3].map(lv => { const [x, y] = pt(i, lv); return `<circle cx="${x}" cy="${y}" r="9" class="dn-hit${v[ronda][i] === lv ? ' on' : ''}" data-i="${i}" data-lv="${lv}" tabindex="0" role="button" aria-label="${e[0]} · ${D.niveles[lv]}" style="--dc:${COL[ronda]}"/>`; }).join('')).join('');
      const poli = r => { const ok = D.ejes.every((e, i) => v[r][i] != null); const ps = D.ejes.map((e, i) => v[r][i] != null ? pt(i, v[r][i]).join(',') : null).filter(Boolean); return ps.length > 1 ? `<polygon points="${ps.join(' ')}" fill="${COL[r]}${ok ? '33' : '18'}" stroke="${COL[r]}" stroke-width="2.5"/>` : ''; };
      box.innerHTML = `<h4>${D.titulo}</h4><p class="fw-aviso">${F.aviso}</p><p class="fw-p">${D.intro}</p>
        <div class="mix-tabs dn-tabs" role="group">${D.rondas.map((r, i) => `<button type="button" data-r="${i}" class="${i === ronda ? 'on' : ''}" style="--dc:${COL[i]}">${r}</button>`).join('')}</div>
        <svg viewBox="0 0 520 370" class="dn-svg">${anillos}${ejes}${poli(0)}${poli(1)}${zonas}</svg>
        <p class="dn-ley">${D.niveles.map((n, i) => `<span>${i + 1} · ${n}</span>`).join('')}</p>`;
      box.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { ronda = +b.dataset.r; guardar('dianaR', ronda); sfx('laser'); pintar(); });
      box.querySelectorAll('.dn-hit').forEach(c => { const f = () => { const s = leer('diana', [{}, {}]); s[ronda][c.dataset.i] = +c.dataset.lv; guardar('diana', s); sfx('coin'); pintar(); }; c.onclick = f; c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; });
      box.appendChild(borrarBtn(F, () => { guardar('diana', [{}, {}]); pintar(); }));
    }
    pintar();
  }

  function init(root) {
    const M = { signos: montarSignos, escalera: montarEscalera, fondo: montarFondo, escuadras: montarEscuadras, detective: montarDetective, reticula: montarReticula };
    root.querySelectorAll('[data-p2]').forEach(b => M[b.dataset.p2] && M[b.dataset.p2](b));
    root.querySelectorAll('[data-fw="cotejo"]').forEach(montarCotejo);
    root.querySelectorAll('[data-fw="escala"]').forEach(montarEscala);
    root.querySelectorAll('[data-fw="diana"]').forEach(montarDiana);
  }

  if (!document.getElementById('css-epva1n2')) {
    const st = document.createElement('style'); st.id = 'css-epva1n2';
    st.textContent = `
.e1-fotos{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px;margin:14px 0}
.e1-foto{margin:0;background:#17151c;border:1px solid #3a3742;padding:8px;display:flex;flex-direction:column;gap:6px}
.e1-foto img{width:100%;height:190px;object-fit:contain;background:#fff;display:block}
.e1-foto figcaption{font-size:13px;line-height:1.4}.e1-foto small{opacity:.7}
.fig-p2,.p2-game svg{direction:ltr}
.fig-p2 text{font-family:var(--body);fill:#f3efe6}
.fig-p2 .p2-h{font-family:var(--marker);font-size:18px}.fig-p2 .p2-s{font-size:13px}.fig-p2 .p2-t{font-size:13px}
.p2-box{fill:#1f1c25;stroke:#5c5866;stroke-width:2}
.p2-ar{stroke:#d6ff3a;stroke-width:3;fill:none}.p2-arh{fill:#d6ff3a}
.p2-line{fill:none;stroke:#f3efe6;stroke-width:3}.p2-fill{fill:#f3efe6}
.p2-tool{fill:rgba(90,209,255,.18);stroke:#5ad1ff;stroke-width:2.5}
.p2-grid{stroke:#5c5866;stroke-width:1}.p2-dash{stroke:#8a8592;stroke-width:1.2;stroke-dasharray:5 5;fill:none}
.p2-k1{stroke:#ff2d6f;stroke-width:4;fill:none}.p2-k2{stroke:#d6ff3a;stroke-width:4;fill:none}.p2-k3{stroke:#5ad1ff;stroke-width:4;fill:none}.p2-k4{stroke:#ffb347;stroke-width:5;fill:none}
.p2-c1{fill:#ff2d6f}.p2-c2{fill:#d6ff3a}.p2-c3{fill:#5ad1ff}.p2-c4{fill:#ffb347}
.p2-chips{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
.p2-chip{font:inherit;font-size:14px;padding:7px 12px;border:2px solid #5c5866;background:#1f1c25;color:#f3efe6;cursor:pointer;display:inline-flex;gap:6px;align-items:center}
.p2-chip.on{border-color:var(--fluor);color:var(--fluor)}.p2-chip.ok{border-color:#3ddc84;color:#3ddc84}.p2-chip.ko{border-color:#ff7a7a;color:#ff7a7a}
.p2-chip i{width:14px;height:14px;display:inline-block;border:1px solid #f3efe6}
.p2-cols{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.p2-col{font:inherit;text-align:start;min-height:110px;padding:10px;border:2px dashed #5c5866;background:#17151c;color:#f3efe6;cursor:pointer;display:flex;flex-direction:column;gap:6px}
.p2-col b{font-family:var(--marker);font-weight:400;font-size:18px;color:var(--fluor)}.p2-col span{font-size:13px;border-left:3px solid #3ddc84;padding-left:6px}
@media (max-width:640px){.p2-cols{grid-template-columns:1fr}}
.p2-esc{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0}
.p2-taza{position:relative;padding:4px;border:2px solid #5c5866;background:#1f1c25;cursor:pointer}.p2-taza.ok{border-color:#3ddc84;opacity:.6}
.p2-taza i{position:absolute;top:2px;left:6px;font-style:normal;font-family:var(--pixel);font-size:12px;color:#3ddc84}
.p2-copa{width:200px;max-width:60%;display:block;margin:8px 0;border:2px solid #5c5866}
.p2-esq{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,300px);gap:14px;align-items:center}
@media (max-width:640px){.p2-esq{grid-template-columns:1fr}}
.p2-ang{width:100%;max-width:300px}
.p2-badge{display:inline-block;padding:2px 8px;border:2px solid #5c5866;font-size:13px}.p2-badge.on{border-color:#3ddc84;color:#3ddc84}
.p2-det{margin:8px 0}
.cards3.c2{grid-template-columns:1fr 1fr}@media (max-width:640px){.cards3.c2{grid-template-columns:1fr}}
.p2-pal{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
.p2-ret{display:grid;grid-template-columns:repeat(6,1fr);width:min(100%,300px);aspect-ratio:1;border:2px solid #f3efe6;background:#f3efe6;gap:1px}
.p2-ret button{border:0;background:#fff;cursor:pointer;padding:0}
`;
    document.head.appendChild(st);
  }

  NIVEL.crear({
    id: 'epva1-n2', ns: NS, color: 'var(--fluor)', ES,
    DIAS: [
      [['comunica', 'signos', 'pictoarte', 'iconicidad', 'percepcion'], [0]],
      [['utiles', 'paralelas', 'lugares', 'circunferencia'], [0]],
      [['geometrizar', 'codigo', 'composicion'], [1]]
    ],
    SABER: {
      comunica: ['EPV.1.B.1', 'EPV.1.D.1'], signos: ['EPV.1.D.1'], pictoarte: ['EPV.1.B.1', 'EPV.1.D.1'], iconicidad: ['EPV.1.B.2'], percepcion: ['EPV.1.B.4'],
      utiles: ['EPV.1.C.2'], paralelas: ['EPV.1.E.2'], lugares: ['EPV.1.E.2'], circunferencia: ['EPV.1.E.2'],
      geometrizar: ['EPV.1.E.1'], codigo: ['EPV.1.B.3'], composicion: ['EPV.1.B.5']
    },
    VIDEOS: {
      iconicidad: [['Grados de iconicidad: realismo, figuración y abstracción', 'SUDi7aBF1mg', '4 min', 'el rincon de senda'], ['EPVA. Grados de iconicidad', 'jdMZgAFsiHs', '4 min', 'Pupilos Creativos']],
      utiles: [['Paralelas y perpendiculares con escuadra y cartabón', 'wFNh_wx_79o', '7 min', 'Arturo Geometría'], ['Cómo dibujar paralelas y perpendiculares con escuadra y cartabón', 'bOYgYUfm_8s', '4 min', 'PDD Profesor de Dibujo'], ['Trazado de ángulos con compás', 't15t_NRqV6U', '5 min', 'Arturo Geometría']],
      codigo: [['Señalización de seguridad', 'kgZsu3Tbylw', '14 min', 'INSST']]
    },
    ACT_IL: [['IL 2.2.1', 'IL 8.1.1', 'IL 2.1.1', 'IL 2.1.2'], ['IL 6.2.1', 'IL 2.2.2', 'IL 6.2.2', 'IL 2.1.3', 'IL 8.1.2']],
    figs: {
      comunica: figComunica, fotosPicto: figFotosPicto, escala: figEscala, percepcion: figPercepcion, utiles: figUtiles, circ: figCirc, geometrizar: figGeometrizar, codigo: figCodigo, reticula: figReticula,
      juegoSignos: figJuego('signos'), juegoEscalera: figJuego('escalera'), juegoFondo: figJuego('fondo'), juegoEscuadras: figJuego('escuadras'), juegoDetective: figJuego('detective'), juegoReticula: figJuego('reticula')
    },
    players,
    init
  });
})();
