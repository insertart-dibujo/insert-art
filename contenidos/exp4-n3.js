/* INSERT ART · Expresión Artística 4.º ESO · Nivel 03 · Comida ficticia para el hambre creativo */
(function () {
  /* Traducciones: window.EXP4N3[lang] = { ui, sec, mision, act, rub, juego, t } */
  window.EXP4N3 = window.EXP4N3 || {};
  const TR = () => window.EXP4N3[window.I18N.lang] || null;
  const w = s => (TR() && TR().t && TR().t[s]) || s;
  const pick = (k, base) => Object.assign({}, base, (TR() && TR()[k]) || {});

  /* Usa también los estilos comunes de la unidad 2 (días, índice, vídeos, juego) */
  if (!document.getElementById('css-exp4n3')) {
    const st = document.createElement('style');
    st.id = 'css-exp4n3';
    st.textContent = `
.fotos3{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px;margin:16px 0 20px}
.foto3{margin:0;background:#17151c;border:1px solid #3a3742;padding:8px;display:flex;flex-direction:column;gap:6px}
.foto3 img{width:100%;height:240px;object-fit:contain;background:#0f0e13;display:block}
.foto3 figcaption{font-size:13px;line-height:1.4}.foto3 small{opacity:.7}
.menu3{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:14px 0 20px}
.menu3 div{border:2px solid var(--c);background:#17151c;padding:14px}
.menu3 b{display:block;font-family:var(--marker);font-weight:400;font-size:24px;color:var(--c)}
.menu3 small{display:block;font-family:var(--pixel);font-size:8px;color:var(--fluor);margin-bottom:6px}
.receta{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;margin:14px 0 20px}
.receta div{border:2px solid var(--acero);background:#17151c;padding:12px}
.receta b{display:block;font-family:var(--marker);font-weight:400;font-size:22px;color:var(--c)}
.receta em{display:block;font-style:normal;font-family:var(--pixel);font-size:8px;color:var(--fluor);margin:2px 0 6px}
.receta p{font-size:14px;margin:4px 0 0!important}
.enl-der{border:2px dashed var(--fluor);padding:10px 14px;margin:14px 0 18px;max-width:72ch}
.enl-der p{font-size:14px;margin:0 0 6px!important}
.enl-der ul{margin:0 0 0 18px!important}.enl-der li{font-size:15px}
.preg3{counter-reset:q;list-style:none;padding:0;display:grid;gap:8px;margin:12px 0 18px!important}
.preg3 li{counter-increment:q;border-left:4px solid var(--c);padding:6px 10px;background:#17151c;margin:0!important}
.preg3 li::before{content:counter(q) ". ";font-family:var(--pixel);font-size:9px;color:var(--fluor)}
@media (max-width:700px){.menu3{grid-template-columns:1fr}}
`;
    document.head.appendChild(st);
  }

  /* =============== IMÁGENES (dominio público o licencia libre) =============== */
  const FOTOS = {
    'goya-saturno': ['Francisco de Goya, Saturno devorando a su hijo', '1819-1823. Óleo sobre muro pasado a lienzo. Museo del Prado', 'Francisco_de_Goya,_Saturno_devorando_a_su_hijo_(1819-1823).jpg'],
    'munch-nina-enferma': ['Edvard Munch, La niña enferma', '1885-1886. Óleo sobre lienzo. Museo Nacional de Oslo', 'Edvard_Munch_-_The_Sick_Child_-_NG.M.00839_-_National_Museum_of_Art,_Architecture_and_Design.jpg'],
    'munch-grito': ['Edvard Munch, El grito', '1893. Óleo, témpera y pastel sobre cartón. Museo Nacional de Oslo', 'Edvard_Munch,_1893,_The_Scream,_oil,_tempera_and_pastel_on_cardboard,_91_x_73_cm,_National_Gallery_of_Norway.jpg'],
    'kirchner-soldado': ['Ernst Ludwig Kirchner, Autorretrato como soldado', '1915. Óleo sobre lienzo. Allen Memorial Art Museum (Ohio)', 'Kirchner_-_Selbstbildnis_als_Soldat.jpg'],
    'marc-destino-animales': ['Franz Marc, El destino de los animales', '1913. Óleo sobre lienzo. Kunstmuseum de Basilea', 'Franz_Marc-The_fate_of_the_animals-1913.jpg'],
    'kollwitz-voluntarios': ['Käthe Kollwitz, Los voluntarios (serie «Guerra»)', '1921-1922. Xilografía', 'K%C3%A4the_Kollwitz_Die_Freiwilligen.jpg'],
    'boccioni-ciudad': ['Umberto Boccioni, La ciudad que sube', '1910-1911. Óleo sobre lienzo. MoMA, Nueva York', 'The_City_Rises_by_Umberto_Boccioni_1910.jpg'],
    'gris-desayuno': ['Juan Gris, El desayuno', '1914. Papier collé: papel pintado, periódico, carboncillo y óleo sobre lienzo. MoMA, Nueva York', '1914_Gris_Le_Petit_D%C3%A9jeuner.jpg'],
    'blanchard-abanico': ['María Blanchard, Mujer con abanico', 'Hacia 1916. Óleo sobre lienzo. Museo Reina Sofía, Madrid', 'Maria_Blanchard-Mujer_con_abanico_1913-15.jpg'],
    'kandinsky-composicion7': ['Vasili Kandinsky, Composición VII', '1913. Óleo sobre lienzo. Galería Tretiakov, Moscú', 'Vassily_Kandinsky,_1913_-_Composition_7.jpg'],
    'malevich-cuadrado': ['Kazimir Malévich, Cuadrado negro', '1915. Óleo sobre lienzo. Galería Tretiakov, Moscú', 'Kazimir_Malevich,_1915,_Black_Suprematic_Square,_oil_on_linen_canvas,_79.5_x_79.5_cm,_Tretyakov_Gallery,_Moscow.jpg'],
    'fajalauza': ['Cerámica de Fajalauza (Granada)', 'Loza tradicional del Albaicín, decorada a mano en azul y verde', 'Cer%C3%A1mica_de_Fajalauza_(Granada)Espa%C3%B1a.jpg', 'Foto: Arantxa H. Etxeverría · CC BY-SA 3.0']
  };
  const fotos = ids => `<div class="fotos3">${ids.map(id => {
    const [ti, de, f, cr] = FOTOS[id];
    return `<figure class="foto3"><a href="https://commons.wikimedia.org/wiki/File:${f}" target="_blank" rel="noopener noreferrer"><img src="img/exp4/${id}.jpg" alt="${w(ti)}" loading="lazy"></a>
      <figcaption><b>${w(ti)}</b><br>${w(de)}<br><small>${cr ? w(cr) : w('Dominio público')} · Wikimedia Commons</small></figcaption></figure>`;
  }).join('')}</div>`;
  /* obras con derechos de autor: solo enlace a la web del museo */
  const ENL = {
    guernica: ['Pablo Picasso, Guernica (1937)', 'Museo Reina Sofía', 'https://www.museoreinasofia.es/colecciones/obra/guernica'],
    fuente: ['Marcel Duchamp, Fuente (1917; réplica de 1964)', 'Tate', 'https://www.tate.org.uk/art/artworks/duchamp-fountain-t07573'],
    langosta: ['Salvador Dalí, Teléfono langosta (1938)', 'Tate', 'https://www.tate.org.uk/art/artworks/dali-lobster-telephone-t03257']
  };
  const enlaces = ids => `<div class="enl-der"><p>${ui().derechos}</p><ul>${ids.map(id => { const [t, m, u] = ENL[id]; return `<li><a href="${u}" target="_blank" rel="noopener noreferrer">${w(t)}</a> · ${m}</li>`; }).join('')}</ul></div>`;

  const UI_ES = {
    indice: 'Índice', tocAria: 'Índice de la teoría', cuadernoLabel: 'En tu cuaderno de artista:', misionK: 'MISIÓN',
    diasIntro: 'La teoría está repartida en <b>cuatro días</b>. Cada día se lee o se explica en clase en <b>15 minutos como máximo</b> y te prepara para una actividad. Los vídeos de «Para ver más» son para ampliar en casa: no entran en esos 15 minutos.',
    diaK: 'DÍA', minutos: '15 min', prepara: 'Te prepara para', actK: 'Actividad',
    dias: ['¿De qué se alimenta un artista?', 'El menú de las vanguardias (I)', 'El menú de las vanguardias (II)', 'Del plato al banquete'],
    saberK: 'Saber básico', verMas: 'Para ver más (en casa)', abreYT: 'Se abre en YouTube',
    subt: 'Los vídeos están en español. En YouTube puedes activar los subtítulos y traducirlos automáticamente a tu idioma.',
    videosT: 'Vídeos de la unidad', videosP: 'Todos los vídeos de la teoría, ordenados por días. Se abren en YouTube.',
    derechos: 'Estas obras tienen derechos de autor: no las reproducimos aquí. Míralas en la web del museo:'
  };
  const ui = () => pick('ui', UI_ES);

  /* días: [secciones, actividades que prepara (índice 0..1)] */
  const DIAS = [
    [['alimento', 'antecedentes', 'leer'], [0]],
    [['expresionismo', 'ciudad', 'abstraccion'], [0]],
    [['dada', 'surrealismo', 'guernica', 'recetario'], [0, 1]],
    [['diseno', 'proceso', 'profesiones'], [1]]
  ];
  const ORDEN = DIAS.flatMap(d => d[0]);
  const SABER = {
    alimento: ['EAR.4.A.9'], antecedentes: ['EAR.4.A.9'], leer: ['EAR.4.A.9', 'EAR.4.B.7'],
    expresionismo: ['EAR.4.A.3'], ciudad: ['EAR.4.A.3'], abstraccion: ['EAR.4.A.3'],
    dada: ['EAR.4.A.3'], surrealismo: ['EAR.4.A.3'], guernica: ['EAR.4.A.3', 'EAR.4.A.9'], recetario: ['EAR.4.A.3'],
    diseno: ['EAR.4.B.9', 'EAR.4.A.9'], proceso: ['EAR.4.B.7'], profesiones: ['EAR.4.B.9']
  };
  const VIDEOS = {
    antecedentes: [['Angustiosa y atormentada vida de Edvard Munch, el pintor de «El grito»', 'suMzVlfIGkw', '12 min', 'Antonio García Villarán']],
    dada: [['¿Qué es Dadá? ¿Arte o antiarte?', 'yuVQFFtk8dk', '12 min', 'Antonio García Villarán']],
    guernica: [['¿No te gusta el «Guernica» de Picasso? Tienes que ver este vídeo', 'V512ZtcJfOI', '15 min', 'Antonio García Villarán']]
  };
  const ytLink = ([t, id, dur, canal]) => `<li><a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer" title="${ui().abreYT}"><span class="v-play" aria-hidden="true">▶</span><span><b>${w(t)}</b><small>${canal} · ${dur}</small></span></a></li>`;
  const bloqueVideos = id => VIDEOS[id] ? `<div class="videos"><p>${ui().verMas}</p><ul>${VIDEOS[id].map(ytLink).join('')}</ul></div>` : '';

  const SEC_ES = {
    alimento: ['¿De qué se alimenta un artista?', h => `
      <p class="def">Ningún artista crea en el vacío. Lo que vive, lo que sufre y lo que pasa a su alrededor es el <b>alimento</b> de su creatividad.</p>
      <p>En esta unidad, «comida» no es algo que se come: es una <b>metáfora</b>. Llamamos <b>alimento creativo</b> a todo lo que empuja a un artista a crear: el <b>contexto histórico y político</b> (guerras, revoluciones, inventos), la <b>sociedad</b> en la que vive (la ciudad, las costumbres, el dinero, el papel de la mujer) y sus <b>condiciones de vida</b> (la salud, las pérdidas, los amores, los viajes, las amistades y las lecturas).</p>
      <p>Para entender una obra la vamos a leer como si fuera un <b>menú</b> de tres platos:</p>
      <div class="menu3">
        <div><small>ENTRANTE</small><b>El contexto</b>Qué pasaba en el mundo: historia, política y sociedad.</div>
        <div><small>PLATO PRINCIPAL</small><b>La vida del artista</b>Sus condiciones de vida: salud, familia, dinero, amistades y viajes.</div>
        <div><small>POSTRE</small><b>La obra</b>Qué hizo con todo eso: técnica, proceso, resultado y mensaje.</div>
      </div>
      ${h.cuaderno('copia el menú de tres platos: lo usarás en la actividad 1.')}`],
    antecedentes: ['Dos artistas «mal alimentados»: Goya y Munch', h => `
      <p>Antes de las vanguardias ya hubo artistas cuya obra se entiende solo si conocemos lo que les tocó vivir.</p>
      <h3 class="sub">Francisco de Goya (1746-1828)</h3>
      <p>Vivió la <b>Guerra de la Independencia</b> (1808-1814) y la represión del rey Fernando VII. Desde 1793 estaba <b>sordo</b>. Ya mayor y aislado, pintó directamente sobre las paredes de su casa, la Quinta del Sordo, las <b>Pinturas negras</b> (1819-1823): imágenes oscuras, de pincelada rápida, que nadie le había encargado. Su alimento: la guerra, la enfermedad y la soledad.</p>
      <h3 class="sub">Edvard Munch (1863-1944)</h3>
      <p>Su madre murió de tuberculosis cuando él tenía cinco años y su hermana Sophie, de la misma enfermedad, cuando tenía catorce. Él mismo sufrió crisis nerviosas. Munch decía que <b>la enfermedad, la locura y la muerte</b> velaron su cuna. En <b>La niña enferma</b> recuerda a Sophie: raspó y repintó la superficie una y otra vez, como quien no consigue cerrar una herida. En <b>El grito</b> convirtió la angustia en color: un cielo rojo y una figura que se tapa los oídos.</p>
      ${h.fotos(['goya-saturno', 'munch-nina-enferma', 'munch-grito'])}`],
    leer: ['Cómo leer el menú de una obra (y qué comerían hoy)', h => `
      <p>Para analizar una obra contextualizándola, sigue estas preguntas en orden:</p>
      <ol class="preg3">
        <li><b>Entrante:</b> ¿en qué año y en qué país se hizo? ¿Qué pasaba entonces (guerras, inventos, cambios políticos)?</li>
        <li><b>Plato principal:</b> ¿cómo vivía el artista? ¿Qué le había pasado (enfermedades, pérdidas, viajes, amistades)?</li>
        <li><b>Postre:</b> ¿qué se ve? ¿Qué técnica y qué materiales usó? ¿Cómo la hizo y qué consigue?</li>
        <li><b>Sobremesa:</b> ¿qué relación hay entre lo que vivió y lo que pintó? ¿Qué te transmite a ti?</li>
      </ol>
      <p>Los <b>gustos y los referentes cambian</b>: lo que escandalizaba en 1915 hoy está en los museos, y lo que hoy nos inquieta es distinto. ¿Qué alimentaría ahora a un artista? Algunas ideas: las <b>redes sociales</b>, la <b>crisis climática</b>, la <b>inteligencia artificial</b>, las <b>guerras actuales</b>, las <b>migraciones</b>, la <b>salud mental</b>, la <b>vivienda</b> o la <b>igualdad</b>.</p>
      <p><b>Respeto:</b> opinar de una obra no es despreciarla. Argumenta lo que piensas, aunque no te guste.</p>`],
    expresionismo: ['Expresionismo: la angustia y la guerra', h => `
      <p>A principios del siglo XX, en Alemania, los grupos <b>El Puente</b> (Dresde, 1905) y <b>El Jinete Azul</b> (Múnich, 1911) usan el color y la forma para <b>expresar emociones</b>, no para copiar la realidad: colores arbitrarios, figuras deformadas y trazos violentos. Recuperan la <b>xilografía</b> (grabado en madera) por su fuerza.</p>
      <p>Su gran alimento fue la <b>Primera Guerra Mundial</b> (1914-1918):</p>
      <ul>
        <li><b>Ernst Ludwig Kirchner</b> se alistó en 1915 y sufrió una crisis nerviosa. En su <b>Autorretrato como soldado</b> se pinta con la mano derecha cortada: un pintor que ya no puede pintar.</li>
        <li><b>Franz Marc</b> pintó en 1913 <b>El destino de los animales</b>, un bosque que se rompe en rayos de color, como si intuyera la catástrofe. Murió en la batalla de Verdún en 1916.</li>
        <li><b>Käthe Kollwitz</b> perdió a su hijo Peter en el frente en 1914. Su serie de xilografías <b>Guerra</b> habla del dolor de las madres y de los jóvenes que se alistaban con entusiasmo.</li>
      </ul>
      ${h.fotos(['kirchner-soldado', 'marc-destino-animales', 'kollwitz-voluntarios'])}`],
    ciudad: ['La máquina, la ciudad y una nueva mirada: futurismo y cubismo', h => `
      <p><b>Futurismo</b> (Italia, 1909). Su alimento: la <b>máquina, la velocidad y la ciudad industrial</b>. En <b>La ciudad que sube</b>, Umberto Boccioni pinta la construcción de una ciudad moderna con caballos y obreros convertidos en energía y movimiento. Boccioni murió en 1916, durante la guerra.</p>
      <p><b>Cubismo</b> (París, desde 1907). La <b>fotografía y el cine</b> ya copiaban la realidad mejor que la pintura, y el arte africano enseñó otra forma de representar. Picasso y Braque rompen los objetos y los muestran <b>desde varios puntos de vista a la vez</b>. En 1912 inventan el <b>collage</b> y el <b>papier collé</b>: pegan papel de periódico, papel pintado o etiquetas dentro del cuadro. La vida real entra en la obra.</p>
      <ul>
        <li><b>Juan Gris</b> (Madrid, 1887-1927) llegó a París sin dinero y trabajó como dibujante de prensa. En <b>El desayuno</b> pega papel pintado y un trozo de periódico donde se lee su propio nombre.</li>
        <li><b>María Blanchard</b> (Santander, 1881-1932) tenía una deformación en la columna y sufrió burlas desde niña. Encontró en la pintura su refugio y su forma de estar en el mundo. Fue una de las grandes pintoras cubistas.</li>
      </ul>
      ${h.fotos(['boccioni-ciudad', 'gris-desayuno', 'blanchard-abanico'])}`],
    abstraccion: ['Música, espíritu y revolución: la abstracción', h => `
      <p>Algunos artistas deciden que la pintura no tiene que representar nada: basta con <b>formas y colores</b>.</p>
      <ul>
        <li><b>Vasili Kandinsky</b> (1866-1944) se alimentaba de la <b>música</b> y de la <b>espiritualidad</b>. Creía que los colores suenan y que la pintura podía emocionar como una sinfonía. Lo explicó en su libro <i>De lo espiritual en el arte</i> (1911). <b>Composición VII</b> es una explosión de color sin objetos reconocibles.</li>
        <li><b>Kazimir Malévich</b> (1879-1935) llevó la pintura al «grado cero» con el <b>Cuadrado negro</b> (1915): lo colgó en la esquina superior de la sala, donde en las casas rusas se colocaban los iconos religiosos. Tras la <b>Revolución rusa</b> de 1917, sus formas geométricas pasaron a carteles, tejidos y hasta a la <b>vajilla</b>: platos y tazas suprematistas fabricados por la fábrica estatal de porcelana.</li>
      </ul>
      ${h.fotos(['kandinsky-composicion7', 'malevich-cuadrado'])}`],
    dada: ['Dadá: el absurdo de la guerra', h => `
      <p>En 1916, en plena guerra, un grupo de artistas refugiados en Zúrich abre el <b>Cabaret Voltaire</b>. Su alimento: la <b>rabia ante una guerra absurda</b>. Si la razón había llevado a la matanza, ellos responden con el <b>azar, el humor y el escándalo</b>. Es el «antiarte».</p>
      <ul>
        <li><b>Fotomontaje:</b> Hannah Höch y Raoul Hausmann recortan fotos de revistas y las combinan para criticar la sociedad alemana de posguerra.</li>
        <li><b>Ready-made:</b> Marcel Duchamp elige un objeto fabricado en serie, lo firma y lo presenta como obra de arte. La idea importa más que la habilidad.</li>
        <li><b>Assemblage y objeto encontrado:</b> Kurt Schwitters construye sus obras «Merz» con billetes de tranvía, etiquetas y desechos que recogía por la calle.</li>
      </ul>
      ${h.links(['fuente'])}`],
    surrealismo: ['Surrealismo: el sueño y el inconsciente', h => `
      <p>En 1924, André Breton publica el <b>Manifiesto surrealista</b>. Su alimento: las teorías de <b>Freud</b> sobre los sueños y el inconsciente, y el deseo de liberarse de las normas tras la guerra. Para que hable el inconsciente inventan técnicas en las que manda el <b>azar</b>:</p>
      <ul>
        <li><b>Frottage</b> (Max Ernst, 1925): frotar un lápiz sobre un papel colocado encima de una superficie con textura.</li>
        <li><b>Grattage</b> (Max Ernst, 1927): rascar la pintura fresca sobre una superficie con relieve.</li>
        <li><b>Decalcomanía</b> (Óscar Domínguez, 1936): aplastar pintura entre dos papeles y separarlos; aparecen paisajes imposibles.</li>
        <li><b>Objeto surrealista:</b> unir objetos que no tienen nada que ver. Salvador Dalí coloca una langosta sobre un teléfono y Meret Oppenheim forra de piel una taza, un plato y una cuchara.</li>
      </ul>
      ${h.links(['langosta'])}
      ${h.cuaderno('prueba en una esquina la decalcomanía: dos gotas de témpera, dobla la hoja, aprieta y abre.')}`],
    guernica: ['Un alimento amargo: la Guerra Civil y el «Guernica»', h => `
      <p>El 26 de abril de 1937, en plena <b>Guerra Civil española</b>, la aviación alemana al servicio del bando sublevado bombardea la villa vasca de Guernica. Picasso lo conoce por las fotografías de la prensa y pinta en pocas semanas el <b>Guernica</b> para el Pabellón de la República española en la Exposición Internacional de París.</p>
      <p>Es un óleo de casi 8 metros, solo en <b>blanco, negro y grises</b>, como una fotografía de periódico. No muestra el pueblo ni los aviones: muestra el <b>grito</b> (un caballo herido, una madre con su hijo muerto, una casa en llamas). Picasso quiso que no volviera a España hasta que hubiera democracia: llegó en 1981 y hoy está en el Museo Reina Sofía.</p>
      <p>Tras la Segunda Guerra Mundial, en Nueva York, <b>Jackson Pollock</b> deja caer la pintura sobre el lienzo extendido en el suelo (<b>dripping</b>), y el granadino <b>José Guerrero</b> lleva el color de su tierra al expresionismo abstracto.</p>
      ${h.links(['guernica'])}`],
    recetario: ['Recetario de técnicas mixtas y alternativas', h => `
      <p>Las vanguardias inventaron nuevas formas de hacer arte para expresar lo que vivían. Aquí tienes sus recetas:</p>
      <div class="receta">
        <div><b>Collage</b><em>CUBISMO · 1912</em><p>Pegar papeles, telas u objetos planos sobre el soporte.</p></div>
        <div><b>Papier collé</b><em>CUBISMO · 1912</em><p>Collage solo con papeles (periódico, papel pintado) combinados con dibujo.</p></div>
        <div><b>Fotomontaje</b><em>DADÁ · 1918</em><p>Recortar fotografías y combinarlas para crear una imagen nueva con mensaje.</p></div>
        <div><b>Assemblage</b><em>DADÁ</em><p>Construir con objetos encontrados y desechos, en relieve.</p></div>
        <div><b>Frottage</b><em>SURREALISMO · 1925</em><p>Frotar lápiz o cera sobre un papel apoyado en una textura (madera, hojas, rejillas).</p></div>
        <div><b>Grattage</b><em>SURREALISMO · 1927</em><p>Rascar capas de pintura para descubrir texturas y colores de debajo.</p></div>
        <div><b>Decalcomanía</b><em>SURREALISMO · 1936</em><p>Aplastar pintura entre dos superficies y separarlas: formas al azar.</p></div>
        <div><b>Dripping</b><em>EXPRESIONISMO ABSTRACTO · 1947</em><p>Dejar gotear o salpicar la pintura sobre el soporte, con el gesto de todo el cuerpo.</p></div>
      </div>
      <p>Una técnica es <b>mixta</b> cuando combina varias en la misma obra: por ejemplo, collage y pintura, o frottage y rotulador.</p>`],
    diseno: ['Del lienzo al plato: el diseño', h => `
      <p>Un plato también es un objeto diseñado. En el banquete de la actividad 2 intervendrán varios <b>campos del diseño</b>:</p>
      <ul>
        <li><b>Diseño de producto:</b> el plato o el utensilio de cocina, su forma y su decoración.</li>
        <li><b>Diseño gráfico:</b> la cartela de cada plato y la carta del banquete (tipografía, jerarquía y legibilidad).</li>
        <li><b>Diseño de interiores y escenografía:</b> la mesa, el orden de los platos, la luz y el recorrido del público por la instalación.</li>
        <li><b>Diseño de moda:</b> también se alimenta del contexto; piensa en cómo cambia la ropa con cada época.</li>
      </ul>
      <p>El arte y el diseño se han sentado muchas veces a la misma mesa: la <b>porcelana suprematista</b> rusa, la <b>cerámica de Picasso</b> en Vallauris o la loza tradicional de <b>Fajalauza</b>, en el Albaicín de Granada, decorada a mano desde hace siglos.</p>
      ${h.fotos(['fajalauza'])}`],
    proceso: ['El proceso de creación de una instalación', h => `
      <p>Una <b>instalación</b> es una obra que ocupa un espacio y que el público recorre. Nuestro banquete seguirá estas fases:</p>
      <div class="flujo"><span>IDEA</span><b>→</b><span>INVESTIGACIÓN</span><b>→</b><span>BOCETOS</span><b>→</b><span>PRUEBAS</span><b>→</b><span>REALIZACIÓN</span><b>→</b><span>MONTAJE</span><b>→</b><span>PRESENTACIÓN</span><b>→</b><span>EVALUACIÓN</span></div>
      <ul>
        <li><b>Idea:</b> qué alimento de hoy quieres servir y para quién (el público del centro).</li>
        <li><b>Bocetos y pruebas:</b> dibuja al menos dos opciones y prueba la técnica antes de pintar el plato.</li>
        <li><b>Plan:</b> escribe las fases y los materiales; así no te quedas sin tiempo.</li>
        <li><b>Montaje:</b> cada equipo tiene un rol; el resultado es de todos.</li>
        <li><b>Evaluación:</b> autorreflexión (qué he aprendido), autoevaluación y evaluación colectiva (coevaluación).</li>
      </ul>`],
    profesiones: ['Profesiones con hambre creativa', h => `
      <p>Lo que haces en esta unidad se parece al trabajo real de muchas personas:</p>
      <ul>
        <li><b>Ceramista y decorador cerámico:</b> diseñan y decoran piezas de vajilla y azulejos.</li>
        <li><b>Diseñador de producto:</b> piensa objetos útiles y bonitos, desde una taza hasta una silla.</li>
        <li><b>Diseñador gráfico:</b> crea cartas, etiquetas, carteles e identidades visuales.</li>
        <li><b>Escenógrafo e interiorista:</b> organizan espacios para teatro, cine, exposiciones o restaurantes.</li>
        <li><b>Montador de exposiciones y comisario:</b> eligen las obras, cuentan una historia con ellas y deciden cómo se muestran.</li>
      </ul>
      <p><b>¿Cómo se llega?</b> Con el Bachillerato de Artes, los ciclos de Artes Plásticas y Diseño de las Escuelas de Arte (por ejemplo, de cerámica artística o de gráfica publicitaria) o los grados universitarios de Bellas Artes y de Diseño.</p>`]
  };

  function construir() {
    const h = { cuaderno: s => `<p class="manual-tip"><b>${ui().cuadernoLabel}</b> ${s}</p>`, fotos, links: enlaces };
    const sec = (TR() && TR().sec) || {};
    return ORDEN.map(id => { const x = sec[id] || SEC_ES[id]; return [id, x[0], x[1](h)]; });
  }
  const teoria = {
    html() {
      const S = Object.fromEntries(construir().map(([id, t, b]) => [id, [t, b]]));
      const U = ui(); const A = pick('act', ACT_ES).acts;
      let n = 0; const num = {}; ORDEN.forEach(id => num[id] = String(++n).padStart(2, '0'));
      return `
      <div class="teoria" style="--c:var(--rosa)">
        <nav class="toc" aria-label="${U.tocAria}">
          <p class="toc-t">${U.indice}</p>
          ${DIAS.map(([ids], d) => `<p class="toc-dia">${U.diaK} ${d + 1}</p>${ids.map(id => `<button type="button" data-go="${id}"><span>${num[id]}</span>${S[id][0]}</button>`).join('')}`).join('')}
        </nav>
        <div class="doc">
          <p class="dias-intro">${U.diasIntro}</p>
          ${DIAS.map(([ids, acts], d) => `
          <section class="dia" aria-labelledby="dia3-${d + 1}">
            <header class="dia-h"><span class="dia-k">${U.diaK} ${d + 1}</span><h2 id="dia3-${d + 1}">${U.dias[d]}</h2></header>
            <div class="dia-meta"><span class="dia-min">⏱ ${U.minutos}</span><span>${U.prepara}:</span>${acts.map(a => `<button type="button" class="dia-act" data-act="${a}">${U.actK} ${a + 1} · ${A[a][0]}</button>`).join('')}</div>
            ${ids.map(id => `
            <section class="tsec" id="t-${id}">
              <h2><span class="sn">${num[id]}</span>${S[id][0]}</h2>
              <p class="saberes"><span class="saber-k">${U.saberK}</span>${SABER[id].map(s => `<span>${s}</span>`).join('')}</p>
              ${S[id][1]}
              ${bloqueVideos(id)}
            </section>`).join('')}
          </section>`).join('')}
          <p class="v-subt">${U.subt}</p>
        </div>
      </div>`;
    },
    init(root) {
      const suave = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      root.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () =>
        root.querySelector('#t-' + b.dataset.go).scrollIntoView({ behavior: suave, block: 'start' })));
      const toc = root.querySelector('.toc');
      if (toc && 'IntersectionObserver' in window) {
        const btns = Object.fromEntries([...toc.querySelectorAll('[data-go]')].map(b => [b.dataset.go, b]));
        const io = new IntersectionObserver(es => es.forEach(e => {
          if (!e.isIntersecting) return;
          const b = btns[e.target.id.slice(2)]; if (!b || b.classList.contains('on')) return;
          toc.querySelectorAll('.on').forEach(x => x.classList.remove('on')); b.classList.add('on');
          const vertical = getComputedStyle(toc).position === 'sticky';
          if (vertical) { const t = b.offsetTop - toc.clientHeight / 2 + b.offsetHeight / 2; toc.scrollTo({ top: Math.max(0, t), behavior: suave }); }
          else { const l = b.offsetLeft - toc.clientWidth / 2 + b.offsetWidth / 2; toc.scrollTo({ left: Math.max(0, l), behavior: suave }); }
        }), { rootMargin: '-20% 0px -70% 0px' });
        root.querySelectorAll('.tsec').forEach(sct => io.observe(sct));
      }
      root.querySelectorAll('[data-act]').forEach(b => b.addEventListener('click', () => {
        const tab = document.querySelector('.view.on .tab[data-k="actividades"]'); if (!tab) return;
        tab.click();
        setTimeout(() => { const li = document.querySelectorAll('.view.on .act-list > li')[+b.dataset.act]; if (li) li.scrollIntoView({ behavior: suave, block: 'start' }); }, 80);
      }));
    }
  };

  /* =============== MISIÓN =============== */
  const MISION_ES = {
    titulo: 'Banquete para el hambre creativo',
    reto: 'Goya se alimentó de la guerra y la sordera; Munch, de la enfermedad y la angustia; Picasso, del horror de Guernica. ¿Y hoy? ¿De qué se alimentaría un artista en 2026? Vuestra misión es <b>investigar qué «comieron» los artistas de las vanguardias</b> y después <b>pintar sobre un plato u otro objeto de cocina</b> la comida ficticia que hoy alimentaría la creatividad. Con todos los platos montaremos una pequeña <b>instalación</b> en el centro: «Lo que hoy alimentaría a los artistas».',
    fasesT: 'Cómo se juega',
    fases: [['Lee el menú', 'Elige un artista de las vanguardias y escribe su menú: contexto, vida y obra. Prueba la técnica que inventó su movimiento.'], ['Elige el alimento de hoy', 'Decide qué inspiraría hoy a los artistas y dibuja dos bocetos de tu plato.'], ['Pinta tu plato', 'Sobre un plato u objeto de cocina que traigas de casa, con la técnica que quieras. Añade su cartela.'], ['Sirve el banquete', 'Montamos la instalación entre todos, presentas tu plato y evaluamos el trabajo.']],
    entregasT: 'Qué tienes que entregar',
    entregas: ['<b>Actividad 1 · El menú del artista:</b> fotos de las páginas del cuaderno de artista en su tarea de Classroom.', '<b>Actividad 2 · Banquete:</b> el plato y su cartela, en mano; los bocetos, el plan y la reflexión final (fotos del cuaderno), en su tarea de Classroom.', 'La <b>presentación</b>, oral en el aula, y la <b>autoevaluación y la coevaluación</b>, en el formulario.'],
    pista: '<b>Recuerda:</b> cada actividad tiene <b>su propia tarea de Classroom</b>. Las fotos se hacen en casa, nunca dentro del centro. El plato u objeto tiene que ser uno que <b>ya no se use en casa</b> (pide permiso): una vez pintado, <b>no se vuelve a usar para comer</b>. Antes de entregar, revisa la <b>rúbrica</b>.'
  };
  const mision = {
    html() {
      const M = pick('mision', MISION_ES);
      return `
      <div class="mision" style="--c:var(--rosa)">
        <div class="mision-head" style="background:linear-gradient(135deg,#2a1230,#141218 60%);box-shadow:0 0 26px #ff5ad833">
          <p class="mision-kicker" style="color:var(--fluor)">${ui().misionK}</p>
          <h2>${M.titulo}</h2>
          <p class="mision-reto">${M.reto}</p>
        </div>
        <h3>${M.fasesT}</h3>
        <ol class="fases">${M.fases.map(([t, d], i) => `<li><span class="fase-n">${i + 1}</span><b>${t}</b><span>${d}</span></li>`).join('')}</ol>
        <h3>${M.entregasT}</h3>
        <ul class="entregas">${M.entregas.map(e => `<li>${e}</li>`).join('')}</ul>
        <p class="tip">${M.pista}</p>
      </div>`;
    }
  };

  /* =============== ACTIVIDADES + LISTA DE COTEJO =============== */
  const ACT_ES = {
    intro: 'Dos actividades. La primera es <b>individual</b> y se hace en tu <b>cuaderno de artista</b>. La segunda es individual (tu plato) y <b>colectiva</b> (el montaje del banquete). <b>Entrega:</b> cada actividad tiene <b>su propia tarea de Classroom</b>. Las fotos se hacen en casa, nunca dentro del centro. Antes de entregar, revisa en la <b>rúbrica</b> qué se evalúa.',
    acts: [
      ['El menú del artista', 'Actividad 1 · 2-3 sesiones', {
        obj: 'Descubrir qué alimentó la creatividad de un artista de vanguardia y probar la técnica que nació de ese alimento.',
        pasos: [
          'Elige <b>un artista</b> de la teoría: Kirchner, Franz Marc, Käthe Kollwitz, Boccioni, Juan Gris, María Blanchard, Kandinsky, Malévich, Hannah Höch, Duchamp, Schwitters, Max Ernst, Óscar Domínguez, Meret Oppenheim, Dalí, Picasso o José Guerrero. Elige también <b>una obra</b> suya.',
          ['En una doble página del cuaderno, escribe su <b>menú</b>:', ['<b>Entrante · el contexto:</b> año, país y qué pasaba en la historia y la política de su época.', '<b>Plato principal · su vida:</b> sus condiciones de vida (salud, familia, dinero, amistades, viajes) y lo que le marcó.', '<b>Postre · la obra:</b> qué se ve, qué técnica y materiales usó, cómo la hizo y qué consigue. Pega o dibuja una pequeña reproducción.']],
          'Escribe la <b>sobremesa</b>: qué relación hay entre lo que vivió y lo que creó.',
          '<b>¿Qué le daríamos de comer hoy?</b> Escribe un párrafo: qué alimentaría hoy a ese artista y en qué han cambiado los gustos y los referentes desde su época hasta ahora. Da tu opinión con argumentos y con respeto.',
          'En la página siguiente, prueba <b>dos técnicas mixtas o alternativas</b>: la de su vanguardia (collage, fotomontaje, frottage, grattage, decalcomanía, dripping…) y otra que elijas. Ponle a cada prueba una etiqueta: técnica, materiales y para qué la usarías en tu plato.'
        ],
        donde: 'Individual, en tu cuaderno de artista.',
        entrega: 'Fotos de estas páginas del cuaderno en la <b>tarea de Classroom «UD 3 · Actividad 1 · El menú del artista»</b> (hechas en casa).'
      }],
      ['Banquete para el hambre creativo', 'Actividad 2 · 4-5 sesiones', {
        obj: 'Pintar sobre un objeto de cocina la comida ficticia que hoy alimentaría a los artistas y montar con toda la clase una instalación.',
        pasos: [
          '<b>Elige el alimento de hoy:</b> qué inspiraría hoy a un artista (redes sociales, crisis climática, inteligencia artificial, guerras, migraciones, salud mental, vivienda, igualdad…). Piensa en el <b>público</b>: la comunidad del centro.',
          'Dibuja en el cuaderno <b>dos bocetos</b> distintos de tu plato y elige uno. Escribe tu <b>plan</b>: fases, técnica y materiales.',
          'Trae de casa <b>un plato u otro objeto de cocina</b> que ya no se use (con permiso): plato, taza, tabla, cuchara de madera…',
          '<b>Pinta tu comida ficticia</b> con la técnica que quieras: acrílico, rotuladores permanentes, collage, técnicas mixtas… Usa lo que has probado en la actividad 1.',
          'Diseña su <b>cartela</b>: nombre del plato, «ingredientes» (el alimento de hoy, la técnica y los materiales) y tu intención, en pocas líneas y con letra clara.',
          ['<b>Montad el banquete</b> entre toda la clase. Cada equipo tiene un rol:', ['<b>escenografía:</b> la mesa, el orden de los platos y el recorrido;', '<b>diseño gráfico:</b> la carta del banquete y el cartel de la instalación;', '<b>comisariado:</b> el texto de sala que explica la instalación al público.']],
          '<b>Presenta tu plato</b> en un minuto: qué alimento de hoy has elegido y por qué, cómo lo has hecho, qué te costó y cómo lo resolviste. Después, haz la <b>autoevaluación y la coevaluación</b> en el formulario.',
          '<b>Reflexión final</b> en el cuaderno: ¿qué profesión del arte o del diseño se parece a lo que has hecho tú o tu equipo? ¿Te gustaría dedicarte a ella? Razona tu respuesta.'
        ],
        donde: 'Individual (tu plato) y por equipos (el montaje), en el aula de plástica.',
        entrega: 'El plato y su cartela, en mano. Fotos de los bocetos, del plan y de la reflexión en la <b>tarea de Classroom «UD 3 · Actividad 2 · Banquete»</b> (hechas en casa).'
      }]
    ],
    cotejoT: 'Lista de cotejo: ¿cómo vas?',
    cotejoP: 'Marca lo que ya tienes hecho. Las marcas se guardan solo en este dispositivo. Cuando tu profesor te lo pida, <b>haz una captura de pantalla de esta lista y súbela a la tarea de Classroom</b>: así podrá darte retroalimentación.',
    grupos: [
      ['El menú del artista', ['He elegido un artista y una obra.', 'He escrito el entrante: el contexto histórico y político.', 'He escrito el plato principal: su vida.', 'He escrito el postre: qué se ve, la técnica y cómo la hizo.', 'He relacionado lo que vivió con lo que creó.', 'He escrito qué le daríamos de comer hoy, con mi opinión argumentada.', 'He probado dos técnicas y les he puesto su etiqueta.', 'He subido las fotos a la tarea de Classroom de la actividad 1.']],
      ['Banquete', ['He elegido el alimento de hoy y el público.', 'Tengo dos bocetos y mi plan de fases y materiales.', 'He traído el plato u objeto de cocina (con permiso).', 'He pintado mi comida ficticia.', 'He hecho la cartela.', 'He cumplido mi rol en el montaje.', 'He presentado mi plato y he hecho la autoevaluación y la coevaluación.', 'He escrito la reflexión sobre las profesiones y he subido las fotos a la tarea de la actividad 2.']]
    ],
    progreso: (n, t) => `Llevas ${n} de ${t}`, borrar: 'Borrar mis marcas', confirmar: '¿Seguro? Pulsa otra vez para borrar.'
  };
  const ACT_IL = [['IL 1.1.1', 'IL 1.1.2', 'IL 1.1.3', 'IL 1.2.1', 'IL 1.2.2', 'IL 2.1.1'], ['IL 4.1.1', 'IL 4.1.2', 'IL 2.1.2', 'IL 4.1.3', 'IL 4.2.1', 'IL 4.2.2', 'IL 4.2.3', 'IL 4.3.1']];
  const KEY = 'insertart-exp4n3-cotejo';
  const leer = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } };
  const guardar = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { } };
  const actividades = {
    html() {
      const A = pick('act', ACT_ES);
      const marcadas = new Set(leer());
      return `
      <div class="acts" style="--c:var(--rosa)">
        <p class="act-intro">${A.intro}</p>
        <ol class="act-list">${A.acts.map(([t, tag, d, extra], i) => `
          <li><span class="act-n">${i + 1}</span><div><p class="act-tag">${tag}</p><h3>${t}</h3>${window.CRIT ? CRIT.cuerpo(d) : d}${extra ? `<div class="act-extra">${extra}</div>` : ''}${window.CRIT ? CRIT.enActividad(pick('rub', RUB_ES), ACT_IL[i]) : ''}</div></li>`).join('')}</ol>
        <section class="cotejo" aria-labelledby="cotejo3-t" style="box-shadow:0 0 22px #ff5ad822">
          <h2 id="cotejo3-t">${A.cotejoT}</h2>
          <p class="cotejo-p">${A.cotejoP}</p>
          <div class="cotejo-bar"><span class="cotejo-n" aria-live="polite"></span><span class="bar"><i></i></span></div>
          ${A.grupos.map(([gt, items], g) => `
            <fieldset><legend>${gt}</legend>
              ${items.map((it, i) => `<label><input type="checkbox" data-id="${g}-${i}" ${marcadas.has(g + '-' + i) ? 'checked' : ''}><span>${it}</span></label>`).join('')}
            </fieldset>`).join('')}
          <button type="button" class="cotejo-borrar">${A.borrar}</button>
        </section>
      </div>`;
    },
    init(root) {
      const A = pick('act', ACT_ES);
      const boxes = [...root.querySelectorAll('.cotejo input')];
      const pintar = () => {
        const n = boxes.filter(b => b.checked).length;
        root.querySelector('.cotejo-n').textContent = A.progreso(n, boxes.length);
        root.querySelector('.cotejo-bar i').style.width = (n / boxes.length * 100) + '%';
      };
      boxes.forEach(b => b.addEventListener('change', () => { guardar(boxes.filter(x => x.checked).map(x => x.dataset.id)); pintar(); if (b.checked && window.SFX) window.SFX.coin(); }));
      const del = root.querySelector('.cotejo-borrar'); let armado = false;
      del.addEventListener('click', () => {
        if (!armado) { armado = true; del.textContent = A.confirmar; setTimeout(() => { armado = false; del.textContent = A.borrar; }, 3000); return; }
        boxes.forEach(b => b.checked = false); guardar([]); pintar(); armado = false; del.textContent = A.borrar;
      });
      pintar();
    }
  };

  /* =============== MINIJUEGO: ¿QUÉ LE ALIMENTÓ? =============== */
  const JUEGO_ES = {
    titulo: '¿Qué le alimentó?',
    intro: 'Lee cada obra y elige el alimento principal de su creatividad. Son ocho rondas.',
    ops: { guerra: 'La guerra', dolor: 'La enfermedad, la muerte y la angustia', ciudad: 'La máquina y la ciudad moderna', espiritu: 'La música, el espíritu y la revolución', sueno: 'El sueño y el inconsciente' },
    items: [
      ['Edvard Munch pinta <b>La niña enferma</b> y raspa la pintura una y otra vez.', 'dolor', 'Su madre y su hermana Sophie murieron de tuberculosis: la obra recuerda a Sophie.'],
      ['Käthe Kollwitz graba en madera <b>Los voluntarios</b>.', 'guerra', 'Su hijo Peter murió en el frente en 1914: la serie «Guerra» habla de ese dolor.'],
      ['Umberto Boccioni pinta <b>La ciudad que sube</b>: caballos y obreros convertidos en energía.', 'ciudad', 'El futurismo amaba la velocidad, la máquina y la ciudad industrial.'],
      ['Kandinsky pinta <b>Composición VII</b> como si fuera una sinfonía de colores.', 'espiritu', 'Creía que los colores suenan y que la pintura podía emocionar como la música.'],
      ['Óscar Domínguez aplasta pintura entre dos papeles y aparecen paisajes imposibles: la <b>decalcomanía</b>.', 'sueno', 'Los surrealistas buscaban que hablara el inconsciente a través del azar.'],
      ['Kirchner se pinta vestido de soldado y con la mano derecha cortada.', 'guerra', 'Se alistó en 1915 y sufrió una crisis nerviosa: un pintor que ya no puede pintar.'],
      ['Malévich cuelga el <b>Cuadrado negro</b> en la esquina de la sala, donde iban los iconos religiosos.', 'espiritu', 'Buscaba un arte espiritual, puro, y después de 1917 sus formas sirvieron a la Revolución.'],
      ['Dalí coloca una langosta sobre un teléfono.', 'sueno', 'El objeto surrealista une cosas sin relación, como en los sueños.']
    ],
    bien: '¡Correcto!', mal: 'No es ese. La respuesta era:', siguiente: 'Siguiente', otraVez: 'Jugar otra vez',
    ronda: (i, n) => `Ronda ${i} de ${n}`, puntos: (p, n) => `Aciertos: ${p} de ${n}`,
    final: (p, n) => p === n ? `¡Pleno! ${p} de ${n}. Ya sabes leer el menú de un artista.` : `Has acertado ${p} de ${n}. Repasa la teoría y vuelve a intentarlo.`
  };
  const quiz = (() => {
    let i = 0, puntos = 0;
    const J = () => pick('juego', JUEGO_ES);
    function carta() {
      const j = J(); const n = j.items.length;
      if (i >= n) return `<div class="q-card"><p class="q-s">${j.final(puntos, n)}</p><button type="button" class="q-next" data-q="reset">${j.otraVez}</button></div>`;
      const [s] = j.items[i];
      return `<div class="q-card">
        <span class="q-n">${j.ronda(i + 1, n)}</span>
        <p class="q-s">${s}</p>
        <div class="q-ops">${Object.entries(j.ops).map(([k, l]) => `<button type="button" data-op="${k}">${l}</button>`).join('')}</div>
        <p class="q-fb" aria-live="polite"></p>
      </div>`;
    }
    function html() {
      const j = J();
      return `<section class="quiz" id="quiz3" aria-labelledby="quiz3-t">
        <h2 id="quiz3-t">${j.titulo}</h2><p>${j.intro}</p>
        <span class="q-score">${j.puntos(puntos, j.items.length)}</span>
        <div class="q-wrap">${carta()}</div></section>`;
    }
    function init(root) {
      const box = root.querySelector('#quiz3'); if (!box) return;
      const pintar = () => { const j = J(); box.querySelector('.q-wrap').innerHTML = carta(); box.querySelector('.q-score').textContent = j.puntos(puntos, j.items.length); };
      box.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        const j = J();
        if (b.dataset.q === 'reset') { i = 0; puntos = 0; pintar(); return; }
        if (b.dataset.q === 'next') { i++; pintar(); return; }
        if (b.dataset.op) {
          const [, sol, por] = j.items[i];
          const ok = b.dataset.op === sol;
          if (ok) puntos++;
          box.querySelectorAll('[data-op]').forEach(x => { x.disabled = true; if (x.dataset.op === sol) x.classList.add('ok'); });
          if (!ok) b.classList.add('ko');
          box.querySelector('.q-fb').innerHTML = (ok ? `<b>${j.bien}</b> ` : `<b>${j.mal} ${j.ops[sol]}.</b> `) + por;
          box.querySelector('.q-fb').insertAdjacentHTML('afterend', `<button type="button" class="q-next" data-q="next">${j.siguiente}</button>`);
          box.querySelector('.q-score').textContent = j.puntos(puntos, j.items.length);
          if (window.SFX) ok ? window.SFX.coin() : window.SFX.metal();
        }
      });
    }
    return { html, init };
  })();

  const recursos = {
    html() {
      return `
      <div class="recursos" style="--c:var(--rosa)">
        ${quiz.html()}
        <section class="videos" aria-labelledby="vid3-t"><h2 id="vid3-t" class="sub-vid">${ui().videosT}</h2><p class="v-intro">${ui().videosP}</p>
          ${DIAS.map(([ids], d) => { const v = ids.flatMap(id => VIDEOS[id] || []); return v.length ? `<h3>${ui().diaK} ${d + 1} · ${ui().dias[d]}</h3><ul>${v.map(ytLink).join('')}</ul>` : ''; }).join('')}
          <p class="v-subt">${ui().subt}</p></section>
      </div>`;
    },
    init(root) { quiz.init(root); }
  };

  /* =============== RÚBRICA =============== */
  const RUB_ES = {
    intro: 'Así se evalúa este nivel. Cada indicador se puntúa de 1 a 10. La nota de cada criterio es la media de sus indicadores y la nota del nivel es la media de los seis criterios.',
    criteriosT: 'Criterios de evaluación',
    criterios: [
      ['1.1', 'Analizar manifestaciones artísticas de diferentes épocas y culturas, contextualizándolas, describiendo sus aspectos esenciales, valorando el proceso de creación y el resultado final, y evidenciando una actitud de apertura, interés y respeto en su recepción.'],
      ['1.2', 'Valorar críticamente los hábitos, los gustos y los referentes artísticos de diferentes épocas y culturas, reflexionando sobre su evolución y sobre su relación con los del presente.'],
      ['2.1', 'Participar, con iniciativa, confianza y creatividad, en la exploración de diferentes técnicas gráfico-plásticas, empleando herramientas, medios, soportes y lenguajes.'],
      ['4.1', 'Crear un producto artístico individual o grupal, de forma colaborativa y abierta, diseñando las fases del proceso y seleccionando las técnicas y herramientas más adecuadas para conseguir un resultado adaptado a una intención y a un público determinados.'],
      ['4.2', 'Exponer el resultado final de la creación de un producto artístico, individual o grupal, poniendo en común y valorando críticamente el desarrollo de su elaboración, las dificultades encontradas, los progresos realizados y los logros alcanzados.'],
      ['4.3', 'Identificar oportunidades de desarrollo personal, social, académico o profesional relacionadas con el ámbito artístico, comprendiendo su valor añadido y expresando la opinión personal de forma razonada y respetuosa.']
    ],
    niveles: ['Insuficiente (1–4)', 'Suficiente (5)', 'Bien (6)', 'Notable (7–8)', 'Sobresaliente (9–10)'],
    criterio: 'Criterio',
    bloques: [
      ['Actividad 1. El menú del artista', [
        ['IL 1.1.1', 'Entrante: el contexto', '1.1', 'Sitúa la obra en su época y su país y explica los hechos históricos, políticos y sociales que la rodean.', ['No sitúa la obra o el contexto es erróneo.', 'Da la fecha y el lugar con un dato de contexto.', 'Explica el contexto con dos o tres hechos correctos.', 'Explica el contexto con claridad y lo relaciona con la vanguardia.', 'Contexto completo, preciso y bien relacionado con la obra.']],
        ['IL 1.1.2', 'Plato principal: la vida del artista', '1.1', 'Describe las condiciones de vida del artista y lo que le marcó.', ['No hay datos de su vida o son erróneos.', 'Un dato suelto de su vida.', 'Varios datos correctos de su vida.', 'Explica lo que le marcó con ejemplos claros.', 'Retrato completo de sus condiciones de vida, con fuentes fiables.']],
        ['IL 1.1.3', 'Postre: la obra', '1.1', 'Describe los aspectos esenciales de la obra, su técnica y su proceso, valora el resultado y relaciona lo que vivió el artista con lo que creó, con una actitud de apertura y respeto.', ['No describe la obra o la descalifica sin argumentos.', 'Describe lo que se ve, sin técnica ni proceso.', 'Describe la obra y su técnica.', 'Describe técnica y proceso, valora el resultado y lo relaciona con su vida.', 'Análisis completo, con vocabulario artístico y una relación vida–obra bien argumentada.']],
        ['IL 1.2.1', '¿Qué le daríamos de comer hoy?', '1.2', 'Reflexiona sobre qué alimentaría hoy a ese artista y cómo han cambiado los gustos y los referentes.', ['No hace la reflexión.', 'Nombra un tema actual sin relacionarlo.', 'Propone un tema actual y lo relaciona con el artista.', 'Compara su época con la actual con varios ejemplos.', 'Reflexión rica sobre la evolución de gustos y referentes, con ejemplos propios.']],
        ['IL 1.2.2', 'Opinión crítica y respetuosa', '1.2', 'Valora críticamente la obra y sus referentes, argumentando su opinión con respeto.', ['No da su opinión o es irrespetuosa.', 'Opina («me gusta», «no me gusta») sin argumentos.', 'Opina con un argumento.', 'Opina con varios argumentos y respeto.', 'Opinión crítica, matizada y argumentada, que tiene en cuenta otros puntos de vista.']],
        ['IL 2.1.1', 'Prueba de técnicas mixtas', '2.1', 'Explora con iniciativa la técnica de su vanguardia y otra más, con su etiqueta.', ['No hace las pruebas.', 'Una prueba incompleta.', 'Dos pruebas sencillas con etiqueta.', 'Dos pruebas cuidadas que exploran efectos distintos.', 'Pruebas creativas y variadas, con etiquetas que explican su uso en el plato.']]
      ]],
      ['Actividad 2. Banquete para el hambre creativo', [
        ['IL 4.1.1', 'Idea y bocetos', '4.1', 'Elige un alimento de hoy, piensa en el público y dibuja dos bocetos distintos.', ['No hay idea ni bocetos.', 'Un boceto sin intención clara.', 'Dos bocetos con una idea reconocible.', 'Dos bocetos distintos con intención y público claros.', 'Bocetos originales y desarrollados que muestran una intención muy clara.']],
        ['IL 4.1.2', 'Plan de fases y materiales', '4.1', 'Diseña las fases del proceso y selecciona las técnicas y materiales adecuados.', ['No hay plan.', 'Lista de materiales sin fases.', 'Fases y materiales básicos.', 'Plan claro y adecuado a la técnica elegida.', 'Plan completo, realista y justificado, que se cumple.']],
        ['IL 2.1.2', 'El plato pintado', '2.1', 'Explora con iniciativa, confianza y creatividad técnicas gráfico-plásticas sobre un soporte no habitual (objeto de cocina).', ['No termina el plato.', 'Plato terminado con poco cuidado.', 'Plato terminado y correcto.', 'Plato cuidado, con buen uso de la técnica y del soporte.', 'Plato original y muy cuidado, con técnicas mixtas bien resueltas.']],
        ['IL 4.1.3', 'La cartela', '4.1', 'Diseña la cartela con nombre, «ingredientes» e intención, legible y adaptada al público.', ['No hay cartela.', 'Cartela incompleta o poco legible.', 'Cartela completa y legible.', 'Cartela clara, bien maquetada y coherente con el plato.', 'Cartela excelente: texto preciso, buena jerarquía y diseño cuidado.']],
        ['IL 4.2.1', 'Montaje del banquete', '4.2', 'Participa en el montaje colectivo cumpliendo su rol y colaborando con el grupo.', ['No participa.', 'Participa poco o solo cuando se le pide.', 'Cumple su rol.', 'Cumple su rol con iniciativa y ayuda al grupo.', 'Lidera o resuelve problemas del montaje con iniciativa y respeto.']],
        ['IL 4.2.2', 'Presentación del plato', '4.2', 'Expone su plato explicando la intención, el proceso, las dificultades, los progresos y los logros.', ['No presenta.', 'Presenta solo qué ha hecho.', 'Explica la intención y el proceso.', 'Explica intención, proceso, dificultades y cómo las resolvió.', 'Exposición clara y segura que valora críticamente todo el proceso.']],
        ['IL 4.2.3', 'Autoevaluación y coevaluación', '4.2', 'Valora críticamente su trabajo y el de sus compañeros en el formulario.', ['No lo hace.', 'Lo hace sin justificar.', 'Lo hace con alguna justificación.', 'Justifica sus valoraciones con respeto.', 'Valoraciones justas, argumentadas y útiles para mejorar.']],
        ['IL 4.3.1', 'Profesiones del arte y el diseño', '4.3', 'Identifica profesiones relacionadas con lo que ha hecho y expresa su opinión de forma razonada y respetuosa.', ['No hace la reflexión.', 'Nombra una profesión sin relacionarla.', 'Relaciona una profesión con su trabajo.', 'Relaciona una profesión, explica su valor y da su opinión razonada.', 'Reflexión madura sobre varias salidas, su valor y su propio interés.']]
      ]]
    ]
  };
  const rubrica = {
    html() {
      const R = pick('rub', RUB_ES);
      const mapa = pick('act', ACT_ES).acts.map((a, i) => [a[0], ACT_IL[i]]);
      return `
      <div class="rub" style="--c:var(--rosa)">
        <p class="act-intro">${R.intro}</p>
        <h2 class="rec-h">${R.criteriosT}</h2>
        <ul class="crit-list">${R.criterios.map(([k, d]) => `<li><b>${k}</b><span>${d}${window.CRIT ? CRIT.actividadesDe(R, mapa, k) : ''}</span></li>`).join('')}</ul>
        ${R.bloques.map(([bt, ils]) => `
          <h2 class="rec-h">${bt}</h2>
          ${ils.map(([code, name, crit, desc, lv]) => `
            <article class="il">
              <header><span class="il-code">${code}</span><h3>${name}</h3><span class="il-crit">${R.criterio} ${crit}</span></header>
              <p>${desc}</p>
              <ol class="lv">${lv.map((x, i) => `<li class="lv${i}"><b>${R.niveles[i]}</b><span>${x}</span></li>`).join('')}</ol>
            </article>`).join('')}`).join('')}
      </div>`;
    }
  };

  window.CONTENIDOS = window.CONTENIDOS || {};
  window.CONTENIDOS['exp4-n3'] = { mision, teoria, actividades, recursos, rubrica };
})();
