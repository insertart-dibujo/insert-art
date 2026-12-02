/* INSERT ART · DT 4.º ESO · Nivel 02 · Alicatado nazarí */
(function () {
  const { G, S } = window.GEO;
  const P = G.P;
  const svg = (vb, inner, label) => `<svg class="fig-ep fig-geo" viewBox="0 0 ${vb[0]} ${vb[1]}" role="img" aria-label="${label}">${inner}</svg>`;
  const T = (x, y, s, a = 'middle', cl = 'fg-l') => `<text class="${cl}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const pts = a => a.map(p => p.x.toFixed(1) + ' ' + p.y.toFixed(1)).join('L');

  /* arco menor de radio r entre p1 y p2; lado = 1 o -1 elige el centro */
  function arcoEntre(p1, p2, r, centroRef, haciaRef, cl) {
    const [c1, c2] = G.cc(p1, r, p2, r);
    const cerca = G.dist(c1, centroRef) < G.dist(c2, centroRef) ? c1 : c2, lejos = cerca === c1 ? c2 : c1;
    const C = haciaRef ? cerca : lejos;
    let a0 = G.ang(C, p1), a1 = G.ang(C, p2);
    if (((a1 - a0) % 360 + 360) % 360 > 180) [a0, a1] = [a1, a0];
    return S.arc(C, r, a0, a1, cl);
  }

  /* =============== FIGURAS ESTÁTICAS =============== */
  /* Las cuatro transformaciones isométricas */
  function figTransf(L) {
    const flecha = (dx, dy) => `<path class="fg-m" d="M0 0L${dx} ${dy}"/>`;
    const mot = (x, y, rot = 0, sx = 1, cl = 'fg-geo') => `<path class="${cl}" transform="translate(${x} ${y}) rotate(${rot}) scale(${sx} 1)" d="M0 0L36 0L36 14L14 14L14 44L0 44Z"/>`;
    const c1 = mot(20, 50) + mot(90, 50, 0, 1, 'fg-org') + `<path class="fg-q" d="M38 120L108 120"/><path class="fg-q" d="M100 114L108 120L100 126"/>`;
    const c2 = mot(200, 30) + `<g transform="rotate(90 195 100)">${mot(200, 30, 0, 1, 'fg-org')}</g>` + `<circle class="fg-k2" cx="195" cy="100" r="4"/>` + S.arc(P(195, 100), 50, -70, -10, 'fg-q');
    const c3 = mot(350, 50, 0, -1) + mot(370, 50, 0, 1, 'fg-org') + `<path class="fg-d" d="M360 30V130"/>`;
    const c4 = mot(470, 60) + mot(530, 140, 180, 1, 'fg-org') + `<circle class="fg-k2" cx="500" cy="100" r="4"/>`;
    return svg([600, 185], c1 + c2 + c3 + c4 + T(70, 175, L('Traslación')) + T(225, 175, L('Giro')) + T(360, 175, L('Simetría axial')) + T(500, 175, L('Simetría central')), L('Traslación, giro, simetría axial y simetría central'));
  }

  /* Teselaciones regulares y la semirregular 4.8.8 */
  function figTeselas(L) {
    const cuad = [...Array(16)].map((_, k) => `<rect class="fg-geo" x="${20 + (k % 4) * 30}" y="${30 + Math.floor(k / 4) * 30}" width="30" height="30"/>`).join('');
    const tri = [];
    for (let f = 0; f < 4; f++) for (let c = 0; c < 5; c++) {
      const x = 160 + c * 30 + (f % 2) * 15, y = 30 + f * 26;
      tri.push(`<path class="fg-geo" d="M${x} ${y + 26}L${x + 15} ${y}L${x + 30} ${y + 26}Z"/>`);
    }
    const hex = []; const r = 18;
    for (let f = 0; f < 4; f++) for (let c = 0; c < 4; c++) {
      const O = P(362 + c * r * 1.732 + (f % 2) * r * 0.866, 45 + f * r * 1.5);
      hex.push(`<path class="fg-geo" d="M${pts([...Array(6)].map((_, k) => G.polar(O, r, k * 60 - 90)))}Z"/>`);
    }
    const oct = []; const s = 14, a = s / Math.SQRT2, m = s + 2 * a;
    for (let f = 0; f < 3; f++) for (let c = 0; c < 3; c++) {
      const x = 500 + c * m, y = 30 + f * m;
      oct.push(`<path class="fg-org" d="M${pts([P(x + a, y), P(x + a + s, y), P(x + m, y + a), P(x + m, y + a + s), P(x + a + s, y + m), P(x + a, y + m), P(x, y + a + s), P(x, y + a)])}Z"/>`);
      if (f < 2 && c < 2) oct.push(`<path class="fg-geo" d="M${pts([P(x + m, y + m - a), P(x + m + a, y + m), P(x + m, y + m + a), P(x + m - a, y + m)])}Z"/>`);
    }
    return svg([660, 175], cuad + tri.join('') + hex.join('') + oct.join('') +
      T(80, 165, L('Cuadrados')) + T(240, 165, L('Triángulos')) + T(410, 165, L('Hexágonos')) + T(570, 165, L('Octógonos y cuadrados')),
      L('Teselaciones regulares de cuadrados, triángulos y hexágonos, y semirregular de octógonos y cuadrados'));
  }

  /* =============== CONSTRUCCIONES ANIMADAS =============== */
  /* Elementos del polígono regular (heptágono) */
  function figElementos(L) {
    const O = P(230, 190), r = 140, n = 7, V = [...Array(n)].map((_, k) => G.polar(O, r, -90 + k * 360 / n));
    const M = G.lerp(V[3], V[4], .5), a0 = -90 + 3 * 360 / n, a1 = -90 + 4 * 360 / n;
    const inter = (k) => { const A = V[k]; let a0 = G.ang(A, V[(k + 1) % n]), a1 = G.ang(A, V[(k + n - 1) % n]); if ((((a1 - a0) % 360) + 360) % 360 > 180) [a0, a1] = [a1, a0]; return S.arc(A, 26, a0, a1, 'fg-z'); };
    const lab = (x, y, s, c) => `<text class="fg-l" x="${x}" y="${y}" style="fill:${c}">${s}</text>`;
    return svg([780, 360],
      S.circ(O, r, 'fg-d') + S.poly(V, 'fg-m') +
      `<path class="fg-k2" d="M${O.x} ${O.y}L${V[0].x} ${V[0].y}"/>` + `<path class="fg-geo" d="M${O.x} ${O.y}L${M.x} ${M.y}"/>` +
      `<path class="fg-org" d="M${V[3].x} ${V[3].y}L${V[4].x} ${V[4].y}"/>` + S.arc(O, 34, a0, a1, 'fg-q') + inter(1) +
      `<circle cx="${O.x}" cy="${O.y}" r="4" style="fill:#f3efe6"/>` +
      lab(400, 60, '● ' + L('Centro O'), '#f3efe6') + lab(400, 92, '— ' + L('Radio: del centro a un vértice'), '#ff2d6f') +
      lab(400, 124, '— ' + L('Apotema: del centro al medio de un lado'), '#5ad1ff') + lab(400, 156, '— ' + L('Lado'), '#ff5ad8') +
      lab(400, 188, '◜ ' + L('Ángulo central = 360º ÷ n'), '#5ad1ff') + lab(400, 220, '◜ ' + L('Ángulo interior = 180º − central'), '#d6ff3a') +
      lab(400, 268, L('Perímetro = lado × n'), '#f3efe6') + lab(400, 296, L('Área = perímetro × apotema ÷ 2'), '#f3efe6'),
      L('Elementos de un polígono regular: centro, radio, apotema, lado, ángulo central y ángulo interior'));
  }

  /* Cuatro tipos de red */
  function figRedes4(L) {
    const w = 130, cel = (x0, f) => `<g transform="translate(${x0} 20)"><rect class="fg-a" x="0" y="0" width="${w}" height="${w}"/>${f}</g>`;
    let orto = '', diag = '', tri = '', rad = '';
    for (let k = 1; k < 5; k++) orto += `<path class="fg-geo" d="M${k * 26} 0V${w}M0 ${k * 26}H${w}"/>`;
    for (let k = -4; k <= 4; k++) diag += `<path class="fg-geo" d="M${k * 32} 0L${k * 32 + w} ${w}M${k * 32 + w} 0L${k * 32} ${w}"/>`;
    const h = 26 * Math.sqrt(3) / 2;
    for (let k = 0; k <= 5; k++) tri += `<path class="fg-geo" d="M0 ${k * h * 1.0}H${w}"/>`;
    for (let k = -6; k <= 8; k++) tri += `<path class="fg-geo" d="M${k * 26} 0L${k * 26 + w / Math.sqrt(3)} ${w}M${k * 26} 0L${k * 26 - w / Math.sqrt(3)} ${w}"/>`;
    for (let k = 1; k <= 4; k++) rad += `<circle class="fg-geo" cx="65" cy="65" r="${k * 15}"/>`;
    for (let k = 0; k < 12; k++) { const p = G.polar(P(65, 65), 65, k * 30); rad += `<path class="fg-geo" d="M65 65L${p.x.toFixed(1)} ${p.y.toFixed(1)}"/>`; }
    const clip = id => `<clipPath id="${id}"><rect x="0" y="0" width="${w}" height="${w}"/></clipPath>`;
    return svg([620, 190], `<defs>${clip('rd1')}${clip('rd2')}${clip('rd3')}</defs>` +
      cel(10, orto) + cel(165, `<g clip-path="url(#rd1)">${diag}</g>`) + cel(320, `<g clip-path="url(#rd2)">${tri}</g>`) + cel(475, `<g clip-path="url(#rd3)">${rad}</g>`) +
      T(75, 176, L('Ortogonal')) + T(230, 176, L('Diagonal')) + T(385, 176, L('Triangular')) + T(540, 176, L('Radial')),
      L('Redes ortogonal, diagonal, triangular y radial'));
  }

  /* Homotecia de centro O y razón 2 */
  function figHomotecia(L) {
    const O = P(60, 170), A = [P(150, 150), P(200, 150), P(180, 110)], k = 2.2;
    const B = A.map(p => P(O.x + (p.x - O.x) * k, O.y + (p.y - O.y) * k));
    return svg([600, 225], A.map((p, i) => `<path class="fg-d" d="M${O.x} ${O.y}L${B[i].x} ${B[i].y}"/>`).join('') +
      `<path class="fg-geo" d="M${pts(A)}Z"/><path class="fg-org" d="M${pts(B)}Z"/><circle cx="${O.x}" cy="${O.y}" r="4" style="fill:#f3efe6"/>` +
      T(O.x - 6, O.y + 22, 'O', 'end') + T(170, 175, 'ABC') + T(400, 185, "A'B'C'") + T(590, 212, L('Razón k = 2,2: cada punto, 2,2 veces más lejos de O'), 'end'),
      L('Homotecia: el triángulo se amplía desde el centro O sin cambiar de forma'));
  }


  const players = {
    octogonoLado(L) {
      const A = P(250, 370), B = P(350, 370), M = P(300, 370), Pq = P(300, 320), O = P(300, 320 - 50 * Math.SQRT2), R = G.dist(O, A);
      const a0 = G.ang(O, A), V = [...Array(8)].map((_, k) => G.polar(O, R, a0 - 45 * k));
      return { title: L('Octógono regular conocido el lado'), vb: [600, 420], yt: 'https://www.youtube.com/watch?v=3RkZoOnqFP8', steps: [
        { t: L('Dibuja el lado AB y traza su mediatriz.'), d: [S.seg(A, B, 'g-data'), S.pt(A, 'A', -22, 18), S.pt(B, 'B', 8, 18), S.line(M, P(300, 100), 0, 0, 'g-aux')] },
        { t: L('Con centro en el punto medio M y radio MA, traza un arco que corte la mediatriz en P.'), d: [S.pt(M, 'M', 8, 18), S.arc(M, 50, 180, 360, 'g-arc'), S.pt(Pq, 'P', 10, 4)] },
        { t: L('Con centro en P y radio PA, traza un arco que corte la mediatriz en O: es el centro del octógono.'), d: [S.mark(Pq, O, 16), S.seg(Pq, A, 'g-aux'), S.pt(O, 'O', 10, 4)] },
        { t: L('Traza la circunferencia de centro O que pasa por A y B. Lleva sobre ella la medida del lado AB con el compás.'), d: [S.circ(O, R, 'g-aux'), ...V.slice(2).map((v, k) => S.mark(V[k + 1], v, 10))] },
        { t: L('Une los ocho vértices: ya tienes el octógono con el lado exacto que querías.'), d: [S.poly(V, 'g-res')] }
      ] };
    },
    producto(L) {
      const F = [P(70, 130), P(130, 130), P(130, 150), P(92, 150), P(92, 175), P(120, 175), P(120, 195), P(92, 195), P(92, 250), P(70, 250)];
      const e1 = 180, e2 = 300, ref = (pp, a) => pp.map(p => P(2 * a - p.x, p.y));
      const F1 = ref(F, e1), F2 = ref(F1, e2);
      return { title: L('Producto de dos simetrías de ejes paralelos'), vb: [600, 320], yt: 'https://www.youtube.com/watch?v=tsJyZbuKSVM', steps: [
        { t: L('Parte de la figura F y de dos ejes paralelos, e1 y e2.'), d: [S.poly(F, 'g-data'), S.seg(P(e1, 90), P(e1, 290), 'g-aux'), S.seg(P(e2, 90), P(e2, 290), 'g-aux'), S.txt(P(e1, 80), 'e1', 'g-lbl'), S.txt(P(e2, 80), 'e2', 'g-lbl'), S.txt(P(100, 115), 'F', 'g-lbl')] },
        { t: L('Haz la simetría de F respecto a e1: sale F′, que está «del revés» (movimiento inverso).'), d: [S.poly(F1, 'g-main'), S.txt(P(260, 115), 'F′', 'g-lbl')] },
        { t: L('Haz la simetría de F′ respecto a e2: sale F″, que vuelve a estar «del derecho».'), d: [S.poly(F2, 'g-res'), S.txt(P(340, 115), 'F″', 'g-lbl')] },
        { t: L('F″ es F trasladada: el vector mide el doble de la distancia entre los ejes. Dos simetrías de ejes paralelos equivalen a una traslación.'), d: [S.seg(P(70, 280), P(310, 280), 'g-res'), S.seg(P(300, 274), P(310, 280), 'g-res'), S.seg(P(300, 286), P(310, 280), 'g-res'), S.seg(P(e1, 300), P(e2, 300), 'g-aux'), S.txt(P(240, 315), 'd', 'g-lbl')] }
      ] };
    },
    octogono(L) {
      const O = P(300, 210), r = 160, V = [...Array(8)].map((_, k) => G.polar(O, r, k * 45 - 90));
      return { title: L('Octógono regular inscrito en una circunferencia'), vb: [600, 420], yt: 'https://www.youtube.com/watch?v=KFOcxVBIZwI', steps: [
        { t: L('Traza la circunferencia y dos diámetros perpendiculares. Sus extremos son los vértices 1, 3, 5 y 7.'), d: [S.circ(O, r, 'g-aux'), S.seg(V[0], V[4], 'g-aux'), S.seg(V[2], V[6], 'g-aux'), S.ra(O, P(1, 0), P(0, -1), 14), S.pt(V[0], '1', 8, -8), S.pt(V[2], '3', 10, 6), S.pt(V[4], '5', 8, 20), S.pt(V[6], '7', -22, 6)] },
        { t: L('Traza las bisectrices de los ángulos rectos (a 45º con la escuadra): cortan la circunferencia en los vértices 2, 4, 6 y 8.'), d: [S.seg(V[1], V[5], 'g-aux'), S.seg(V[3], V[7], 'g-aux'), S.pt(V[1], '2', 10, -4), S.pt(V[3], '4', 10, 16), S.pt(V[5], '6', -22, 16), S.pt(V[7], '8', -22, -4)] },
        { t: L('Une los ocho vértices en orden.'), d: [S.poly(V)] }
      ] };
    },
    estrella8(L) {
      const O = P(300, 210), r = 160, V = [...Array(8)].map((_, k) => G.polar(O, r, k * 45 - 90));
      const ord = [0, 3, 6, 1, 4, 7, 2, 5].map(k => V[k]);
      return { title: L('Estrella de ocho puntas'), vb: [600, 420], yt: 'https://www.youtube.com/watch?v=f0Js56GYaGg', steps: [
        { t: L('Divide la circunferencia en 8 partes iguales, como en el octógono.'), d: [S.circ(O, r, 'g-aux'), ...V.map((v, k) => S.pt(v, String(k + 1), v.x >= O.x ? 8 : -20, v.y > O.y ? 18 : -6))] },
        { t: L('Une cada punto con el que está tres puestos más allá: 1 con 4, 4 con 7, 7 con 2…'), d: [S.poly(ord.slice(0, 4), 'g-main', false)] },
        { t: L('Sigue hasta volver al punto 1: aparece la estrella de ocho puntas.'), d: [S.poly(ord, 'g-res')] }
      ] };
    },
    dodecagono(L) {
      const O = P(300, 215), r = 150, V = [...Array(12)].map((_, k) => G.polar(O, r, k * 30 - 90));
      const ext = [0, 3, 6, 9];
      return { title: L('Dodecágono regular inscrito en una circunferencia'), vb: [600, 430], yt: 'https://www.youtube.com/watch?v=LSx-ra1sgJY', steps: [
        { t: L('Traza la circunferencia y dos diámetros perpendiculares.'), d: [S.circ(O, r, 'g-aux'), S.seg(V[0], V[6], 'g-aux'), S.seg(V[3], V[9], 'g-aux'), ...ext.map(k => S.pt(V[k], '', 0, 0))] },
        { t: L('Con centro en cada uno de los cuatro extremos y el mismo radio de la circunferencia, traza un arco que la corte en dos puntos.'), d: ext.map(k => S.mark(V[k], V[(k + 2) % 12], 10) + S.mark(V[k], V[(k + 10) % 12], 10)) },
        { t: L('Ya tienes la circunferencia dividida en 12 partes iguales.'), d: V.map((v, k) => S.pt(v, String(k + 1), v.x >= O.x - 1 ? 8 : -22, v.y > O.y ? 18 : -6)) },
        { t: L('Une los doce puntos en orden.'), d: [S.poly(V)] }
      ] };
    },
    estrella12(L) {
      const O = P(300, 215), r = 150, V = [...Array(12)].map((_, k) => G.polar(O, r, k * 30 - 90));
      const ord = [...Array(12)].map((_, k) => V[(k * 5) % 12]);
      return { title: L('Estrella de doce puntas'), vb: [600, 430], yt: 'https://www.youtube.com/watch?v=LSx-ra1sgJY', steps: [
        { t: L('Divide la circunferencia en 12 partes iguales, como en el dodecágono.'), d: [S.circ(O, r, 'g-aux'), ...V.map((v, k) => S.pt(v, String(k + 1), v.x >= O.x - 1 ? 8 : -22, v.y > O.y ? 18 : -6))] },
        { t: L('Une cada punto con el que está cinco puestos más allá: 1 con 6, 6 con 11, 11 con 4…'), d: [S.poly(ord.slice(0, 5), 'g-main', false)] },
        { t: L('Sigue hasta volver al punto 1: aparece la estrella de doce puntas, la reina de los alicatados.'), d: [S.poly(ord, 'g-res')] }
      ] };
    },
    redCuadrada(L) {
      const x0 = 120, y0 = 360, s = 60, n = 6;
      const xs = [...Array(n + 1)].map((_, k) => x0 + k * s), ys = [...Array(n)].map((_, k) => y0 - k * s);
      return { title: L('Red modular cuadrada'), vb: [600, 420], yt: 'https://www.youtube.com/watch?v=9t0BymZifc4', steps: [
        { t: L('Traza una recta horizontal y, con escuadra y cartabón, una perpendicular en su extremo.'), d: [S.seg(P(80, y0), P(520, y0), 'g-data'), S.seg(P(x0, y0 + 30), P(x0, 40), 'g-data'), S.ra(P(x0, y0), P(1, 0), P(0, -1), 14)] },
        { t: L('Con el compás, lleva la medida del módulo varias veces sobre las dos rectas.'), d: xs.slice(1).map(x => S.mark(P(x - s, y0), P(x, y0), 8)).concat(ys.slice(1).map(y => S.mark(P(x0, y + s), P(x0, y), 8))) },
        { t: L('Por cada marca, traza paralelas deslizando la escuadra sobre el cartabón: verticales y horizontales.'), d: xs.slice(1).map(x => S.seg(P(x, y0), P(x, y0 - (n - 1) * s), 'g-main')).concat(ys.slice(1).map(y => S.seg(P(x0, y), P(x0 + n * s, y), 'g-main'))) },
        { t: L('Ya tienes la red: cada cuadrado es un módulo.'), d: [S.poly([P(x0 + 2 * s, y0 - s), P(x0 + 3 * s, y0 - s), P(x0 + 3 * s, y0 - 2 * s), P(x0 + 2 * s, y0 - 2 * s)], 'g-res')] }
      ] };
    },
    redTriangular(L) {
      const x0 = 70, y0 = 370, s = 70, hgt = s * Math.sqrt(3) / 2, n = 5, filas = 4;
      const pto = (k, t) => P(x0 + k * s + t * s / 2, y0 - t * hgt);          /* recorre las rectas a 60º */
      const base = [...Array(n + 1)].map((_, k) => pto(k, 0));
      const L60 = base.map((_, k) => S.seg(pto(k, 0), pto(k, filas), 'g-main'));
      const L120 = [];
      for (let k = 1; k <= n + filas; k++) {
        const t0 = Math.max(0, k - n), t1 = Math.min(filas, k);
        if (t1 > t0) L120.push(S.seg(pto(k - t0, t0), pto(k - t1, t1), 'g-main'));
      }
      const H = [...Array(filas)].map((_, f) => S.seg(pto(0, f + 1), pto(n, f + 1), 'g-main'));
      const cen = pto(1, 2);
      return { title: L('Red modular triangular'), vb: [600, 420], yt: 'https://www.youtube.com/watch?v=Bghonj22lq4', steps: [
        { t: L('Traza una recta horizontal y lleva con el compás la medida del lado varias veces.'), d: [S.seg(P(30, y0), P(470, y0), 'g-data'), ...base.slice(1).map((p, k) => S.mark(base[k], p, 8))] },
        { t: L('Por cada marca, traza rectas a 60º con el cartabón.'), d: L60 },
        { t: L('Gira el cartabón y traza rectas a 120º que pasen por los mismos cruces.'), d: L120 },
        { t: L('Une los cruces con horizontales: ya tienes la red de triángulos equiláteros. Seis triángulos forman un hexágono.'), d: H.concat([S.poly([...Array(6)].map((_, k) => G.polar(cen, s, k * 60)), 'g-res')]) }
      ] };
    },
    hueso(L) {
      const x0 = 180, y0 = 90, a = 240, q = a / 4, d = 30;
      const A = P(x0, y0), B = P(x0 + a, y0), C = P(x0 + a, y0 + a), D = P(x0, y0 + a);
      const arriba = [P(x0 + q, y0), P(x0 + q + d, y0 - d), P(x0 + 3 * q - d, y0 - d), P(x0 + 3 * q, y0)];
      const abajo = arriba.map(p => P(p.x, 2 * y0 + a - p.y));
      const izq = [P(x0, y0 + q), P(x0 + d, y0 + q + d), P(x0 + d, y0 + 3 * q - d), P(x0, y0 + 3 * q)];
      const der = izq.map(p => P(2 * x0 + a - p.x, p.y));
      const contorno = [A, ...arriba, B, ...der, C, ...abajo.slice().reverse(), D, ...izq.slice().reverse()];
      const marcas = [1, 2, 3].flatMap(k => [P(x0 + k * q, y0), P(x0 + k * q, y0 + a), P(x0, y0 + k * q), P(x0 + a, y0 + k * q)]);
      return { title: L('El hueso nazarí'), vb: [600, 400], yt: 'https://www.youtube.com/watch?v=TGqOPK25zng', steps: [
        { t: L('Dibuja un cuadrado.'), d: [S.poly([A, B, C, D], 'g-data')] },
        { t: L('Divide cada lado en cuatro partes iguales.'), d: marcas.map(p => S.pt(p, '', 0, 0)) },
        { t: L('Arriba y abajo, sobre las dos partes centrales, dibuja un trapecio hacia fuera con lados a 45º.'), d: [S.poly(arriba, 'g-main', false), S.poly(abajo, 'g-main', false)] },
        { t: L('A izquierda y derecha, dibuja el mismo trapecio hacia dentro: lo que sale por arriba entra por los lados.'), d: [S.poly(izq, 'g-main', false), S.poly(der, 'g-main', false)] },
        { t: L('Repasa el contorno: es el hueso. Girándolo 90º y repitiéndolo, encaja con sus vecinos sin dejar huecos.'), d: [S.poly(contorno, 'g-res')] }
      ] };
    },
    pajarita(L) {
      const l = 300, A = P(150, 330), B = P(450, 330), C = P(300, 330 - l * Math.sqrt(3) / 2), Gc = P(300, (330 * 2 + C.y) / 3);
      const lados = [[A, B], [B, C], [C, A]], r = l / 2;
      const Ms = lados.map(([X, Y]) => G.lerp(X, Y, .5));
      const arcos = (cl) => lados.map(([X, Y], i) => arcoEntre(X, Ms[i], r, Gc, true, cl) + arcoEntre(Ms[i], Y, r, Gc, false, cl));
      return { title: L('La pajarita nazarí'), vb: [600, 400], yt: 'https://www.youtube.com/watch?v=8tbkSSk8-jA', steps: [
        { t: L('Dibuja un triángulo equilátero.'), d: [S.poly([A, B, C], 'g-data'), S.pt(A, 'A', -20, 18), S.pt(B, 'B', 8, 18), S.pt(C, 'C', 10, -6)] },
        { t: L('Marca el punto medio de cada lado (con la mediatriz).'), d: Ms.map((m, i) => S.pt(m, 'M' + (i + 1), i === 2 ? -36 : 10, i === 0 ? 22 : 0)) },
        { t: L('En cada lado, desde el vértice hasta el punto medio, traza un arco hacia fuera con radio igual a medio lado.'), d: lados.map(([X], i) => arcoEntre(X, Ms[i], r, Gc, true, 'g-arc')) },
        { t: L('Desde el punto medio hasta el otro vértice, traza el mismo arco hacia dentro. Es un giro de 180º alrededor del punto medio.'), d: lados.map(([, Y], i) => arcoEntre(Ms[i], Y, r, Gc, false, 'g-arc')) },
        { t: L('Repasa la silueta: es la pajarita. Girándola 60º y 120º, rellena el plano.'), d: arcos('g-res') }
      ] };
    }
  };

  /* =============== TEXTOS =============== */
  const ES = {
    t: {},
    ui: {
      indice: 'Índice', tocAria: 'Índice de la teoría', cuadernoLabel: 'En tu Manual de DT:', misionK: 'MISIÓN',
      diasIntro: 'La teoría está repartida en <b>cinco días</b>. Cada día se lee o se explica en clase en <b>15 minutos como máximo</b> y te prepara para una actividad. Las construcciones se ven <b>paso a paso</b>: pulsa ▶ y repítelas en tu Manual de DT. Los vídeos son para practicar en casa.',
      diaK: 'DÍA', minutos: '15 min', prepara: 'Te prepara para', actK: 'Actividad',
      dias: ['La geometría de al-Ándalus', 'Los polígonos', 'Módulos y redes', 'Transformaciones geométricas', 'Del azulejo al mural'],
      saberK: 'Saber básico', verMas: 'Para ver más (en casa)', abreYT: 'Se abre en YouTube',
      subt: 'Los vídeos están en español. En YouTube puedes activar los subtítulos y traducirlos automáticamente a tu idioma.',
      videosT: 'Vídeos de la unidad', videosP: 'Todos los vídeos de la teoría, ordenados por días. Míralos con el compás en la mano y repite cada construcción en tu Manual de DT.'
    },
    sec: {
      historia: ['Una breve historia del dibujo técnico', h => `
        <ol class="fases-n2">
          <li><b>Egipto</b><span>Los «tensores de cuerda» medían y trazaban los campos y los templos con cuerdas anudadas.</span></li>
          <li><b>Grecia</b><span>Euclides (siglo III a. C.) reúne en los <i>Elementos</i> la geometría que se construye solo con regla y compás.</span></li>
          <li><b>Al-Ándalus</b><span>Los alarifes, maestros de obras, trazaban arcos, cúpulas y alicatados con compás y escuadra, sin medir con números.</span></li>
          <li><b>Siglo XVIII</b><span>Gaspard Monge crea la geometría descriptiva: representar el espacio sobre el plano. Es la base del dibujo técnico actual.</span></li>
        </ol>
        <p class="tip"><b>La idea clave:</b> durante siglos, la belleza de los edificios se ha construido con los mismos instrumentos que usas en clase.</p>`],

      alicatado: ['El alicatado: un puzle de cerámica', h => `
        <p>Un <b>alicatado</b> se hace con piezas de cerámica vidriada, cada una de <b>un solo color</b>, que se cortan una a una y se encajan como un puzle. Así se cubrían los zócalos de los palacios nazaríes.</p>
        <ul class="cual cual3">
          <li><b>Alicatado</b><span>Piezas recortadas y encajadas. Cada color es una pieza distinta.</span></li>
          <li><b>Cuerda seca</b><span>Azulejo entero en el que los colores se separan con una línea de grasa que no deja que se mezclen al cocerse.</span></li>
          <li><b>Arista</b><span>Azulejo con el dibujo en relieve, hecho con molde. Las aristas separan los colores. Muy típico de la cerámica de Triana.</span></li>
        </ul>
        <p class="ojo"><b>No confundas:</b> el alicatado no se pinta; se <b>recorta</b>. Por eso todo depende de que la geometría encaje.</p>`],

      patrimonio: ['¿Dónde está en Andalucía?', h => `
        <ul class="cards3">
          <li><b>La Alhambra (Granada)</b><span>Palacio nazarí (siglos XIII–XV). Zócalos de alicatado en el Salón de Embajadores del palacio de Comares, en el Mexuar y en las torres.</span></li>
          <li><b>El Alcázar de Sevilla</b><span>Palacio mudéjar de Pedro I (siglo XIV), hecho por artesanos que conocían el arte nazarí.</span></li>
          <li><b>La Mezquita de Córdoba</b><span>Su geometría de arcos, celosías y estrellas en las cúpulas es anterior a la Alhambra.</span></li>
        </ul>
        <p>El artista holandés <b>M. C. Escher</b> visitó la Alhambra en 1922 y en 1936. Allí copió los alicatados en su cuaderno y descubrió la idea que le hizo famoso: <b>llenar el plano con figuras que encajan sin dejar huecos</b>.</p>
        ${h.cuaderno('pega o dibuja un zócalo de la Alhambra y marca encima con color la estrella, la red y lo que se repite.')}`],

      clasificacion: ['Clasificación de los polígonos', h => `
        <p class="def">Cuando una serie de rectas del mismo plano se cortan dos a dos se forma una <b>línea poligonal</b>. Un <b>polígono</b> es la porción del plano delimitada por una línea poligonal cerrada. Sus elementos son los <b>lados</b> y los <b>vértices</b>, y tiene <b>perímetro</b> y <b>área</b>.</p>
        <ul class="cards3">
          <li><b>Según su regularidad</b><span><strong>Regulares:</strong> lados y ángulos iguales. <strong>Semirregulares:</strong> equiláteros (lados iguales) o equiángulos (ángulos iguales). <strong>Irregulares:</strong> lados y ángulos distintos.</span></li>
          <li><b>Según su relación con la circunferencia</b><span><strong>Inscritos:</strong> sus vértices están sobre la circunferencia. <strong>Circunscritos:</strong> sus lados son tangentes a la circunferencia.</span></li>
          <li><b>Según su concavidad o convexidad</b><span><strong>Convexos:</strong> al prolongar sus lados, no cortan al polígono. <strong>Cóncavos:</strong> al prolongar algún lado, sí lo corta. También hay polígonos cruzados y estrellados.</span></li>
        </ul>
        <div class="mix-game d2-game" data-d2="poligono"></div>
        <h4>Triángulos</h4>
        <p>Un <b>triángulo</b> es un polígono de tres lados. Sus ángulos interiores suman 180º, su perímetro es a + b + c y su área, base × altura ÷ 2.</p>
        <ul class="cards3 c2">
          <li><b>Según sus lados</b><span><strong>Equilátero:</strong> tres lados iguales. <strong>Isósceles:</strong> dos lados iguales. <strong>Escaleno:</strong> tres lados distintos.</span></li>
          <li><b>Según sus ángulos</b><span><strong>Rectángulo:</strong> un ángulo de 90º. <strong>Acutángulo:</strong> tres ángulos agudos. <strong>Obtusángulo:</strong> un ángulo de más de 90º.</span></li>
        </ul>
        <p class="ojo"><b>Ojo:</b> como los ángulos suman 180º, un triángulo no puede tener dos ángulos rectos, y el equilátero solo puede ser acutángulo.</p>
        <div class="mix-game d2-game" data-d2="triangulos"></div>
        <h4>Cuadriláteros</h4>
        <p>Un <b>cuadrilátero</b> es un polígono de cuatro lados. Sus vértices se nombran con letras mayúsculas en sentido antihorario y sus ángulos interiores suman 360º. La <b>diagonal</b> es el segmento que une dos vértices no consecutivos y divide el cuadrilátero en dos triángulos.</p>
        <ul class="cards3 c2">
          <li><b>Paralelogramos</b><span>Lados paralelos dos a dos: <strong>cuadrado</strong>, <strong>rectángulo</strong>, <strong>rombo</strong> y <strong>romboide</strong>.</span></li>
          <li><b>No paralelogramos</b><span>Sus lados no son paralelos dos a dos. <strong>Trapecios</strong> (dos lados paralelos): rectángulo, isósceles y escaleno. <strong>Trapezoides</strong> (ningún lado paralelo): rectángulo, bisósceles y escaleno.</span></li>
        </ul>
        <div class="mix-game d2-game" data-d2="cuadrilateros"></div>
        ${h.cuaderno('haz una página de clasificación: croquis a mano alzada de los triángulos (por lados y por ángulos) y de los cuadriláteros, cada uno con su nombre.')}`],

      elementos: ['Elementos del polígono regular', h => `
        <p class="def">Un <b>polígono regular</b> es aquel que tiene todos sus lados iguales y todos sus ángulos iguales. Además de vértices, lados y diagonales, tiene estos elementos:</p>
        ${h.fig('elementos')}
        <ul class="cual">
          <li><b>Circunferencias</b><span>La <strong>circunscrita</strong> pasa por todos los vértices; la <strong>inscrita</strong> es tangente a todos los lados.</span></li>
          <li><b>Centro</b><span>Centro común de las dos circunferencias.</span></li>
          <li><b>Radio</b><span>Segmento del centro a un vértice.</span></li>
          <li><b>Apotema</b><span>Segmento del centro al punto medio de un lado. Es el radio de la circunferencia inscrita.</span></li>
          <li><b>Ángulo central</b><span>Ángulo entre dos radios; su valor es 360º / nº de lados.</span></li>
          <li><b>Ángulo interior</b><span>Ángulo entre dos lados consecutivos; es el suplementario del central.</span></li>
          <li><b>Ángulo exterior</b><span>Ángulo adyacente al interior al prolongar un lado; es igual al central.</span></li>
          <li><b>Coeficiente L/R</b><span>Cociente del lado entre el radio: mayor que 1 si tiene menos de 6 lados, igual a 1 en el hexágono y menor que 1 si tiene más de 6.</span></li>
        </ul>
        <p><b>Perímetro</b> = longitud del lado × número de lados. <b>Área</b> = perímetro × apotema / 2. <b>Ángulo interior</b>: α = 180º · (n − 2) / n.</p>
        <p class="tip"><b>Para la Alhambra:</b> un polígono regular llena el plano él solo si su ángulo interior cabe un número exacto de veces en 360º. Pruébalo en la calculadora.</p>
        <div class="mix-game d2-game" data-d2="angulos"></div>`],

      poligonos: ['Construir polígonos regulares', h => `
        <p>Un polígono regular se puede construir <b>conocido el radio</b> (inscrito en la circunferencia), <b>conocido el lado</b> o conocidos otros datos. Recuerda de la unidad 1: ya sabes construir el triángulo, el cuadrado, el pentágono y el hexágono.</p>
        ${h.player('octogono')}
        ${h.player('octogonoLado')}
        ${h.player('dodecagono')}`],

      estrellados: ['Polígonos estrellados', h => `
        <p class="def">Los <b>polígonos estrellados</b> son polígonos regulares con forma de estrella, obtenidos al unir de dos en dos, de tres en tres… los vértices de un polígono regular convexo. Se empieza por un vértice cualquiera y se cierra al llegar de nuevo al origen.</p>
        <ul class="cual">
          <li><b>Paso</b><span>Número de divisiones de la circunferencia que abarca un lado del polígono estrellado.</span></li>
          <li><b>Género</b><span>Número de cuerdas de la circunferencia que forman el polígono estrellado.</span></li>
          <li><b>Especie</b><span>Número de vueltas necesarias para cerrar el polígono.</span></li>
          <li><b>Núcleo</b><span>Polígono que surge dentro del polígono estrellado.</span></li>
          <li><b>Nodo</b><span>Nombre con el que se conocen los vértices del polígono estrellado.</span></li>
        </ul>
        <p>La estrella de ocho de la Alhambra une 8 puntos de 3 en 3: es de 8º género y 3ª especie.</p>
        <p class="ojo"><b>Ojo:</b> si se cierra un polígono antes de volver al origen, no es un polígono estrellado, sino varios polígonos regulares. Por ejemplo, 6 puntos unidos de 2 en 2 dan dos triángulos.</p>
        ${h.player('estrella8')}
        ${h.player('estrella12')}
        <div class="mix-game d2-game" data-d2="estrellas"></div>`],

      modulos: ['Módulo, submódulo y supermódulo', h => `
        <p class="def">El <b>módulo</b> es una unidad de medida que sirve de referencia para organizar y relacionar las diferentes partes de una forma o de una composición. Puede descomponerse en <b>submódulos</b> o integrarse en <b>supermódulos</b>.</p>
        <ul class="cards3 c2">
          <li><b>Módulo natural</b><span>Extraído de un elemento del propio objeto representado (la cabeza en la anatomía, la hoja en la botánica).</span></li>
          <li><b>Módulo constructivo</b><span>Derivado de la técnica de construcción o de la materialidad (el ladrillo, la baldosa, el bloque).</span></li>
          <li><b>Módulo geométrico</b><span>Basado en figuras geométricas simples, como el triángulo, el cuadrado o el hexágono, que sirven como unidad generadora.</span></li>
          <li><b>Módulo matemático</b><span>Resultado de una proporción numérica o una relación aritmética, como la proporción áurea o el <strong>Modulor</strong> de Le Corbusier.</span></li>
        </ul>`],

      redes: ['Estructuras y redes modulares', h => `
        <p class="def">Una <b>estructura</b> es la disposición general de los componentes de una imagen. Una <b>red</b> es un caso particular de estructura regular: consiste en la división del plano mediante polígonos (triángulos, cuadrados, hexágonos…) que generan campos sobre los cuales se insertan motivos repetidos, llamados <b>módulos</b>.</p>
        ${h.fig('redes4')}
        <ul class="cual">
          <li><b>Ortogonales</b><span>Formadas por líneas horizontales y verticales que crean una retícula regular.</span></li>
          <li><b>Diagonales</b><span>Basadas en ejes oblicuos que aportan dinamismo y tensión visual.</span></li>
          <li><b>Triangulares o hexagonales</b><span>Derivadas de polígonos regulares; permiten una organización compacta y estable.</span></li>
          <li><b>Radiales</b><span>Organizadas a partir de un punto central; distribuyen los elementos de manera concéntrica o en espiral.</span></li>
        </ul>
        <p>Una red es <b>abierta</b> si puede seguir creciendo en todas direcciones, y <b>cerrada</b> si termina dentro de un contorno (por ejemplo, un rosetón).</p>
        ${h.fig('teselas')}
        <p>Solo hay <b>tres polígonos regulares</b> que llenan el plano solos sin dejar huecos: el <b>triángulo</b>, el <b>cuadrado</b> y el <b>hexágono</b>, porque sus ángulos suman exactamente 360º alrededor de cada vértice. Si se combinan varios polígonos, aparecen las redes <b>semirregulares</b>, como la de octógonos y cuadrados, muy usada en los zócalos.</p>
        <div class="mix-game d2-game" data-d2="redes"></div>
        ${h.player('redCuadrada')}
        ${h.player('redTriangular')}`],

      transformaciones: ['Las transformaciones geométricas', h => `
        <p class="def">Una <b>transformación geométrica</b> es una ley que establece una correspondencia entre los elementos de dos formas geométricas. Las <b>transformaciones isométricas o movimientos</b> conservan la forma y el tamaño de la figura original, aunque puedan variar su posición y/u orientación. Por eso los módulos encajan.</p>
        ${h.fig('transf')}
        <ul class="cual">
          <li><b>Traslación</b><span>Movimiento de desplazamiento rectilíneo según un <strong>vector</strong> que indica su dirección, sentido y magnitud. Mantiene la orientación.</span></li>
          <li><b>Giro</b><span>Movimiento de trayectoria circular que se realiza alrededor de un punto fijo llamado <strong>centro</strong>, con una determinada <strong>amplitud</strong> y sentido. Varía la orientación.</span></li>
          <li><b>Simetría central</b><span>Es un giro de 180º.</span></li>
          <li><b>Simetría axial</b><span>A cada punto P le corresponde un punto P′ alineado con él, sobre una perpendicular al <strong>eje</strong> y a la misma distancia de este.</span></li>
        </ul>
        <ul class="cards3 c2">
          <li><b>Directos o acordes</b><span>Mantienen el sentido de lectura de sus puntos: traslación, giro y simetría central. Una «F» sigue leyéndose bien.</span></li>
          <li><b>Inversos o discordes</b><span>Invierten el sentido de lectura tras la transformación: la simetría axial. La «F» aparece invertida.</span></li>
        </ul>
        <div class="mix-game d2-game" data-d2="mueveF"></div>
        <div class="mix-game d2-game" data-d2="queTransf"></div>`],

      producto: ['Producto de movimientos', h => `
        <p>Si aplicas dos movimientos seguidos, el resultado es otro movimiento:</p>
        <ul class="cards3">
          <li><b>Dos simetrías axiales de ejes paralelos</b><span>Equivalen a una <strong>traslación</strong>. El vector mide el doble de la distancia entre los ejes.</span></li>
          <li><b>Dos simetrías axiales de ejes que se cortan</b><span>Equivalen a un <strong>giro</strong> con centro en el punto de corte y el doble del ángulo que forman los ejes.</span></li>
          <li><b>Dos simetrías centrales</b><span>Equivalen a una <strong>traslación</strong>. El vector mide el doble de la distancia entre los centros.</span></li>
        </ul>
        ${h.player('producto')}
        <p>En un rosetón de la Alhambra puedes contar sus <b>ejes de simetría</b> y su <b>orden de giro</b> (cuántas veces coincide consigo mismo al dar una vuelta completa).</p>
        <div class="mix-game d2-game" data-d2="roseton"></div>`],

      homotecia: ['La homotecia: ampliar y reducir', h => `
        <p class="def">Las <b>transformaciones isomórficas</b> conservan la forma de la figura (sus ángulos), pero no el tamaño: las nuevas medidas son proporcionales. La <b>homotecia de centro O y razón K</b> hace corresponder a todo punto P un punto homólogo P′, alineado con P y con O, tal que OP′/OP = K.</p>
        ${h.fig('homotecia')}
        <ul class="cards3 c2">
          <li><b>Según el signo de K</b><span><strong>K positiva:</strong> homotecia directa (P′ al mismo lado de O). <strong>K negativa:</strong> homotecia inversa (al lado contrario).</span></li>
          <li><b>Según el tamaño</b><span><strong>|K| &lt; 1:</strong> reducción. <strong>|K| &gt; 1:</strong> ampliación. <strong>K = 1:</strong> identidad. <strong>K = −1:</strong> simetría central.</span></li>
        </ul>
        <p class="ojo"><b>No es un movimiento:</b> cambia el tamaño. Por eso no sirve para encajar piezas iguales en un alicatado, pero sí para dibujar el mismo diseño a otra escala.</p>`],

      nazaries: ['El truco nazarí: deformar sin dejar huecos', h => `
        <p>Los alarifes partían de un polígono que llena el plano y lo <b>deformaban</b>: lo que quitaban por un lado lo añadían por otro. Así la pieza sigue encajando con sus vecinas.</p>
        ${h.player('hueso')}
        ${h.player('pajarita')}
        <p class="tip"><b>Para tu azulejo:</b> puedes partir de un cuadrado o de un triángulo, deformarlo así y repetirlo con traslaciones y giros.</p>`],

      precision: ['Precisión, claridad y limpieza', h => `
        <ul class="cual">
          <li><b>Lápiz duro (2H)</b><span>Para la red y los trazados auxiliares: líneas finas y claras.</span></li>
          <li><b>Lápiz blando (HB o B)</b><span>Para el resultado: líneas firmes que se distinguen de las auxiliares.</span></li>
          <li><b>Compás</b><span>Mina afilada y a la misma altura que la punta, para que los arcos pasen justo por los puntos.</span></li>
          <li><b>Escuadra y cartabón</b><span>Limpios antes de empezar, para no arrastrar grafito sobre el dibujo.</span></li>
        </ul>
        <p class="ojo"><b>No borres los trazados auxiliares:</b> son la prueba de cómo has construido tu diseño.</p>`],

      mural: ['Del azulejo al mural', h => `
        <ol class="fases-n2">
          <li><b>Medida común</b><span>Todos los azulejos tienen la medida que indique tu profesor, para que encajen en el mural.</span></li>
          <li><b>Construir</b><span>Traza tu diseño con instrumentos a tamaño final sobre el cartón.</span></li>
          <li><b>Colorear</b><span>Como en un alicatado: cada zona de un solo color y sin salirte.</span></li>
          <li><b>Encajar</b><span>Comprueba que la red continúa en los bordes: tu azulejo tiene que «seguir» en el de al lado.</span></li>
          <li><b>Montar</b><span>Entre toda la clase, el mural se monta y se expone en el centro.</span></li>
        </ol>
        <div class="mix-game d2-game" data-d2="azulejo"></div>`]
    },

    form: {
      aviso: 'Evaluación formativa: no pone nota. Te sirve para saber cómo vas y qué mejorar. Se guarda solo en este dispositivo.',
      borrar: 'Borrar', confirmar: '¿Seguro? Pulsa otra vez.',
      fb: { titulo: 'Plantilla de feedback · actividad 1', intro: 'Repasa tu página del Manual con tu profesor o con un compañero y marca lo que ya está conseguido.', crit: 'Criterio', cols: ['Lo hago', 'Lo explico'], grupos: [
        ['Contexto del alicatado', [
          ['IL 1.2.1', '1.2', 'Lugar, época y técnica del alicatado (alicatado, cuerda seca o arista).', '01'],
          ['IL 1.2.1', '1.2', 'Por qué la geometría era tan importante para los alarifes.', '1']]],
        ['Geometría del alicatado', [
          ['IL 1.2.2', '1.2', 'Estrella o polígono principal y sus ejes de simetría.', '01'],
          ['IL 1.2.2', '1.2', 'Transformación que se repite y dónde se ve.', '01'],
          ['IL 2.1.1', '2.1', 'Croquis a mano alzada con la red marcada en color y su tipo.', '01'],
          ['IL 2.1.1', '2.1', 'Módulo marcado en el croquis.', '0']]]] },
      escala: { titulo: 'Escala de valoración · actividad 2', intro: 'Marca en qué nivel está cada construcción de tu Manual. Vuelve a marcarla cuando la mejores.', niveles: ['Inicial', 'En proceso', 'Conseguido', 'Destacado'], items: [
        ['IL 2.2.1', 'Clasifico triángulos y cuadriláteros y rotulo los elementos del polígono regular.'],
        ['IL 2.2.1', 'Construyo el octógono (inscrito y dado el lado) y el dodecágono.'],
        ['IL 2.2.1', 'Construyo las estrellas de 8 y 12 puntas eligiendo bien el paso.'],
        ['IL 2.2.2', 'Construyo una red cuadrada y una triangular regulares.'],
        ['IL 2.2.3', 'Aplico las cuatro transformaciones y el producto de dos simetrías.'],
        ['IL 2.2.3', 'Construyo el hueso y la pajarita nazaríes.'],
        ['IL 2.3.1', 'Mi Manual está limpio y con los trazados auxiliares visibles.']] },
      diana: { titulo: 'Diana del azulejo · actividad 3', intro: 'Cada eje es un aspecto de tu azulejo. Pulsa el anillo en el que estás: cuanto más hacia fuera, mejor. Usa la 1.ª revisión con los bocetos y la 2.ª con el azulejo terminado, y compara las dos formas.', niveles: ['Inicial', 'En proceso', 'Conseguido', 'Destacado'],
        ejes: [['Bocetos', 'IL 2.1.2'], ['Red y módulo', 'IL 2.2.4'], ['Polígono o estrella', 'IL 2.2.4'], ['Transformaciones', 'IL 2.2.4'], ['Acabado', 'IL 2.3.2']], rondas: ['1.ª revisión: bocetos', '2.ª revisión: azulejo'],
        mejora: t => `Para mejorar: ${t}.` },
      semaforo: { titulo: 'Semáforo de repaso · examen', intro: 'Antes del examen, marca cómo llevas cada contenido. Lo que esté en rojo o en ámbar, repásalo en la Teoría y con sus juegos.', dia: 'Teoría · día',
        luces: ['Necesito repasarlo', 'Casi lo tengo', 'Lo domino'], items: [
          ['Historia del dibujo técnico y patrimonio andaluz', 1], ['Clasificación de polígonos', 2], ['Elementos del polígono regular', 2], ['Construcción de polígonos regulares', 2], ['Polígonos estrellados', 2],
          ['Módulos y redes', 3], ['Transformaciones y producto de simetrías', 4], ['Homotecia', 4], ['Piezas nazaríes', 4]],
        repasa: t => `Repasa primero: ${t}.`, listo: '¡Todo en verde! Estás listo para el examen.' }
    },
    juegos: {
      poligono: { titulo: '¿Qué polígono soy?', instr: 'Pulsa una figura y después la columna donde va.', cats: ['Regular', 'Semirregular', 'Irregular convexo', 'Irregular cóncavo'],
        items: [['Hexágono regular', 0], ['Pentágono regular', 0], ['Pentágono cóncavo', 3], ['Cuadrilátero irregular', 2], ['Rectángulo', 1], ['Flecha (heptágono)', 3], ['Triángulo isósceles', 2], ['Octógono regular', 0], ['Rombo', 1]],
        ok: '¡Bien!', ko: 'Esa no es su columna. Fíjate en si tiene los lados iguales, los ángulos iguales y si al prolongar un lado corta al polígono.', fin: '¡Todos clasificados! El rectángulo (ángulos iguales) y el rombo (lados iguales) son semirregulares.', reset: 'Otra vez' },
      cuadrilateros: { titulo: 'El árbol de los cuadriláteros', instr: 'Pulsa un cuadrilátero y después su rama del árbol.', cats: ['Paralelogramos', 'Trapecios', 'Trapezoides'],
        items: [['Cuadrado', 0], ['Rectángulo', 0], ['Rombo', 0], ['Romboide', 0], ['Trapecio isósceles', 1], ['Trapecio rectángulo', 1], ['Trapecio escaleno', 1], ['Trapezoide', 2]],
        ok: '¡Bien!', ko: 'Cuenta cuántas parejas de lados paralelos tiene.', fin: '¡Árbol completo! Dos parejas de lados paralelos: paralelogramo. Una: trapecio. Ninguna: trapezoide.', reset: 'Otra vez' },
      triangulos: { titulo: 'Tablero de triángulos', instr: 'Pulsa una casilla: combina el tipo según los lados con el tipo según los ángulos. ¿Existen todos?',
        lados: ['Equilátero', 'Isósceles', 'Escaleno'], angulos: ['Acutángulo', 'Rectángulo', 'Obtusángulo'],
        vacio: 'Elige una casilla del tablero.', imposible: 'Este triángulo no existe: un equilátero tiene sus tres ángulos de 60º, así que no puede tener un ángulo recto ni uno obtuso.' },
      angulos: { titulo: 'Calculadora de ángulos', instr: 'Mueve el control para cambiar el número de lados.', lados: 'Número de lados', central: 'Ángulo central (360º ÷ n)', interior: 'Ángulo interior (180º − central)', suma: 'Suma de los ángulos interiores',
        siTesela: k => `✔ Llena el plano él solo: caben ${k} alrededor de cada vértice.`, noTesela: '✘ Solo, no llena el plano: dejaría huecos o se montaría.',
        reto: 'Reto: encuentra los polígonos regulares que llenan el plano solos.', logrado: '¡Los tres encontrados!' },
      estrellas: { titulo: 'Fábrica de estrellas', instr: 'Elige cuántos puntos tiene la circunferencia y el paso con que los unes.', puntos: 'Puntos', paso: 'Paso',
        convexo: n => `Con paso 1 sale el polígono regular convexo de ${n} lados.`, estrella: (n, p) => `✔ Polígono estrellado de ${n}º género y ${p}ª especie: se cierra al volver al origen.`,
        falso: (g, k) => `No es un polígono estrellado: se cierra antes de volver al origen y salen ${g} polígonos regulares de ${k} lados.` },
      redes: { titulo: '¿Qué red es?', instr: 'Pulsa un alicatado y después el tipo de red que lo ordena.', cats: ['Ortogonal', 'Diagonal', 'Triangular o hexagonal', 'Radial', 'Semirregular'],
        items: [['Cuadrícula', 0], ['Rombos a 45º', 1], ['Triángulos', 2], ['Panal', 2], ['Rosetón', 3], ['Octógonos y cuadrados', 4]],
        ok: '¡Bien!', ko: 'Mira la dirección de las líneas: ¿horizontales y verticales, a 45º, a 60º o saliendo de un centro?', fin: '¡Todas las redes reconocidas!', reset: 'Otra vez' },
      mueveF: { titulo: 'Mueve la F', instr: 'Lleva la F rosa hasta la silueta discontinua con el menor número de movimientos.', nivel: 'Nivel',
        arriba: 'Trasladar arriba', abajo: 'Trasladar abajo', izquierda: 'Trasladar a la izquierda', derecha: 'Trasladar a la derecha', girar: 'Girar 90º', reflejar: 'Simetría',
        movs: 'Movimientos', sentido: 'Sentido', directo: 'directo (se lee bien)', inverso: 'inverso (del revés)',
        ok: (m, min) => m <= min ? `¡Perfecto! ${m} movimientos, el mínimo posible.` : `¡Conseguido en ${m} movimientos! Se puede hacer en ${min}.`,
        siguiente: 'Siguiente nivel', otraVez: 'Volver a empezar', reiniciar: 'Reiniciar' },
      queTransf: { titulo: '¿Qué transformación es?', instr: 'La F rosa es la original y la azul, la transformada. ¿Qué transformación se ha aplicado?',
        ops: ['Traslación', 'Giro', 'Simetría axial', 'Simetría central', 'Homotecia'], puntos: (a, t) => `${a} de ${t}`,
        ok: '¡Correcto!', ko: 'No es esa. Fíjate si la F cambia de tamaño, si está del revés o si ha girado.', siguiente: 'Siguiente', otraVez: 'Volver a empezar' },
      roseton: { titulo: 'Ejes y giros de un rosetón', instr: 'Cuenta los ejes de simetría y el orden de giro de cada figura.', ejes: 'Ejes de simetría', giro: 'Orden de giro', comprobar: 'Comprobar',
        puntos: (a, t) => `${a} de ${t}`, ok: '¡Correcto!', ko: (e, g) => `No del todo: tiene ${e} ejes de simetría y orden de giro ${g}.`, siguiente: 'Siguiente', otraVez: 'Volver a empezar',
        nota: 'El orden de giro es cuántas veces coincide la figura consigo misma al dar una vuelta completa. Orden 1 significa que solo coincide al llegar a 360º.' },
      azulejo: { titulo: 'Prueba tu azulejo', instr: 'Pinta las casillas del módulo y mira cómo queda el mural según la transformación.', colores: ['Azul', 'Verde', 'Rojo', 'Negro', 'Borrar'],
        modos: ['Traslación', 'Giro', 'Simetría'], mural: 'Vista previa del mural',
        nota: 'Es solo para probar ideas antes de los bocetos: no se guarda nada. Tu diseño de verdad va en el Manual de DT.' }
    },

    mision: {
      titulo: 'Un muro de la Alhambra en el IES',
      reto: 'Los zócalos de la Alhambra parecen magia, pero son <b>geometría</b>: polígonos, estrellas, redes y transformaciones trazados con regla y compás. Tu misión es diseñar y construir <b>un azulejo en cartón</b> con esa geometría. Con los azulejos de toda la clase montaremos <b>un mural colectivo</b> que se expondrá en el centro.',
      fasesT: 'Cómo se juega',
      fases: [
        ['Lee un alicatado', 'Analiza en tu Manual de DT un alicatado andaluz: su historia, su red y su estrella.'],
        ['Taller de construcciones', 'Construye en tu Manual los polígonos, las estrellas, las redes y las piezas nazaríes.'],
        ['Diseña tu azulejo', 'Haz bocetos en el Manual y construye tu azulejo en cartón.'],
        ['Monta el mural', 'Tu azulejo se une a los de tus compañeros en el mural del centro.'],
        ['Examen', 'Demuestra lo que has aprendido en la prueba de la unidad.']
      ],
      entregasT: 'Qué tienes que entregar',
      entregas: [
        'Tu <b>Manual de DT</b> con el análisis del alicatado, los apuntes y las construcciones: fotos en la tarea de Classroom.',
        'Tu <b>azulejo en cartón</b>, en clase, para el mural. Haz también una foto y súbela a Classroom.',
        'Un <b>examen</b> con el contenido de la unidad.'
      ],
      pista: '<b>Pista:</b> en la pestaña <b>Teoría</b> tienes todas las construcciones paso a paso, con su vídeo.'
    },

    act: {
      intro: 'Trabajas de forma <b>individual</b>. Lo que se dibuja va en tu <b>Manual de DT</b> y las fotos, en la tarea de Classroom. El azulejo se hace en <b>cartón</b>.',
      acts: [
        ['Leer un alicatado', 'Análisis', {
          cuaderno: true,
          obj: 'Analizar un alicatado del patrimonio andaluz y descubrir la geometría que lo construye.',
          pasos: [
            'Elige un alicatado andaluz de los que te dé tu profesor.',
            'Sitúalo: dónde está, de qué época es y qué técnica se usó (alicatado, cuerda seca o arista).',
            'Haz un <b>croquis a mano alzada</b> del alicatado y marca encima con color: la <b>red</b> (y di de qué tipo es), el <b>módulo</b> y la <b>estrella o polígono</b> principal.',
            'Cuenta cuántos <b>ejes de simetría</b> tiene la estrella principal.',
            'Escribe qué <b>transformación</b> se repite (traslación, giro o simetría) y dónde la ves.',
            'Explica en dos o tres líneas por qué la geometría era tan importante para los alarifes.'
          ],
          donde: 'Individual, en tu Manual de DT.',
          entrega: 'Fotos de las páginas en la tarea de Classroom.'
        }, '<div class="fw" data-fw="fb"></div>'],
        ['Taller de construcciones', 'Manual', {
          cuaderno: true,
          obj: 'Construir con instrumentos los trazados que necesitas para tu azulejo.',
          pasos: [
            'Toma <b>a mano alzada</b> los apuntes de la teoría (con tus palabras y croquis), con una página de <b>clasificación</b>: croquis de los triángulos y de los cuadriláteros con su nombre.',
            ['Construye con regla, escuadra, cartabón y compás:', [
              'un <b>polígono regular</b> con sus elementos rotulados (centro, radio, apotema, ángulo central e interior);',
              'el <b>octógono</b> inscrito, el <b>octógono dado el lado</b> y la <b>estrella de ocho puntas</b>;',
              'el <b>dodecágono</b> inscrito y la <b>estrella de doce puntas</b>;',
              'una <b>red cuadrada</b> y una <b>red triangular</b>;',
              'las <b>cuatro transformaciones</b> de una figura sencilla y el <b>producto de dos simetrías</b> de ejes paralelos;',
              'el <b>hueso</b> y la <b>pajarita</b> nazaríes.'
            ]],
            'Deja visibles los <b>trazados auxiliares</b> y escribe el nombre de cada construcción.'
          ],
          donde: 'Individual, en tu Manual de DT.',
          entrega: 'Fotos de las páginas en la tarea de Classroom.'
        }, '<div class="fw" data-fw="escala"></div>'],
        ['Mi azulejo nazarí', 'Diseño', {
          cuaderno: false,
          obj: 'Diseñar y construir un azulejo con geometría nazarí para el mural colectivo.',
          pasos: [
            'En tu Manual de DT, haz <b>tres bocetos</b> a mano alzada con ideas distintas.',
            'Anota en cada boceto el <b>tipo de red</b> y si las transformaciones que usas son <b>directas o inversas</b>.',
            'Elige uno y decide su <b>red</b> (cuadrada o triangular) y su <b>módulo</b>.',
            'Incluye al menos <b>un polígono o una estrella</b> y <b>una transformación</b> (traslación, giro o simetría).',
            'Construye el diseño con instrumentos a <b>tamaño final sobre el cartón</b>, con la medida que indique tu profesor.',
            'Colorea cada zona de un solo color, como un alicatado, y comprueba que la red continúa en los bordes.',
            'Haz una <b>foto</b> de tu azulejo y entrégalo en clase para el mural.'
          ],
          donde: 'Bocetos en tu Manual de DT; azulejo en cartón, en clase.',
          entrega: 'El azulejo, en clase. Fotos de los bocetos y del azulejo en la tarea de Classroom.'
        }, '<div class="fw" data-fw="diana"></div>'],
        ['Examen', 'Examen', {
          obj: 'Demostrar lo que has aprendido en la unidad.',
          pasos: [
            'Repasa la pestaña <b>Teoría</b>, incluidas las construcciones paso a paso.',
            'Lleva <b>regla, escuadra, cartabón y compás</b>.',
            'El examen incluye la <b>clasificación de polígonos</b> y los <b>elementos del polígono regular</b>.',
            'Resuelve las preguntas dejando <b>visibles los trazados auxiliares</b>.'
          ],
          donde: 'En clase. La fecha te la dirá tu profesor.',
          entrega: 'Prueba escrita en clase.'
        }, '<div class="fw" data-fw="semaforo"></div>']
      ],
      cuadSi: '📐 Se realiza en el Manual de DT', cuadNo: 'No se realiza en el Manual de DT',
      cotejoT: 'Lista de cotejo: ¿cómo vas?',
      cotejoP: 'Marca lo que ya tienes hecho. Las marcas se guardan solo en este dispositivo. Cuando tu profesor te lo pida, <b>haz una captura de pantalla de esta lista y súbela a la tarea de Classroom</b>: así podrá darte retroalimentación.',
      grupos: [
        ['Leer un alicatado', ['He situado el alicatado: lugar, época y técnica.', 'He hecho el croquis y he marcado la red (con su tipo), el módulo y la estrella.', 'He contado los ejes de simetría de la estrella.', 'He escrito qué transformación se repite.']],
        ['Taller de construcciones', ['He tomado los apuntes a mano alzada.', 'Página de clasificación: triángulos y cuadriláteros', 'Polígono regular con sus elementos rotulados', 'Octógono inscrito, octógono dado el lado y estrella de ocho', 'Dodecágono y estrella de doce', 'Red cuadrada y red triangular', 'Las cuatro transformaciones y el producto de dos simetrías', 'Hueso y pajarita nazaríes']],
        ['Mi azulejo nazarí', ['He hecho tres bocetos con el tipo de red y las transformaciones anotadas.', 'Mi diseño tiene red, polígono o estrella y una transformación.', 'Lo he construido en cartón con instrumentos.', 'Lo he coloreado y la red continúa en los bordes.', 'He subido las fotos a Classroom.']],
        ['Examen', ['He repasado la clasificación de polígonos y los elementos del polígono regular.', 'He repasado las construcciones de la Teoría.']]
      ],
      progreso: (n, t) => `Llevas ${n} de ${t}`, borrar: 'Borrar mis marcas', confirmar: '¿Seguro? Pulsa otra vez para borrar.'
    },

    rub: {
      intro: 'Así se evalúa esta unidad. Cada indicador se puntúa de 1 a 10. La nota de cada criterio es la media de sus indicadores. La plantilla de feedback, la escala, la diana y el semáforo de cada actividad te orientan mientras trabajas; la nota sale de esta rúbrica.',
      criteriosT: 'Criterios de evaluación',
      criterios: [
        ['1.2', 'Analizar la importancia de la geometría en la Historia del Arte, especialmente en el Patrimonio Artístico Andaluz.'],
        ['2.1', 'Analizar mediante la realización de bocetos y croquis a mano alzada la geometría interna de formas bidimensionales.'],
        ['2.2', 'Dibujar formas geométricas poligonales y curvilíneas, resolver tangencias básicas y transformaciones geométricas.'],
        ['2.3', 'Presentar el trabajo realizado con limpieza y precisión en el trazado, tanto a mano alzada como en el trazado geométrico.']
      ],
      niveles: ['Insuficiente (1–4)', 'Suficiente (5)', 'Bien (6)', 'Notable (7–8)', 'Sobresaliente (9–10)'],
      criterio: 'Criterio',
      bloques: [
        ['Actividad 1. Leer un alicatado', [
          ['IL 1.2.1', 'Contexto histórico', '1.2', 'Sitúa el alicatado en su lugar, época y técnica, y explica el papel de la geometría para los alarifes.', ['No sitúa la obra.', 'Datos incompletos.', 'Lugar, época y técnica correctos.', 'Datos correctos y explica el papel de la geometría.', 'Contextualiza con precisión y relaciona con otras obras del patrimonio andaluz.']],
          ['IL 1.2.2', 'Geometría en el patrimonio', '1.2', 'Reconoce en el alicatado los recursos geométricos (estrellas, polígonos, red y transformaciones).', ['No reconoce la geometría.', 'Reconoce un elemento.', 'Reconoce la estrella y la red.', 'Reconoce estrella, red y transformación.', 'Lo explica todo con vocabulario técnico preciso.']],
          ['IL 2.1.1', 'Croquis del alicatado', '2.1', 'Analiza en un croquis a mano alzada la geometría interna del alicatado: red, módulo y estrella.', ['Sin croquis.', 'Croquis sin análisis.', 'Marca la red o el módulo.', 'Marca red, módulo y estrella con claridad.', 'Análisis completo, limpio y con color que lo aclara.']]]],
        ['Actividad 2. Taller de construcciones', [
          ['IL 2.2.1', 'Polígonos y estrellas', '2.2', 'Construye con instrumentos el octógono, el dodecágono y sus estrellas.', ['No los construye o están mal.', 'Faltan construcciones o hay errores graves.', 'Correctas con pequeños errores.', 'Correctas y precisas.', 'Precisas, completas y con los pasos descritos.']],
          ['IL 2.2.2', 'Redes modulares', '2.2', 'Construye las redes cuadrada y triangular con escuadra, cartabón y compás.', ['Sin redes.', 'Redes irregulares.', 'Redes correctas con algún desajuste.', 'Redes correctas y regulares.', 'Redes precisas y bien aprovechadas.']],
          ['IL 2.2.3', 'Transformaciones', '2.2', 'Aplica las cuatro transformaciones y construye el hueso y la pajarita nazaríes.', ['No las aplica.', 'Aplica alguna con errores.', 'Aplica las transformaciones y una pieza nazarí.', 'Todo correcto.', 'Todo correcto, preciso y explicado.']],
          ['IL 2.3.1', 'Presentación del Manual', '2.3', 'Presenta el Manual con limpieza, precisión y trazados auxiliares visibles.', ['Sucio o sin auxiliares.', 'Presentable con manchas o auxiliares borrados en parte.', 'Limpio y con auxiliares visibles.', 'Limpio, preciso y con jerarquía de trazos.', 'Impecable.']]]],
        ['Actividad 3. Mi azulejo nazarí', [
          ['IL 2.1.2', 'Bocetos', '2.1', 'Realiza bocetos a mano alzada que exploran la geometría interna del diseño.', ['Sin bocetos.', 'Un boceto sin geometría.', 'Tres bocetos con geometría.', 'Bocetos variados que muestran la red y el módulo.', 'Bocetos variados que explican cómo se ha llegado al diseño.']],
          ['IL 2.2.4', 'Módulo en la red', '2.2', 'Construye el azulejo sobre una red, con un polígono o estrella y al menos una transformación.', ['Sin red ni geometría.', 'Geometría incompleta o con errores.', 'Red, polígono y transformación correctos.', 'Diseño preciso y con la red continua en los bordes.', 'Diseño preciso, original y que encaja en el mural.']],
          ['IL 2.3.2', 'Acabado del azulejo', '2.3', 'Presenta el azulejo en cartón con precisión, limpieza y color sin salirse.', ['Sin terminar.', 'Terminado con poca limpieza.', 'Limpio y con color correcto.', 'Preciso y muy limpio.', 'Acabado impecable, listo para exponer.']]]],
        ['Actividad 4. Examen', [
          ['IL 1.2.3', 'Teoría', '1.2', 'Responde a las preguntas sobre la geometría en el patrimonio andaluz y la historia del dibujo técnico.', ['Respuestas erróneas.', 'Respuestas incompletas.', 'Respuestas correctas básicas.', 'Respuestas correctas y razonadas.', 'Respuestas completas con vocabulario técnico.']],
          ['IL 2.2.5', 'Construcciones', '2.2', 'Resuelve las construcciones de polígonos, estrellas, redes y transformaciones.', ['Incorrectas.', 'Con errores importantes.', 'Correctas con pequeños errores.', 'Correctas y precisas.', 'Precisas y bien resueltas.']],
          ['IL 2.3.3', 'Presentación del examen', '2.3', 'Presenta la prueba con limpieza, precisión y trazados auxiliares visibles.', ['Sin auxiliares o sucio.', 'Auxiliares incompletos.', 'Auxiliares visibles.', 'Limpio y preciso.', 'Impecable.']]]]
      ]
    }
  };

  /* =============== JUEGOS =============== */
  const NS = 'DT4N2';
  const lang = () => (window.I18N && window.I18N.lang) || 'es';
  const J = k => { const tr = (window[NS] || {})[lang()]; return ((tr && tr.juegos) || ES.juegos)[k]; };
  const sfx = n => { if (window.SFX && window.SFX[n]) window.SFX[n](); };
  const mini = (inner, w = 90, vb = '0 0 100 100') => `<svg class="d2-svg" viewBox="${vb}" width="${w}" height="${w}" aria-hidden="true">${inner}</svg>`;
  const polyPts = a => a.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  const reg = (n, r = 40, cx = 50, cy = 52, rot = -90) => [...Array(n)].map((_, k) => [cx + r * Math.cos((rot + k * 360 / n) * Math.PI / 180), cy + r * Math.sin((rot + k * 360 / n) * Math.PI / 180)]);
  const fpoly = (a, c = '#5ad1ff') => `<polygon points="${polyPts(a)}" fill="${c}33" stroke="${c}" stroke-width="3"/>`;
  const mezclar = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const estrella = (n, p, r = 40) => { const V = reg(n, r); const g = gcd(n, p), pasos = n / g; let d = ''; for (let s = 0; s < g; s++) { d += 'M'; for (let k = 0; k <= pasos; k++) { const v = V[(s + k * p) % n]; d += (k ? 'L' : '') + v[0].toFixed(1) + ' ' + v[1].toFixed(1); } } return d; };

  /* Clasificar: escoges una tarjeta y después su columna */
  function clasificar(box, D, dibujos) {
    let sel = null; const hecho = {}; const orden = mezclar(D.items.map((_, i) => i));
    function pintar(msg = '') {
      const fin = Object.keys(hecho).length === D.items.length;
      box.innerHTML = `<div class="mix-head"><b>${D.titulo}</b></div><p class="mix-p">${D.instr}</p>
        <div class="d2-cards">${orden.filter(i => !hecho[i]).map(i => `<button type="button" class="d2-card${sel === i ? ' on' : ''}" data-i="${i}" aria-label="${D.items[i][0]}">${dibujos ? dibujos[i] : ''}<span>${dibujos ? '' : D.items[i][0]}</span></button>`).join('')}</div>
        <div class="d2-cols" style="--n:${D.cats.length}">${D.cats.map((c, k) => `<button type="button" class="d2-col" data-c="${k}"><b>${c}</b>${orden.filter(i => hecho[i] && D.items[i][1] === k).map(i => `<span>${D.items[i][0]}</span>`).join('')}</button>`).join('')}</div>
        <p class="mix-pt" aria-live="polite">${fin ? D.fin : msg}</p>${fin ? `<button type="button" class="mix-go" data-r>${D.reset}</button>` : ''}`;
      box.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { sel = +b.dataset.i; sfx('burbuja'); pintar(); });
      box.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { if (sel == null) return; if (D.items[sel][1] === +b.dataset.c) { hecho[sel] = 1; sel = null; sfx('coin'); pintar(D.ok); } else { sfx('laser'); pintar(D.ko); } });
      const r = box.querySelector('[data-r]'); if (r) r.onclick = () => { Object.keys(hecho).forEach(k => delete hecho[k]); pintar(); };
    }
    pintar();
  }

  /* 1 · ¿Qué polígono soy? */
  function jPoligono(box) {
    const D = J('poligono');
    const conc = [[15, 20], [85, 20], [85, 85], [50, 55], [15, 85]];
    const irrConv = [[20, 30], [80, 15], [90, 70], [35, 88]];
    const flecha = [[10, 40], [60, 40], [60, 20], [92, 52], [60, 84], [60, 64], [10, 64]];
    const dib = [fpoly(reg(6)), fpoly(reg(5)), fpoly(conc, '#ff5ad8'), fpoly(irrConv, '#d6ff3a'), fpoly([[10, 30], [90, 30], [90, 72], [10, 72]], '#d6ff3a'), fpoly(flecha, '#ff5ad8'), fpoly([[15, 80], [50, 15], [85, 80]], '#d6ff3a'), fpoly(reg(8)), fpoly([[50, 8], [80, 52], [50, 96], [20, 52]], '#d6ff3a')].map(x => mini(x, 72));
    clasificar(box, D, dib);
  }
  /* 2 · El árbol de los cuadriláteros */
  function jCuadrilateros(box) {
    const D = J('cuadrilateros');
    const q = [[[20, 20], [80, 20], [80, 80], [20, 80]], [[10, 30], [90, 30], [90, 70], [10, 70]], [[50, 10], [85, 50], [50, 90], [15, 50]], [[25, 25], [92, 25], [75, 75], [8, 75]],
      [[30, 25], [70, 25], [90, 75], [10, 75]], [[20, 25], [65, 25], [90, 75], [20, 75]], [[35, 22], [60, 22], [92, 78], [8, 78]], [[20, 15], [85, 35], [70, 85], [10, 65]]];
    clasificar(box, D, q.map(p => mini(fpoly(p, '#5ad1ff'), 72)));
  }
  /* 3 · Tablero de triángulos */
  function jTriangulos(box) {
    const D = J('triangulos');
    const T3 = { '0-0': [[10, 85], [90, 85], [50, 15.7]], '1-0': [[25, 88], [75, 88], [50, 10]], '1-1': [[15, 88], [85, 88], [15, 18]], '1-2': [[5, 80], [95, 80], [50, 55]],
      '2-0': [[10, 88], [90, 88], [62, 15]], '2-1': [[12, 88], [92, 88], [12, 35]], '2-2': [[5, 88], [70, 88], [92, 50]] };
    let sel = null; const visto = new Set();
    function pintar() {
      const k = sel && T3[sel];
      box.innerHTML = `<div class="mix-head"><b>${D.titulo}</b></div><p class="mix-p">${D.instr}</p>
        <div class="d2-tab"><table><tr><th></th>${D.angulos.map(a => `<th>${a}</th>`).join('')}</tr>
        ${D.lados.map((l, i) => `<tr><th>${l}</th>${D.angulos.map((a, j) => `<td><button type="button" class="d2-celda${sel === i + '-' + j ? ' on' : ''}" data-k="${i}-${j}">${!visto.has(i + '-' + j) ? '?' : T3[i + '-' + j] ? '△' : '✘'}</button></td>`).join('')}</tr>`).join('')}</table>
        <div class="d2-res">${sel ? (k ? mini(fpoly(k, '#d6ff3a'), 130) + `<p>${D.lados[+sel[0]]} · ${D.angulos[+sel[2]]}</p>` : `<p class="d2-no">✘ ${D.imposible}</p>`) : `<p>${D.vacio}</p>`}</div></div>`;
      box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { sel = b.dataset.k; visto.add(sel); sfx(T3[sel] ? 'coin' : 'laser'); pintar(); });
    }
    pintar();
  }
  /* 4 · Calculadora de ángulos */
  function jAngulos(box) {
    const D = J('angulos'); let n = 6; const vistos = new Set();
    function pintar() {
      const cen = 360 / n, int = 180 - cen, suma = 180 * (n - 2), tesela = 360 % int < 1e-9 || Math.abs(360 / int - Math.round(360 / int)) < 1e-9;
      if (tesela) vistos.add(n);
      const r1 = x => Number.isInteger(x) ? x : x.toFixed(1).replace('.', ',');
      box.innerHTML = `<div class="mix-head"><b>${D.titulo}</b></div><p class="mix-p">${D.instr}</p>
        <div class="d2-calc"><div>${mini(fpoly(reg(n, 42)), 150)}</div><div>
        <label class="d2-lab">${D.lados}: <b>${n}</b><input type="range" min="3" max="12" value="${n}" aria-label="${D.lados}"></label>
        <p>${D.central}: <b>${r1(cen)}º</b></p><p>${D.interior}: <b>${r1(int)}º</b></p><p>${D.suma}: <b>${suma}º</b></p>
        <p class="${tesela ? 'd2-si' : 'd2-no'}">${tesela ? D.siTesela(Math.round(360 / int)) : D.noTesela}</p></div></div>
        <p class="mix-p">${D.reto} ${[3, 4, 6].map(v => `<span class="d2-badge${vistos.has(v) ? ' on' : ''}">${v}</span>`).join(' ')}${vistos.size === 3 ? ' · ' + D.logrado : ''}</p>`;
      box.querySelector('input').oninput = e => { n = +e.target.value; if ([3, 4, 6].includes(n) && !vistos.has(n)) sfx('coin'); pintar(); box.querySelector('input').focus(); };
    }
    pintar();
  }
  /* 5 · Fábrica de estrellas */
  function jEstrellas(box) {
    const D = J('estrellas'); let n = 8, p = 3;
    function pintar() {
      p = Math.min(p, Math.floor((n - 1) / 2)) || 1;
      const g = gcd(n, p);
      const msg = p === 1 ? D.convexo(n) : g === 1 ? D.estrella(n, p) : D.falso(g, n / g);
      box.innerHTML = `<div class="mix-head"><b>${D.titulo}</b></div><p class="mix-p">${D.instr}</p>
        <div class="d2-calc"><div>${mini(`<circle cx="50" cy="52" r="40" fill="none" stroke="#5c5866" stroke-width="1"/><path d="${estrella(n, p)}" fill="none" stroke="${g === 1 ? '#d6ff3a' : '#ff5ad8'}" stroke-width="2.5" stroke-linejoin="round"/>`, 170)}</div><div>
        <label class="d2-lab">${D.puntos}: <b>${n}</b><input type="range" data-n min="5" max="12" value="${n}" aria-label="${D.puntos}"></label>
        <label class="d2-lab">${D.paso}: <b>${p}</b><input type="range" data-p min="1" max="${Math.floor((n - 1) / 2)}" value="${p}" aria-label="${D.paso}"></label>
        <p class="${g === 1 && p > 1 ? 'd2-si' : 'd2-no'}">${msg}</p></div></div>`;
      box.querySelector('[data-n]').oninput = e => { n = +e.target.value; pintar(); box.querySelector('[data-n]').focus(); };
      box.querySelector('[data-p]').oninput = e => { p = +e.target.value; sfx('burbuja'); pintar(); box.querySelector('[data-p]').focus(); };
    }
    pintar();
  }
  /* 6 · ¿Qué red es? */
  function jRedes(box) {
    const D = J('redes');
    const lin = d => `<path d="${d}" fill="none" stroke="#5ad1ff" stroke-width="2"/>`;
    let o = '', di = '', tr = '', he = '', ra = '', oc = '';
    for (let k = 0; k <= 100; k += 20) o += `M${k} 0V100M0 ${k}H100`;
    for (let k = -100; k <= 100; k += 25) di += `M${k} 0L${k + 100} 100M${k + 100} 0L${k} 100`;
    const h = 20 * Math.sqrt(3) / 2;
    for (let y = 0; y <= 100; y += h) tr += `M0 ${y.toFixed(1)}H100`;
    for (let k = -120; k <= 220; k += 20) tr += `M${k} 0L${(k + 100 / Math.sqrt(3)).toFixed(1)} 100M${k} 0L${(k - 100 / Math.sqrt(3)).toFixed(1)} 100`;
    for (let f = 0; f < 6; f++) for (let c = 0; c < 5; c++) { const H = reg(6, 11, 10 + c * 19 + (f % 2) * 9.5, 5 + f * 16.5, -90); he += 'M' + H.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z'; }
    for (let r = 12; r <= 48; r += 12) ra += `M${50 - r} 50a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 -${2 * r} 0`;
    for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8; ra += `M50 50L${(50 + 50 * Math.cos(a)).toFixed(1)} ${(50 + 50 * Math.sin(a)).toFixed(1)}`; }
    const s = 12, a = s / Math.SQRT2, m = s + 2 * a;
    for (let f = 0; f < 4; f++) for (let c = 0; c < 4; c++) { const x = c * m - 5, y = f * m - 5; oc += `M${x + a} ${y}H${x + a + s}L${x + m} ${y + a}V${y + a + s}L${x + a + s} ${y + m}H${x + a}L${x} ${y + a + s}V${y + a}Z`; }
    const dib = [o, di, tr, he, ra, oc].map((d, i) => mini(`<clipPath id="d2cl${i}"><rect width="100" height="100"/></clipPath><g clip-path="url(#d2cl${i})">${lin(d)}</g><rect width="100" height="100" fill="none" stroke="#5c5866"/>`, 80));
    clasificar(box, D, dib);
  }
  /* 7 · Mueve la F */
  const FPATH = 'M-12 -22H14V-12H-2V-4H10V6H-2V22H-12Z';
  function jMueveF(box) {
    const D = J('mueveF'), C = 40, N = 6;
    const niveles = [{ x: 4, y: 1, a: 90, m: false }, { x: 1, y: 4, a: 0, m: true }, { x: 4, y: 4, a: 180, m: true }];
    let nivel = 0, st, movs;
    const reset = () => { st = { x: 1, y: 1, a: 0, m: false }; movs = 0; };
    const minimo = t => { const ini = '0,false', fin = `${t.a},${t.m}`; const q = [[0, false, 0]], vis = new Set([ini]); while (q.length) { const [a, m, d] = q.shift(); if (`${a},${m}` === fin) return d + Math.abs(t.x - 1) + Math.abs(t.y - 1); for (const [na, nm] of [[(a + 90) % 360, m], [(360 - a) % 360, !m]]) { const k = `${na},${nm}`; if (!vis.has(k)) { vis.add(k); q.push([na, nm, d + 1]); } } } return 0; };
    const fig = (s, cl) => `<path class="${cl}" d="${FPATH}" transform="translate(${s.x * C + C / 2} ${s.y * C + C / 2}) rotate(${s.a}) scale(${s.m ? -.75 : .75} .75)"/>`;
    reset();
    function pintar(msg = '') {
      const t = niveles[nivel], ok = st.x === t.x && st.y === t.y && st.a === t.a && st.m === t.m;
      let rej = ''; for (let k = 0; k <= N; k++) rej += `M${k * C} 0V${N * C}M0 ${k * C}H${N * C}`;
      box.innerHTML = `<div class="mix-head"><b>${D.titulo}</b><span>${D.nivel} ${nivel + 1}/3</span></div><p class="mix-p">${D.instr}</p>
        <div class="d2-calc"><svg class="d2-svg d2-f" viewBox="0 0 240 240" role="img" aria-label="${D.titulo}"><path d="${rej}" stroke="#2c2934" fill="none"/>${fig(t, 'd2-meta')}${fig(st, 'd2-yo')}</svg>
        <div><div class="d2-btns"><button type="button" data-m="up" aria-label="${D.arriba}">↑</button><button type="button" data-m="left" aria-label="${D.izquierda}">←</button><button type="button" data-m="right" aria-label="${D.derecha}">→</button><button type="button" data-m="down" aria-label="${D.abajo}">↓</button></div>
        <div class="d2-btns"><button type="button" data-m="rot">⟳ ${D.girar}</button><button type="button" data-m="ref">⇋ ${D.reflejar}</button></div>
        <p>${D.movs}: <b>${movs}</b> · ${D.sentido}: <b class="${st.m ? 'd2-no' : 'd2-si'}">${st.m ? D.inverso : D.directo}</b></p>
        <p class="mix-pt" aria-live="polite">${ok ? D.ok(movs, minimo(t)) : msg}</p>
        ${ok ? `<button type="button" class="mix-go" data-sig>${nivel < 2 ? D.siguiente : D.otraVez}</button>` : `<button type="button" class="mix-go" data-rs>${D.reiniciar}</button>`}</div></div>`;
      box.querySelectorAll('[data-m]').forEach(b => b.onclick = () => {
        if (ok) return; const m = b.dataset.m; movs++;
        if (m === 'up') st.y = Math.max(0, st.y - 1); if (m === 'down') st.y = Math.min(N - 1, st.y + 1);
        if (m === 'left') st.x = Math.max(0, st.x - 1); if (m === 'right') st.x = Math.min(N - 1, st.x + 1);
        if (m === 'rot') st.a = (st.a + 90) % 360; if (m === 'ref') { st.a = (360 - st.a) % 360; st.m = !st.m; }
        sfx(m === 'ref' || m === 'rot' ? 'laser' : 'burbuja'); pintar();
      });
      const sg = box.querySelector('[data-sig]'); if (sg) sg.onclick = () => { nivel = (nivel + 1) % 3; reset(); sfx('coin'); pintar(); };
      const rs = box.querySelector('[data-rs]'); if (rs) rs.onclick = () => { reset(); pintar(); };
    }
    pintar();
  }
  /* 8 · ¿Qué transformación es? */
  function jQueTransf(box) {
    const D = J('queTransf');
    const par = [
      [`<path class="d2-yo" d="${FPATH}" transform="translate(40 60)"/><path class="d2-meta2" d="${FPATH}" transform="translate(120 60)"/><path d="M58 100H112" stroke="#d6ff3a" stroke-width="2"/>`, 0],
      [`<path class="d2-yo" d="${FPATH}" transform="translate(55 60)"/><path class="d2-meta2" d="${FPATH}" transform="translate(115 60) rotate(90)"/><circle cx="85" cy="90" r="3" fill="#ff2d6f"/>`, 1],
      [`<path class="d2-yo" d="${FPATH}" transform="translate(50 60)"/><path class="d2-meta2" d="${FPATH}" transform="translate(110 60) scale(-1 1)"/><path d="M80 25V100" stroke="#d6ff3a" stroke-dasharray="4 4"/>`, 2],
      [`<path class="d2-yo" d="${FPATH}" transform="translate(50 45)"/><path class="d2-meta2" d="${FPATH}" transform="translate(110 85) rotate(180)"/><circle cx="80" cy="65" r="3" fill="#ff2d6f"/>`, 3],
      [`<path class="d2-yo" d="${FPATH}" transform="translate(45 70) scale(.6)"/><path class="d2-meta2" d="${FPATH}" transform="translate(80 58) scale(1.3)"/><circle cx="15" cy="80" r="3" fill="#ff2d6f"/><path d="M15 80L80 58" stroke="#5c5866" stroke-dasharray="3 3"/>`, 4],
      [`<path class="d2-yo" d="${FPATH}" transform="translate(40 40)"/><path class="d2-meta2" d="${FPATH}" transform="translate(120 85)"/><path d="M52 62L130 107" stroke="#d6ff3a" stroke-width="2"/>`, 0]
    ];
    const orden = mezclar(par.map((_, i) => i)); let i = 0, aciertos = 0, resp = null;
    function pintar() {
      const [dib, sol] = par[orden[i]];
      box.innerHTML = `<div class="mix-head"><b>${D.titulo}</b><span>${D.puntos(aciertos, i + (resp != null ? 1 : 0))}</span></div><p class="mix-p">${D.instr}</p>
        <svg class="d2-svg" viewBox="0 0 170 120" width="260" role="img" aria-label="${D.titulo}">${dib}</svg>
        <div class="d2-btns">${D.ops.map((o, k) => `<button type="button" data-k="${k}" class="${resp != null && k === sol ? 'ok' : ''}${resp === k && k !== sol ? ' ko' : ''}" ${resp != null ? 'disabled' : ''}>${o}</button>`).join('')}</div>
        <p class="mix-pt" aria-live="polite">${resp == null ? '' : resp === sol ? D.ok : D.ko}</p>
        ${resp != null ? `<button type="button" class="mix-go" data-n>${i < par.length - 1 ? D.siguiente : D.otraVez}</button>` : ''}`;
      box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { resp = +b.dataset.k; if (resp === sol) { aciertos++; sfx('coin'); } else sfx('laser'); pintar(); });
      const s = box.querySelector('[data-n]'); if (s) s.onclick = () => { if (i < par.length - 1) i++; else { i = 0; aciertos = 0; } resp = null; pintar(); };
    }
    pintar();
  }
  /* 9 · Ejes y giros de un rosetón */
  function jRoseton(box) {
    const D = J('roseton');
    const molino = [0, 1, 2, 3].map(k => `<polygon points="50,52 50,14 70,30" transform="rotate(${k * 90} 50 52)" fill="#ff5ad833" stroke="#ff5ad8" stroke-width="2.5"/>`).join('');
    const flecha = `<polygon points="50,12 80,45 62,45 62,88 38,88 38,45 20,45" fill="#5ad1ff33" stroke="#5ad1ff" stroke-width="2.5"/>`;
    const items = [[`<path d="${estrella(8, 3)}" fill="none" stroke="#d6ff3a" stroke-width="2.5"/>`, 8, 8], [`<path d="${estrella(12, 5)}" fill="none" stroke="#d6ff3a" stroke-width="2"/>`, 12, 12],
      [`<path d="${estrella(5, 2)}" fill="none" stroke="#ff2d6f" stroke-width="2.5"/>`, 5, 5], [molino, 0, 4], [fpoly(reg(3)), 3, 3], [flecha, 1, 1]];
    let i = 0, ejes = null, giro = null, comp = false, aciertos = 0;
    function pintar() {
      const [d, e, g] = items[i], ok = comp && ejes === e && giro === g;
      const nums = (v, sel, k) => [0, 1, 2, 3, 4, 5, 6, 8, 12].map(x => `<button type="button" data-${k}="${x}" class="${sel === x ? 'on' : ''}" ${comp ? 'disabled' : ''}>${x}</button>`).join('');
      box.innerHTML = `<div class="mix-head"><b>${D.titulo}</b><span>${D.puntos(aciertos, items.length)}</span></div><p class="mix-p">${D.instr}</p>
        <div class="d2-calc"><div>${mini(d, 150)}</div><div>
        <p class="mix-p"><b>${D.ejes}</b></p><div class="d2-btns d2-num">${nums(0, ejes, 'e')}</div>
        <p class="mix-p"><b>${D.giro}</b></p><div class="d2-btns d2-num">${nums(0, giro, 'g')}</div>
        ${comp ? `<p class="mix-pt ${ok ? 'd2-si' : 'd2-no'}">${ok ? D.ok : D.ko(e, g)}</p><button type="button" class="mix-go" data-n>${i < items.length - 1 ? D.siguiente : D.otraVez}</button>` : `<button type="button" class="mix-go" data-c ${ejes == null || giro == null ? 'disabled' : ''}>${D.comprobar}</button>`}</div></div>
        <p class="mix-p d2-nota">${D.nota}</p>`;
      box.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { ejes = +b.dataset.e; pintar(); });
      box.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { giro = +b.dataset.g; pintar(); });
      const c = box.querySelector('[data-c]'); if (c) c.onclick = () => { comp = true; if (ejes === e && giro === g) { aciertos++; sfx('coin'); } else sfx('laser'); pintar(); };
      const n = box.querySelector('[data-n]'); if (n) n.onclick = () => { if (i < items.length - 1) i++; else { i = 0; aciertos = 0; } ejes = giro = null; comp = false; pintar(); };
    }
    pintar();
  }
  /* 10 · Prueba tu azulejo (no guarda nada) */
  function jAzulejo(box) {
    const D = J('azulejo'), COL = ['#5ad1ff', '#d6ff3a', '#ff2d6f', '#111111', null];
    const cel = Array(16).fill(null); cel[0] = '#ff2d6f'; cel[1] = '#ff2d6f'; cel[4] = '#ff2d6f'; cel[5] = '#5ad1ff'; cel[10] = '#d6ff3a'; cel[15] = '#111111';
    let c = 0, modo = 0;
    const tile = () => '<rect width="40" height="40" fill="#f3efe6"/>' + cel.map((v, k) => v ? `<rect x="${(k % 4) * 10}" y="${Math.floor(k / 4) * 10}" width="10" height="10" fill="${v}"/>` : '').join('') + '<rect width="40" height="40" fill="none" stroke="#2c2934" stroke-width=".6"/>';
    const tf = (i, j) => { if (modo === 0) return ''; if (modo === 1) return `rotate(${[[0, 90], [270, 180]][j % 2][i % 2]} 20 20)`; return `translate(${i % 2 ? 40 : 0} ${j % 2 ? 40 : 0}) scale(${i % 2 ? -1 : 1} ${j % 2 ? -1 : 1})`; };
    function pintar() {
      let mural = ''; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) mural += `<g transform="translate(${i * 40} ${j * 40})"><g transform="${tf(i, j)}">${tile()}</g></g>`;
      box.innerHTML = `<div class="mix-head"><b>${D.titulo}</b></div><p class="mix-p">${D.instr}</p>
        <div class="d2-btns">${D.colores.map((n, k) => `<button type="button" data-c="${k}" class="${c === k ? 'on' : ''}">${COL[k] ? `<i style="background:${COL[k]}"></i>` : ''}${n}</button>`).join('')}</div>
        <div class="d2-calc"><div class="d2-ret">${cel.map((v, k) => `<button type="button" data-i="${k}" aria-label="${Math.floor(k / 4) + 1}·${k % 4 + 1}" style="${v ? 'background:' + v : ''}"></button>`).join('')}</div>
        <div><div class="d2-btns">${D.modos.map((m, k) => `<button type="button" data-m="${k}" class="${modo === k ? 'on' : ''}">${m}</button>`).join('')}</div>
        <svg class="d2-svg" viewBox="0 0 160 160" width="230" role="img" aria-label="${D.mural}">${mural}</svg></div></div>
        <p class="mix-p d2-nota">${D.nota}</p>`;
      box.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { c = +b.dataset.c; pintar(); });
      box.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { modo = +b.dataset.m; sfx('laser'); pintar(); });
      box.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { cel[+b.dataset.i] = COL[c]; sfx('burbuja'); pintar(); });
    }
    pintar();
  }

  /* =============== EVALUACIÓN FORMATIVA =============== */
  const FKEY = 'insertart-dt4-n2-fw-';
  const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(FKEY + k)) ?? d; } catch (e) { return d; } };
  const guardar = (k, v) => { try { localStorage.setItem(FKEY + k, JSON.stringify(v)); } catch (e) { } };
  const FORM = () => { const tr = (window[NS] || {})[lang()]; return (tr && tr.form) || ES.form; };
  function borrarBtn(F, fn) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'fw-borrar'; b.textContent = F.borrar; let armado = false;
    b.onclick = () => { if (!armado) { armado = true; b.textContent = F.confirmar; setTimeout(() => { armado = false; b.textContent = F.borrar; }, 3000); return; } fn(); };
    return b;
  }
  const barra = (box, frac, txt) => { box.querySelector('.fw-bar span').textContent = txt; box.querySelector('.fw-bar b').style.width = (frac * 100) + '%'; };

  /* Plantilla de feedback (actividad 1) */
  function montarFb(box) {
    const F = FORM(), D = F.fb, v = leer('fb', {});
    const total = D.grupos.reduce((a, [, it]) => a + it.reduce((b, x) => b + x[3].length, 0), 0);
    box.innerHTML = `<h4>${D.titulo}</h4><p class="fw-aviso">${F.aviso}</p><p class="fw-p">${D.intro}</p>` + D.grupos.map(([g, items], gi) => `
      <table class="fw-t"><caption>${g}</caption><thead><tr><th>IL</th><th></th><th>${D.cols[0]}</th><th>${D.cols[1]}</th></tr></thead><tbody>
      ${items.map(([il, c, txt, que], ii) => `<tr><td><b>${il}</b><small>${D.crit} ${c}</small></td><td>${txt}</td>
        ${[0, 1].map(k => `<td>${que.includes(String(k)) ? `<input type="checkbox" aria-label="${il} · ${D.cols[k]}" data-k="${gi}.${ii}.${k}" ${v[gi + '.' + ii + '.' + k] ? 'checked' : ''}>` : '—'}</td>`).join('')}</tr>`).join('')}
      </tbody></table>`).join('') + '<div class="fw-bar"><span></span><i><b></b></i></div>';
    const bar = () => { const s = leer('fb', {}), k = Object.values(s).filter(Boolean).length; barra(box, k / total, `${k} / ${total}`); };
    box.querySelectorAll('input').forEach(i => i.onchange = () => { const s = leer('fb', {}); s[i.dataset.k] = i.checked; guardar('fb', s); if (i.checked) sfx('coin'); bar(); });
    bar(); box.appendChild(borrarBtn(F, () => { guardar('fb', {}); montarFb(box); }));
  }
  /* Escala de valoración (actividad 2) */
  function montarEscala(box) {
    const F = FORM(), D = F.escala, v = leer('escala', {});
    box.innerHTML = `<h4>${D.titulo}</h4><p class="fw-aviso">${F.aviso}</p><p class="fw-p">${D.intro}</p>
      <table class="fw-t fw-esc"><thead><tr><th>IL</th><th></th>${D.niveles.map(n => `<th>${n}</th>`).join('')}</tr></thead><tbody>
      ${D.items.map(([il, txt], j0) => `<tr><td><b>${il}</b></td><td>${txt}</td>${D.niveles.map((n, j) => `<td><input type="radio" name="d2esc-${j0}" aria-label="${il} · ${n}" value="${j}" ${v[j0] === j ? 'checked' : ''}></td>`).join('')}</tr>`).join('')}
      </tbody></table><div class="fw-bar"><span></span><i><b></b></i></div>`;
    const bar = () => { const s = leer('escala', {}), n = D.items.length; const pts = D.items.reduce((a, it, j) => a + (s[j] != null ? s[j] + 1 : 0), 0); barra(box, pts / (n * 4), `${Math.round(pts / (n * 4) * 100)} %`); };
    box.querySelectorAll('input').forEach(i => i.onchange = () => { const s = leer('escala', {}); s[i.name.split('-')[1]] = +i.value; guardar('escala', s); sfx('coin'); bar(); });
    bar(); box.appendChild(borrarBtn(F, () => { guardar('escala', {}); montarEscala(box); }));
  }
  /* Diana de evaluación (actividad 3) */
  function montarDiana(box) {
    const F = FORM(), D = F.diana; let ronda = leer('dianaR', 0);
    const N = D.ejes.length, CX = 260, CY = 185, R = 120, COL = ['#ff2d6f', '#d6ff3a'];
    const pt = (i, lv) => { const a = -Math.PI / 2 + i * 2 * Math.PI / N, r = R * (lv + 1) / 4; return [CX + r * Math.cos(a), CY + r * Math.sin(a)]; };
    function pintar() {
      const v = leer('diana', [{}, {}]);
      const anillos = [4, 3, 2, 1].map(k => `<circle cx="${CX}" cy="${CY}" r="${R * k / 4}" class="dn-ring"/>`).join('');
      const ejes = D.ejes.map(([n, il], i) => { let [x, y] = pt(i, 4.0); const [x2, y2] = pt(i, 3); const an = Math.abs(x - CX) < 20 ? 'middle' : (x > CX ? 'start' : 'end'); if (y < CY - R) y -= 8; if (y > CY + 20) y += 10; return `<line x1="${CX}" y1="${CY}" x2="${x2}" y2="${y2}" class="dn-eje"/><text x="${x}" y="${y}" text-anchor="${an}" class="dn-l">${n}</text><text x="${x}" y="${y + 13}" text-anchor="${an}" class="dn-s">${il}</text>`; }).join('');
      const zonas = D.ejes.map((e, i) => [0, 1, 2, 3].map(lv => { const [x, y] = pt(i, lv); return `<circle cx="${x}" cy="${y}" r="9" class="dn-hit${v[ronda][i] === lv ? ' on' : ''}" data-i="${i}" data-lv="${lv}" tabindex="0" role="button" aria-label="${e[0]} · ${D.niveles[lv]}" style="--dc:${COL[ronda]}"/>`; }).join('')).join('');
      const poli = r => { const ok = D.ejes.every((e, i) => v[r][i] != null); const ps = D.ejes.map((e, i) => v[r][i] != null ? pt(i, v[r][i]).join(',') : null).filter(Boolean); return ps.length > 1 ? `<polygon points="${ps.join(' ')}" fill="${COL[r]}${ok ? '33' : '18'}" stroke="${COL[r]}" stroke-width="2.5"/>` : ''; };
      const flojos = D.ejes.filter((e, i) => v[ronda][i] != null && v[ronda][i] < 2).map(e => e[0]);
      box.innerHTML = `<h4>${D.titulo}</h4><p class="fw-aviso">${F.aviso}</p><p class="fw-p">${D.intro}</p>
        <div class="mix-tabs dn-tabs" role="group">${D.rondas.map((r, i) => `<button type="button" data-r="${i}" class="${i === ronda ? 'on' : ''}" style="--dc:${COL[i]}">${r}</button>`).join('')}</div>
        <svg viewBox="0 0 520 370" class="dn-svg">${anillos}${ejes}${poli(0)}${poli(1)}${zonas}</svg>
        <p class="dn-ley">${D.niveles.map((n, i) => `<span>${i + 1} · ${n}</span>`).join('')}</p>
        ${flojos.length ? `<p class="fw-p fw-mejora">${D.mejora(flojos.join(', '))}</p>` : ''}`;
      box.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { ronda = +b.dataset.r; guardar('dianaR', ronda); sfx('laser'); pintar(); });
      box.querySelectorAll('.dn-hit').forEach(c => { const f = () => { const s = leer('diana', [{}, {}]); s[ronda][c.dataset.i] = +c.dataset.lv; guardar('diana', s); sfx('coin'); pintar(); }; c.onclick = f; c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; });
      box.appendChild(borrarBtn(F, () => { guardar('diana', [{}, {}]); pintar(); }));
    }
    pintar();
  }
  /* Semáforo de repaso (actividad 4) */
  function montarSemaforo(box) {
    const F = FORM(), D = F.semaforo, COL = ['#ff4b4b', '#ffb347', '#3ddc84'];
    function pintar() {
      const v = leer('sem', {});
      const cuenta = [0, 1, 2].map(k => D.items.filter((x, i) => v[i] === k).length);
      const rojos = D.items.filter((x, i) => v[i] === 0).map(x => x[0]);
      box.innerHTML = `<h4>${D.titulo}</h4><p class="fw-aviso">${F.aviso}</p><p class="fw-p">${D.intro}</p>
        <ul class="sm-list">${D.items.map(([t, dia], i) => `<li><span class="sm-t">${t}<small>${D.dia} ${dia}</small></span><span class="sm-luces" role="radiogroup" aria-label="${t}">${D.luces.map((l, k) => `<button type="button" role="radio" aria-checked="${v[i] === k}" aria-label="${t} · ${l}" title="${l}" data-i="${i}" data-k="${k}" class="sm-luz${v[i] === k ? ' on' : ''}" style="--lc:${COL[k]}"></button>`).join('')}</span></li>`).join('')}</ul>
        <p class="dn-ley">${D.luces.map((l, k) => `<span><i class="sm-dot" style="--lc:${COL[k]}"></i>${l}: <b>${cuenta[k]}</b></span>`).join('')}</p>
        <p class="fw-p fw-mejora">${rojos.length ? D.repasa(rojos.join(', ')) : cuenta[2] === D.items.length ? D.listo : ''}</p>`;
      box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const s = leer('sem', {}); s[b.dataset.i] = +b.dataset.k; guardar('sem', s); sfx(+b.dataset.k === 2 ? 'coin' : 'burbuja'); pintar(); });
      box.appendChild(borrarBtn(F, () => { guardar('sem', {}); pintar(); }));
    }
    pintar();
  }

  function init(root) {
    const M = { poligono: jPoligono, cuadrilateros: jCuadrilateros, triangulos: jTriangulos, angulos: jAngulos, estrellas: jEstrellas, redes: jRedes, mueveF: jMueveF, queTransf: jQueTransf, roseton: jRoseton, azulejo: jAzulejo };
    root.querySelectorAll('[data-d2]').forEach(b => M[b.dataset.d2] && M[b.dataset.d2](b));
    const W = { fb: montarFb, escala: montarEscala, diana: montarDiana, semaforo: montarSemaforo };
    root.querySelectorAll('[data-fw]').forEach(b => W[b.dataset.fw] && W[b.dataset.fw](b));
  }

  if (!document.getElementById('css-dt4n2')) {
    const st = document.createElement('style'); st.id = 'css-dt4n2';
    st.textContent = `
.d2-game{border:2px solid var(--fluor);background:#141218;padding:16px 18px;margin:16px 0;max-width:720px}
.d2-game svg{direction:ltr}
.d2-game .mix-head{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.d2-game .mix-head>b{font-family:var(--marker);font-size:22px;color:var(--fluor)}
.d2-game .mix-p{margin:8px 0}.d2-game .mix-pt{min-height:1.4em;font-weight:700;margin:8px 0}
.d2-game .mix-go{font:inherit;font-size:14px;padding:6px 14px;border:2px solid var(--fluor);background:#1f1c25;color:var(--fluor);cursor:pointer}
.d2-game .mix-go:disabled{opacity:.4;cursor:default}
.d2-game h4{margin:0}
.d2-cards{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
.d2-card{font:inherit;font-size:14px;padding:4px;border:2px solid #5c5866;background:#1f1c25;color:#f3efe6;cursor:pointer;display:flex;flex-direction:column;align-items:center;min-width:80px}
.d2-card.on{border-color:var(--fluor)}
.d2-cols{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:8px}
@media (max-width:640px){.d2-cols{grid-template-columns:1fr 1fr}}
.d2-col{font:inherit;text-align:start;min-height:90px;padding:10px;border:2px dashed #5c5866;background:#17151c;color:#f3efe6;cursor:pointer;display:flex;flex-direction:column;gap:6px}
.d2-col b{color:var(--fluor);font-size:15px}.d2-col span{font-size:13px;border-left:3px solid #3ddc84;padding-left:6px}
.d2-tab{display:grid;grid-template-columns:minmax(0,1fr) 170px;gap:14px;align-items:center}
@media (max-width:640px){.d2-tab{grid-template-columns:1fr}}
.d2-tab table{border-collapse:collapse;font-size:14px}.d2-tab th{padding:4px 6px;text-align:start;color:#c9c4d1;font-weight:600}
.d2-celda{font:inherit;font-size:20px;width:56px;height:44px;border:2px solid #5c5866;background:#1f1c25;color:#f3efe6;cursor:pointer}.d2-celda.on{border-color:var(--fluor);color:var(--fluor)}
.d2-res{text-align:center}.d2-si{color:#3ddc84;font-weight:700}.d2-no{color:#ff7a7a;font-weight:700}
.d2-calc{display:grid;grid-template-columns:auto minmax(0,1fr);gap:16px;align-items:center;margin:8px 0}
@media (max-width:640px){.d2-calc{grid-template-columns:1fr}}
.d2-lab{display:block;margin:6px 0}.d2-lab input{display:block;width:100%;max-width:260px;accent-color:var(--fluor)}
.d2-badge{display:inline-block;padding:2px 8px;border:2px solid #5c5866}.d2-badge.on{border-color:#3ddc84;color:#3ddc84}
.d2-btns{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
.d2-btns button{font:inherit;font-size:14px;padding:6px 12px;border:2px solid #5c5866;background:#1f1c25;color:#f3efe6;cursor:pointer;display:inline-flex;gap:6px;align-items:center}
.d2-btns button.on{border-color:var(--fluor);color:var(--fluor)}.d2-btns button.ok{border-color:#3ddc84;color:#3ddc84}.d2-btns button.ko{border-color:#ff7a7a;color:#ff7a7a}
.d2-btns button i{width:14px;height:14px;display:inline-block;border:1px solid #f3efe6}
.d2-num button{min-width:40px;justify-content:center}
.d2-f{width:280px;max-width:100%;background:#17151c}
.d2-yo{fill:#ff5ad855;stroke:#ff5ad8;stroke-width:2}.d2-meta{fill:none;stroke:#d6ff3a;stroke-width:2;stroke-dasharray:4 3}.d2-meta2{fill:#5ad1ff44;stroke:#5ad1ff;stroke-width:2}
.d2-ret{display:grid;grid-template-columns:repeat(4,40px);grid-template-rows:repeat(4,40px);gap:1px;background:#5c5866;border:2px solid #5c5866;width:max-content}
.d2-ret button{border:0;background:#f3efe6;cursor:pointer;padding:0}
.d2-nota{font-size:14px;color:#c9c4d1}
.fw{border:2px solid var(--fluor);background:#141218;padding:16px 18px;margin:16px 0;max-width:720px;--c:var(--fluor)}
.fw h4{font-family:var(--marker);font-size:20px;color:var(--c);margin:0 0 6px}
.fw-aviso{font-size:13px;opacity:.8;border-left:3px solid var(--fluor);padding-left:8px}
.fw-p{font-size:14px}.fw-mejora{color:#ffb347;font-weight:600}
.fw-t{width:100%;border-collapse:collapse;font-size:14px;margin:10px 0}
.fw-t caption{text-align:start;font-weight:700;padding:6px 0;color:var(--c)}
.fw-t th,.fw-t td{border:1px solid #3a3742;padding:6px;vertical-align:middle}
.fw-t th{font-size:12px;font-weight:600;background:#1f1c25}
.fw-t td:first-child{white-space:nowrap}.fw-t td small{display:block;opacity:.7;font-size:11px}
.fw-t td:nth-child(n+3){text-align:center}
.fw-t input{width:20px;height:20px;accent-color:var(--c);cursor:pointer}
@media (max-width:600px){.fw-t{font-size:12px}.fw-t th,.fw-t td{padding:4px}}
.fw-bar{display:flex;align-items:center;gap:10px;margin:6px 0 10px}.fw-bar i{flex:1;height:10px;border:1px solid #5c5866;display:block}.fw-bar b{display:block;height:100%;background:var(--c);width:0;transition:width .3s}
.fw-borrar{font:inherit;font-size:12px;margin-top:6px;padding:6px 12px;border:2px solid #5c5866;background:#1f1c25;color:#f3efe6;cursor:pointer}
.fw .mix-tabs{display:flex;gap:6px;flex-wrap:wrap}
.fw .mix-tabs button{font:inherit;font-size:14px;padding:6px 12px;border:2px solid #5c5866;background:#1f1c25;color:#f3efe6;cursor:pointer}
.fw .mix-tabs button.on{border-color:var(--dc,var(--c));color:var(--dc,var(--c))}
.dn-svg{width:100%;max-width:560px;display:block;margin:6px auto;direction:ltr}
.dn-ring{fill:none;stroke:#3a3742;stroke-width:1.5}.dn-eje{stroke:#5c5866}
.dn-l{font-family:var(--body);font-size:12px;fill:#f3efe6;font-weight:700}.dn-s{font-family:var(--body);font-size:10px;fill:#8a8592}
.dn-hit{fill:#1f1c25;stroke:#8a8592;stroke-width:1.5;cursor:pointer}.dn-hit:hover,.dn-hit:focus{stroke:var(--dc);outline:none}.dn-hit.on{fill:var(--dc);stroke:var(--dc)}
.dn-tabs{margin:8px 0}.dn-ley{display:flex;gap:14px;flex-wrap:wrap;font-size:12px;opacity:.85;justify-content:center}
.sm-list{list-style:none;margin:10px 0;padding:0}
.act-list .fw .sm-list li,.sm-list li{display:flex!important;justify-content:space-between;align-items:center;gap:12px;padding:8px 0;border:0;border-bottom:1px solid #2c2934;margin:0;background:none;grid-template-columns:none}
.sm-t{font-size:14px}.sm-t small{display:block;font-size:11px;opacity:.65}
.sm-luces{display:flex;width:auto;gap:6px;background:#0d0c10;padding:5px 8px;border-radius:16px;border:1px solid #3a3742;flex-shrink:0}
.sm-luz{width:22px;height:22px;border-radius:50%;border:2px solid var(--lc);background:transparent;opacity:.45;cursor:pointer;padding:0}
.sm-luz.on{background:var(--lc);opacity:1;box-shadow:0 0 10px var(--lc)}
.sm-luz:focus-visible{outline:2px solid #f3efe6;outline-offset:2px}
.sm-dot{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--lc);margin-inline-end:5px}
`;
    document.head.appendChild(st);
  }

  NIVEL.crear({
    id: 'dt4-n2', ns: 'DT4N2', color: 'var(--fluor)', ES,
    DIAS: [
      [['historia', 'alicatado', 'patrimonio'], [0]],
      [['clasificacion', 'elementos', 'poligonos', 'estrellados'], [1]],
      [['modulos', 'redes'], [1, 2]],
      [['transformaciones', 'producto', 'homotecia', 'nazaries'], [1, 2]],
      [['precision', 'mural'], [2, 3]]
    ],
    SABER: {
      historia: ['DBT.4.A.3'], alicatado: ['DBT.4.A.3', 'DBT.4.A.4'], patrimonio: ['DBT.4.A.4'],
      clasificacion: ['DBT.4.B.1'], elementos: ['DBT.4.B.1'], poligonos: ['DBT.4.B.1'], estrellados: ['DBT.4.B.1'],
      modulos: ['DBT.4.B.1'], redes: ['DBT.4.B.1'],
      transformaciones: ['DBT.4.B.3'], producto: ['DBT.4.B.3'], homotecia: ['DBT.4.B.3'], nazaries: ['DBT.4.B.3', 'DBT.4.A.4'],
      precision: ['DBT.4.A.5'], mural: ['DBT.4.A.5', 'DBT.4.B.1']
    },
    VIDEOS: {
      alicatado: [['Trazado paso a paso de un alicatado de la Alhambra', 'p_tWM-FNa1I', '4 min', 'Editorial Almizate']],
      patrimonio: [['La geometría de la Alhambra (Rafael Pérez Gómez)', 'MYULZH12lQM', '5 min', 'Alhambra de Granada'], ['Los secretos matemáticos de la Alhambra', 'd0VGhwtITO4', '8 min', 'Xataka']],
      clasificacion: [['Triángulos: definición, propiedades y clasificación', 'y3fEdmCucxo', '5 min', 'Arturo Geometría']],
      poligonos: [['Octógono regular inscrito en una circunferencia', 'KFOcxVBIZwI', '2 min', 'Arturo Geometría'], ['Octógono regular dado su lado', '3RkZoOnqFP8', '4 min', 'Arturo Geometría'], ['Hexágono regular dado su lado', 'WuwIBpnrKxI', '4 min', 'Arturo Geometría'], ['Método general (aproximado) para inscribir cualquier polígono', '-ENj8DCvYiU', '4 min', 'Arturo Geometría']],
      estrellados: [['Polígonos estrellados', 'yTEnf4401No', '9 min', 'Arturo Geometría']],
      redes: [['Redes modulares: trazado', '9t0BymZifc4', '7 min', 'Carmen López Rey'], ['Red modular de cuadrados: cómo diseñar un módulo que encaje', 'RA1EqKTJn7U', '4 min', 'vitoplastica']],
      transformaciones: [['Traslación de una figura', '8FFpJR0HEMY', '4 min', 'Arturo Geometría'], ['Giro de una figura', 'NummIe4XG2U', '', 'Arturo Geometría'], ['Simetría axial', 'tsJyZbuKSVM', '5 min', 'Arturo Geometría'], ['Simetría central', 'I_PiiN7OmJc', '5 min', 'Arturo Geometría']],
      homotecia: [['Homotecia: definición y propiedades', '_gipdotzMnc', '3 min', 'Arturo Geometría']],
      nazaries: [['La pajarita nazarí paso a paso', '4BGqQ3dMY0s', '6 min', 'Dibujo Técnico paso a paso']],
      mural: [['Trazado de un alicatado del Museo de la Alhambra', 'rcVf5QL9gj0', '2 min', 'Con Regla y Compás']]
    },
    ACT_IL: [['IL 1.2.1', 'IL 1.2.2', 'IL 2.1.1'], ['IL 2.2.1', 'IL 2.2.2', 'IL 2.2.3', 'IL 2.3.1'], ['IL 2.1.2', 'IL 2.2.4', 'IL 2.3.2'], ['IL 1.2.3', 'IL 2.2.5', 'IL 2.3.3']],
    figs: { transf: figTransf, teselas: figTeselas, elementos: figElementos, redes4: figRedes4, homotecia: figHomotecia },
    players,
    init
  });
})();
