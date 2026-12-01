/* INSERT ART · Pestañas con contraseña (Recuperación, Adaptación)
   El contenido va cifrado (AES-GCM, clave derivada de la contraseña con PBKDF2): sin la contraseña no se puede leer,
   ni siquiera mirando el código de la web. No se guarda nada: al recargar la página hay que volver a escribirla. */
(function () {
  window.CERRADO = window.CERRADO || {};
  const abiertos = {};          /* id|pestaña → datos descifrados (solo en memoria) */
  const claves = {};            /* pestaña → contraseña ya aceptada en esta visita */
  const lang = () => (window.I18N && window.I18N.lang) || 'es';
  const sfx = n => { if (window.SFX && window.SFX[n]) window.SFX[n](); };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  const TXT = {
    es: { manSi: '📒 Se realiza en el Manual de DT', manNo: 'No se realiza en el Manual de DT', ayuda: 'Frases de ayuda', comprueba: 'Antes de entregar, comprueba', evalua: 'Se evalúa con estos indicadores de la rúbrica de la unidad', relCurso: 'Criterio del curso', relAda: 'criterio de la adaptación', imprimir: '🖨 Imprimir ficha', fichasT: 'Fichas para imprimir', cerrado: 'Contenido protegido', pide: 'Escribe la contraseña que te ha dado tu profesor.', clave: 'Contraseña', entrar: 'Entrar', mal: 'Contraseña incorrecta. Revísala y vuelve a probar.', soloEs: '', cerrar: 'Cerrar', cuadSi: '📒 Se realiza en el cuaderno de artista', cuadNo: 'No se realiza en el cuaderno de artista', tiempo: 'Tiempo aproximado', criterio: 'Criterio', il: 'Indicador de logro', nota: 'Cómo se puntúa (rúbrica de la unidad)', unir: 'Toca un elemento de la izquierda y después su pareja de la derecha.', clasif: 'Toca una tarjeta y después el grupo al que pertenece.', bien: '¡Bien!', otra: 'No es esa. Prueba otra vez.', hecho: '¡Completado!', reiniciar: 'Empezar de nuevo' },
    en: { manSi: '📒 Done in the DT Manual', manNo: 'Not done in the DT Manual', ayuda: 'Sentence starters', comprueba: 'Before handing in, check', evalua: 'Assessed with these indicators from the unit rubric', relCurso: 'Course criterion', relAda: 'adaptation criterion', imprimir: '🖨 Print worksheet', fichasT: 'Printable worksheets', cerrado: 'Protected content', pide: 'Type the password your teacher gave you.', clave: 'Password', entrar: 'Enter', mal: 'Wrong password. Check it and try again.', soloEs: 'This section is only available in Spanish.', cerrar: 'Close', cuadSi: '📒 Done in the artist’s sketchbook', cuadNo: 'Not done in the artist’s sketchbook', tiempo: 'Approximate time', criterio: 'Criterion', il: 'Achievement indicator', nota: 'How it is marked (unit rubric)', unir: 'Tap an item on the left and then its match on the right.', clasif: 'Tap a card and then the group it belongs to.', bien: 'Well done!', otra: 'Not that one. Try again.', hecho: 'Completed!', reiniciar: 'Start again' },
    fr: { manSi: '📒 Se fait dans le Manuel de DT', manNo: 'Ne se fait pas dans le Manuel de DT', ayuda: 'Phrases pour t’aider', comprueba: 'Avant de rendre, vérifie', evalua: 'Évalué avec ces indicateurs de la grille de l’unité', relCurso: 'Critère du cours', relAda: 'critère de l’adaptation', imprimir: '🖨 Imprimer la fiche', fichasT: 'Fiches à imprimer', cerrado: 'Contenu protégé', pide: 'Écris le mot de passe que ton professeur t’a donné.', clave: 'Mot de passe', entrar: 'Entrer', mal: 'Mot de passe incorrect. Vérifie-le et réessaie.', soloEs: 'Cette section n’est disponible qu’en espagnol.', cerrar: 'Fermer', cuadSi: '📒 Se fait dans le carnet d’artiste', cuadNo: 'Ne se fait pas dans le carnet d’artiste', tiempo: 'Durée approximative', criterio: 'Critère', il: 'Indicateur de réussite', nota: 'Comment c’est noté (grille de l’unité)', unir: 'Touche un élément à gauche, puis son partenaire à droite.', clasif: 'Touche une carte, puis le groupe auquel elle appartient.', bien: 'Bravo !', otra: 'Ce n’est pas ça. Réessaie.', hecho: 'Terminé !', reiniciar: 'Recommencer' },
    ru: { manSi: '📒 Выполняется в пособии по ТЧ', manNo: 'Выполняется не в пособии по ТЧ', ayuda: 'Фразы-подсказки', comprueba: 'Перед сдачей проверь', evalua: 'Оценивается по этим показателям из критериев раздела', relCurso: 'Критерий курса', relAda: 'критерий адаптации', imprimir: '🖨 Распечатать лист', fichasT: 'Листы для печати', cerrado: 'Защищённый раздел', pide: 'Введи пароль, который дал тебе учитель.', clave: 'Пароль', entrar: 'Войти', mal: 'Неверный пароль. Проверь его и попробуй ещё раз.', soloEs: 'Этот раздел доступен только на испанском.', cerrar: 'Закрыть', cuadSi: '📒 Выполняется в альбоме художника', cuadNo: 'Выполняется не в альбоме художника', tiempo: 'Примерное время', criterio: 'Критерий', il: 'Показатель', nota: 'Как оценивается (критерии раздела)', unir: 'Нажми на элемент слева, а затем на его пару справа.', clasif: 'Нажми на карточку, а затем на группу, к которой она относится.', bien: 'Молодец!', otra: 'Не то. Попробуй ещё раз.', hecho: 'Готово!', reiniciar: 'Начать заново' },
    ar: { manSi: '📒 كيتدار ف دليل الرسم التقني', manNo: 'ما كيتدارش ف دليل الرسم التقني', ayuda: 'جمل باش تبدا', comprueba: 'قبل ما تسلّم، تأكد', evalua: 'كيتقيّم بهاد المؤشرات ديال التقييم', relCurso: 'معيار القسم', relAda: 'معيار التكييف', imprimir: '🖨 طبع الورقة', fichasT: 'أوراق للطبع', cerrado: 'محتوى محمي', pide: 'كتب كلمة السر اللي عطاك الأستاذ.', clave: 'كلمة السر', entrar: 'دخول', mal: 'كلمة السر غالطة. راجعها وعاود جرّب.', soloEs: 'هاد الجزء كاين غير بالإسبانية.', cerrar: 'سدّ', cuadSi: '📒 كيتدار ف دفتر الفنان', cuadNo: 'ما كيتدارش ف دفتر الفنان', tiempo: 'الوقت تقريبا', criterio: 'المعيار', il: 'مؤشر النجاح', nota: 'كيفاش كيتنقّط', unir: 'ورك على شي حاجة ف اليسر ومن بعد على اللي كتناسبها ف اليمن.', clasif: 'ورك على كارطة ومن بعد على المجموعة ديالها.', bien: 'مزيان!', otra: 'ماشي هادي. عاود جرّب.', hecho: 'سالا!', reiniciar: 'عاود من اللول' }
  };
  const t = () => TXT[lang()] || TXT.es;

  /* ---------- cifrado ---------- */
  const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const normal = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[\s\-_.]/g, '');
  async function descifrar(blob, pass) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(normal(pass)), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(blob.s), iterations: blob.n, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    const plano = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(blob.iv) }, key, b64(blob.d));
    return JSON.parse(new TextDecoder().decode(plano));
  }

  /* ---------- contenido ---------- */
  function actividad(a, i, T) {
    const cuad = typeof a.cuaderno === 'boolean' ? `<p class="act-cuad${a.cuaderno ? ' si' : ''}">${a.manual ? (a.cuaderno ? T.manSi : T.manNo) : (a.cuaderno ? T.cuadSi : T.cuadNo)}</p>` : '';
    const meta = `<p class="ck-meta">${a.criterio ? `<span><b>${T.criterio} ${a.criterio[0]}</b>${a.criterio[1] ? ` · ${a.criterio[1]}` : ''}</span>` : ''}${a.tiempo ? `<span>⏱ ${T.tiempo}: ${a.tiempo}</span>` : ''}</p>`;
    const ilHTML = L => `<article class="il ck-il"><header><span class="il-code">${L[0]}</span><h3>${L[1]}</h3><span class="il-crit">${T.criterio} ${a.criterio ? a.criterio[0] : ''}</span></header><p>${L[2]}</p>
      ${L[3] ? `<p class="ck-h">${T.nota}</p><ol class="lv ck-lv" style="--n:${L[3].length}">${L[3].map((x, j) => `<li class="lv${L[3].length === 4 ? [0, 2, 3, 4][j] : j}"><b>${a.niveles[j]}</b><span>${x}</span></li>`).join('')}</ol>` : ''}</article>`;
    const il = a.ils ? a.ils.map(ilHTML).join('') : a.il ? ilHTML(a.il) : '';
    const ayuda = a.ayuda ? `<div class="ck-ayuda"><p class="ck-h">💬 ${T.ayuda}</p><ul>${a.ayuda.map(x => `<li>${x}</li>`).join('')}</ul></div>` : '';
    const comp = a.comprueba ? `<div class="ck-comp"><p class="ck-h">✅ ${T.comprueba}</p>${a.comprueba.map(x => `<label><input type="checkbox"><span>${x}</span></label>`).join('')}</div>` : '';
    const ev = a.evalua ? `<div class="ck-eval"><b>${T.evalua}:</b><ul>${a.evalua.map(([c, n, k]) => `<li><b>${c}</b> ${n}${k ? ` <small>(${T.criterio} ${k})</small>` : ''}</li>`).join('')}</ul></div>` : '';
    const rel = a.relacion ? `<div class="ck-eval">${a.relacion.map(([c, k, d]) => `<p><b>${T.relCurso} ${c} → ${T.relAda} ${k}:</b> ${d}</p>`).join('')}${a.logro ? `<p>${a.logro}</p>` : ''}</div>` : '';
    return `<li><span class="act-n">${a.n || i + 1}</span><div><p class="act-tag">${a.tag || ''}</p><h3>${a.titulo}</h3>${cuad}${meta}${window.CRIT ? CRIT.cuerpo(a.cuerpo) : ''}${ayuda}${a.extra ? `<div class="act-extra">${a.extra}</div>` : ''}${comp}${a.eval ? `<div class="ck-eval">${a.eval}</div>` : ''}${rel}${ev}${il}</div></li>`;
  }
  function pagina(D) {
    const T = t();
    return `<div class="acts ck-pag">
      <p class="act-intro">${D.intro}</p>
      ${D.antes || ''}
      <ol class="act-list">${D.acts.map((a, i) => actividad(a, i, T)).join('')}</ol>
      ${D.fichas ? `<h2 class="rec-h">${T.fichasT}</h2>${D.fichas.map(([t, svg]) => `<section class="ck-ficha"><div class="ck-fh"><h3>${t}</h3><button type="button" class="ck-print">${T.imprimir}</button></div><div class="ck-papel">${svg}</div></section>`).join('')}` : ''}
      ${D.cierre || ''}
    </div>`;
  }

  /* ---------- juegos: unir y clasificar ---------- */
  const mezclar = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
  function unir(box) {
    const pares = JSON.parse(box.dataset.unir), T = t();
    let sel = null, hechos = 0;
    const izq = pares.map((p, i) => [p[0], i]), der = mezclar(pares.map((p, i) => [p[1], i]));
    box.innerHTML = `${box.dataset.t ? `<p class="ck-jt">${box.dataset.t}</p>` : ''}<p class="ck-ji">${T.unir}</p>
      <div class="ck-cols"><div>${izq.map(([x, i]) => `<button type="button" class="ck-b" data-l="${i}">${x}</button>`).join('')}</div>
      <div>${der.map(([x, i]) => `<button type="button" class="ck-b" data-r="${i}">${x}</button>`).join('')}</div></div><p class="ck-msg" aria-live="polite"></p>`;
    const msg = box.querySelector('.ck-msg');
    box.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { if (b.disabled) return; box.querySelectorAll('[data-l]').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = b.dataset.l; sfx('burbuja'); });
    box.querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
      if (b.disabled || sel === null) return;
      if (b.dataset.r === sel) {
        const l = box.querySelector(`[data-l="${sel}"]`); [l, b].forEach(x => { x.classList.remove('sel'); x.classList.add('ok'); x.disabled = true; });
        sel = null; hechos++; sfx('coin'); msg.textContent = hechos === pares.length ? T.hecho : T.bien;
      } else { b.classList.add('ko'); setTimeout(() => b.classList.remove('ko'), 500); sfx('metal'); msg.textContent = T.otra; }
    });
  }
  function clasif(box) {
    const cats = JSON.parse(box.dataset.cats), items = JSON.parse(box.dataset.items), T = t();
    let sel = null, hechos = 0;
    box.innerHTML = `${box.dataset.t ? `<p class="ck-jt">${box.dataset.t}</p>` : ''}<p class="ck-ji">${T.clasif}</p>
      <div class="ck-items">${mezclar(items.map((x, i) => [x, i])).map(([x, i]) => `<button type="button" class="ck-b" data-i="${i}">${x[0]}</button>`).join('')}</div>
      <div class="ck-cats">${cats.map((c, k) => `<div class="ck-cat" data-c="${k}"><button type="button" class="ck-ct">${c}</button><div class="ck-in"></div></div>`).join('')}</div><p class="ck-msg" aria-live="polite"></p>`;
    const msg = box.querySelector('.ck-msg');
    box.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { box.querySelectorAll('[data-i]').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = b; sfx('burbuja'); });
    box.querySelectorAll('.ck-cat').forEach(c => c.querySelector('.ck-ct').onclick = () => {
      if (!sel) return;
      if (items[+sel.dataset.i][1] === +c.dataset.c) {
        sel.classList.remove('sel'); sel.classList.add('ok'); sel.disabled = true; c.querySelector('.ck-in').appendChild(sel);
        sel = null; hechos++; sfx('coin'); msg.textContent = hechos === items.length ? T.hecho : T.bien;
      } else { sel.classList.add('ko'); const s = sel; setTimeout(() => s.classList.remove('ko'), 500); sfx('metal'); msg.textContent = T.otra; }
    });
  }

  /* ---------- formulario ---------- */
  function mostrar(p, D) {
    const datos = D[lang()] || D.es;
    p.innerHTML = (D[lang()] || lang() === 'es' ? '' : `<p class="no-trad">${t().soloEs}</p>`) + `<div${D[lang()] ? '' : ' dir="ltr" lang="es"'}>${pagina(datos)}</div>`;
    p.querySelectorAll('[data-unir]').forEach(unir);
    p.querySelectorAll('[data-cats]').forEach(clasif);
    p.querySelectorAll('.ck-print').forEach(b => b.onclick = () => imprimir(b.closest('.ck-ficha').querySelector('.ck-papel')));
  }
  function imprimir(papel) {
    const caja = document.createElement('div'); caja.id = 'ck-imp'; caja.innerHTML = papel.innerHTML;
    document.body.appendChild(caja); document.body.classList.add('ck-imprimiendo');
    const fin = () => { document.body.classList.remove('ck-imprimiendo'); caja.remove(); removeEventListener('afterprint', fin); };
    addEventListener('afterprint', fin); setTimeout(() => window.print(), 50); setTimeout(fin, 60000);
  }
  async function render(p, id, k) {
    const blob = (window.CERRADO[id] || {})[k]; if (!blob) return;
    const llave = id + '|' + k;
    if (abiertos[llave]) return mostrar(p, abiertos[llave]);
    if (claves[k]) { try { abiertos[llave] = await descifrar(blob, claves[k]); return mostrar(p, abiertos[llave]); } catch (e) { } }
    const T = t();
    p.innerHTML = `<form class="ck-form" autocomplete="off">
      <svg viewBox="0 0 64 64" class="ck-candado" aria-hidden="true"><path d="M20 28v-8a12 12 0 0 1 24 0v8" fill="none" stroke="currentColor" stroke-width="5"/><rect x="12" y="28" width="40" height="30" rx="4" fill="currentColor"/><circle cx="32" cy="41" r="4" fill="#141218"/><path d="M32 44v6" stroke="#141218" stroke-width="4"/></svg>
      <h2>${T.cerrado}</h2><p>${T.pide}</p>
      <label><span>${T.clave}</span><input type="password" name="c" required autocomplete="off" autocapitalize="off" spellcheck="false"></label>
      <button type="submit">${T.entrar}</button><p class="ck-err" aria-live="polite"></p></form>`;
    const f = p.querySelector('form'), inp = f.querySelector('input');
    f.onsubmit = async e => {
      e.preventDefault();
      const v = inp.value; f.querySelector('button').disabled = true;
      try { abiertos[llave] = await descifrar(blob, v); claves[k] = v; sfx('coin'); mostrar(p, abiertos[llave]); }
      catch (err) { sfx('metal'); f.querySelector('.ck-err').textContent = T.mal; inp.value = ''; inp.focus(); f.querySelector('button').disabled = false; }
    };
  }
  const pestanas = id => Object.keys(window.CERRADO[id] || {});

  if (!document.getElementById('css-cerrojo')) {
    const st = document.createElement('style'); st.id = 'css-cerrojo';
    st.textContent = `
.tab.tab-ck::before{content:"🔒 ";font-size:.85em}
.ck-form{max-width:440px;margin:30px auto;padding:26px 24px;border:3px solid var(--c);background:#141218;text-align:center;box-shadow:0 0 24px color-mix(in srgb,var(--c) 30%,transparent)}
.ck-candado{width:64px;height:64px;color:var(--c);margin:0 auto 8px;display:block}
.ck-form h2{font-family:var(--marker);font-weight:400;font-size:30px;color:var(--c)}
.ck-form p{margin:8px 0 14px}
.ck-form label{display:grid;gap:6px;text-align:start;font-weight:600}
.ck-form input{font:inherit;font-size:18px;padding:10px 12px;border:2px solid #5c5866;background:#0f0e13;color:#f3efe6}
.ck-form input:focus{outline:2px solid var(--fluor);outline-offset:2px}
.ck-form button{font:inherit;font-weight:700;margin-top:14px;padding:10px 26px;border:2px solid var(--c);background:var(--c);color:#141218;cursor:pointer}
.ck-err{min-height:1.4em;color:#ff7a7a}
.ck-meta{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:15px;margin:0 0 10px;opacity:.9}
.ck-meta b{color:var(--c)}
.ck-h{font-weight:700;margin:4px 0 8px}
.ck-lv{grid-template-columns:repeat(var(--n,4),1fr)}
.act-list .ck-lv li{display:block;border:0;border-top:4px solid;padding:10px;background:#0f0e13}
.act-list .ck-lv .lv0{border-color:#8a8592}.act-list .ck-lv .lv2{border-color:var(--rosa)}.act-list .ck-lv .lv3{border-color:var(--fucsia)}.act-list .ck-lv .lv4{border-color:var(--fluor)}
.ck-eval{border:2px dashed var(--acero);padding:10px 14px;margin:12px 0;font-size:15px}
.ck-eval b{color:var(--c)}
.ck-pag .ck-caja{border:2px solid var(--c);padding:14px 16px;margin:0 0 20px;max-width:900px;background:color-mix(in srgb,var(--c) 7%,transparent)}
.ck-pag .ck-caja h3{font-size:19px;margin-bottom:6px}
.ck-pag .ck-caja ul{margin:6px 0 0 22px}
.ck-juego{border:2px solid var(--c);background:#141218;padding:14px 16px;margin:14px 0;max-width:720px}
.ck-jt{font-family:var(--marker);font-size:21px;color:var(--c);margin-bottom:2px}
.ck-ji{font-size:14px;opacity:.85;margin-bottom:10px}
.ck-cols{display:grid;grid-template-columns:1fr 1fr;gap:10px 18px}
.ck-cols>div,.ck-items{display:flex;flex-direction:column;gap:8px}
.ck-items{flex-direction:row;flex-wrap:wrap}
.ck-b{font:inherit;font-size:15px;padding:9px 12px;border:2px solid #5c5866;background:#1f1c25;color:#f3efe6;cursor:pointer;text-align:start}
.ck-b.sel{border-color:var(--fluor);color:var(--fluor)}
.ck-b.ok{border-color:#3ddc84;background:#3ddc8422;color:#bfffd9;cursor:default}
.ck-b.ko{border-color:#ff5a5a;animation:ckko .4s}
@keyframes ckko{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
.ck-cats{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-top:12px}
.ck-cat{border:2px dashed var(--c);padding:8px;min-height:90px}
.ck-ct{font:inherit;font-weight:700;width:100%;padding:8px;border:0;background:var(--c);color:#141218;cursor:pointer}
.ck-in{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.ck-ayuda,.ck-comp{border:2px solid var(--acero);padding:10px 14px;margin:12px 0;max-width:760px}
.act-list .ck-ayuda li,.act-list .ck-eval li,.act-list .ck-caja li{display:list-item;border:0;padding:0;background:none;grid-template-columns:none;gap:0}
.ck-ayuda ul{margin:4px 0 0 20px;margin-inline-start:20px}[dir=rtl] .ck-ayuda ul,[dir=rtl] .ck-eval ul{margin:4px 20px 0 0}.ck-ayuda li{margin:3px 0;font-style:italic}
.ck-comp label{display:flex;gap:10px;align-items:flex-start;margin:6px 0;cursor:pointer}
.ck-comp input{width:20px;height:20px;accent-color:var(--fluor);flex:none;margin-top:2px}
.ck-eval ul{margin:6px 0 0 20px}.ck-eval p{margin:4px 0}
.ck-ficha{margin:18px 0 26px;max-width:860px}
.ck-fh{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px}
.ck-fh h3{font-family:var(--marker);font-weight:400;font-size:22px;color:var(--c)}
.ck-print{font:inherit;font-weight:700;padding:8px 14px;border:2px solid var(--c);background:transparent;color:var(--c);cursor:pointer}
.ck-papel{background:#fff;color:#111;padding:14px;border-radius:4px}
.ck-papel svg{display:block;width:100%;height:auto}
#ck-imp{display:none}
@media print{
  body.ck-imprimiendo>*:not(#ck-imp){display:none!important}
  body.ck-imprimiendo{background:#fff!important}
  body.ck-imprimiendo::before,body.ck-imprimiendo::after{display:none!important}
  body.ck-imprimiendo #ck-imp{display:block;color:#000}
  #ck-imp svg{width:100%;height:auto;max-height:26cm}
  @page{size:A4 portrait;margin:1cm}
}
.ck-msg{min-height:1.4em;margin-top:8px;font-weight:600;color:var(--fluor)}
@media (max-width:820px){.ck-lv{grid-template-columns:1fr}}
@media (max-width:520px){.ck-cols{grid-template-columns:1fr 1fr;gap:8px}.ck-b{font-size:14px;padding:8px}}
@media (prefers-reduced-motion:reduce){.ck-b.ko{animation:none}}
`;
    document.head.appendChild(st);
  }

  window.CERROJO = { render, pestanas };
})();
