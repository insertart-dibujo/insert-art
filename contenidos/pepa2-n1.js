/* INSERT ART · PEPA 2.º ESO · Nivel 01 · Cartel 25N: mirar como Javier Jaén
   Incluye: fábrica de metáforas visuales, probador de contraste y herramientas de evaluación formativa
   (lista de cotejo, escala de valoración y diana). Todo se guarda solo en el navegador del alumno. */
(function () {
  const NS = 'PEPA2N1', KEY = 'insertart-pepa2-n1-';
  const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(KEY + k)) ?? d; } catch (e) { return d; } };
  const guardar = (k, v) => { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) { } };
  const lang = () => (window.I18N && window.I18N.lang) || 'es';
  const T = k => { const tr = (window[NS] || {})[lang()]; return (tr && tr[k]) || ES[k]; };
  const sfx = n => { if (window.SFX && window.SFX[n]) window.SFX[n](); };

  /* ---------- figuras ---------- */
  /* La fórmula de la metáfora visual: objeto A + objeto B = una idea nueva (ejemplo genérico propio) */
  function figMetafora(L) {
    return `<svg class="fig-ep fig-p1" viewBox="0 0 640 210" role="img" aria-label="${L('Metáfora visual: objeto A más objeto B igual a una idea nueva')}">
      <g transform="translate(20 20)"><rect width="150" height="150" fill="#17151c" stroke="#5c5866"/>
        <path d="M52 70 v-18 a23 23 0 0 1 46 0 v18" fill="none" stroke="#f3efe6" stroke-width="7"/><rect x="40" y="70" width="70" height="56" rx="6" fill="#f3efe6"/><circle cx="75" cy="94" r="7" fill="#17151c"/><path d="M75 98 v14" stroke="#17151c" stroke-width="5"/></g>
      <text x="203" y="104" class="p1-op">+</text>
      <g transform="translate(240 20)"><rect width="150" height="150" fill="#17151c" stroke="#5c5866"/>
        <path d="M45 96 q30 -50 70 -26 q-20 4 -26 18 q18 2 26 18 q-40 10 -70 -10z" fill="#5ad1ff"/><circle cx="100" cy="74" r="4" fill="#17151c"/><path d="M113 76 l14 -2 l-12 8z" fill="#d6ff3a"/></g>
      <text x="423" y="104" class="p1-op">=</text>
      <g transform="translate(470 20)"><rect width="150" height="150" fill="#17151c" stroke="var(--c)" stroke-width="3"/>
        <path d="M52 76 v-18 a23 23 0 0 1 46 0 v8" fill="none" stroke="#f3efe6" stroke-width="7"/><path d="M98 66 q10 -16 26 -18" fill="none" stroke="#f3efe6" stroke-width="7" stroke-dasharray="4 6"/>
        <path d="M40 82 q35 -26 70 0 q-14 6 -18 20 q-36 22 -52 -20z" fill="#5ad1ff"/><circle cx="96" cy="84" r="4" fill="#17151c"/><path d="M108 86 l14 -2 l-12 8z" fill="#d6ff3a"/></g>
      <text x="95" y="196" text-anchor="middle" class="p1-t">${L('Objeto A')}</text>
      <text x="315" y="196" text-anchor="middle" class="p1-t">${L('Objeto B')}</text>
      <text x="545" y="196" text-anchor="middle" class="p1-t p1-c">${L('¿Idea nueva?')}</text>
    </svg>`;
  }
  /* Esqueleto de un cartel: retícula, jerarquía y espacio vacío */
  function figCartel(L) {
    return `<svg class="fig-ep fig-p1" viewBox="0 0 640 300" role="img" aria-label="${L('Esquema de un cartel: retícula, jerarquía y espacio vacío')}">
      <g transform="translate(40 10)"><rect width="190" height="270" fill="#f3efe6"/>
        <path d="M63 0 V270 M127 0 V270 M0 90 H190 M0 180 H190" stroke="#ff2d6f" stroke-dasharray="4 5"/>
        <circle cx="95" cy="110" r="46" fill="#6b2c91"/><rect x="34" y="200" width="122" height="20" fill="#17151c"/><rect x="58" y="230" width="74" height="8" fill="#8a8592"/>
        <text x="182" y="118" class="p1-n">1</text><text x="164" y="216" class="p1-n">2</text><text x="140" y="240" class="p1-n">3</text></g>
      <g class="p1-k"><text x="270" y="40">${L('Retícula: líneas invisibles que ordenan')}</text>
        <text x="270" y="92"><tspan class="p1-n2">1</tspan> ${L('Imagen protagonista: lo primero que se ve')}</text>
        <text x="270" y="138"><tspan class="p1-n2">2</tspan> ${L('Mensaje corto, grande y legible')}</text>
        <text x="270" y="184"><tspan class="p1-n2">3</tspan> ${L('Datos: quién, cuándo, dónde')}</text>
        <text x="270" y="236">${L('Espacio vacío: deja respirar la idea')}</text></g>
    </svg>`;
  }
  /* El proceso de creación en seis pasos */
  function figProceso(L) {
    const p = ['Objetivo', 'Información', 'Ideas', 'Bocetos', 'Arte final', 'Presentar y evaluar'];
    return `<svg class="fig-ep fig-p1" viewBox="0 0 640 120" role="img" aria-label="${L('Fases del proceso de creación de un cartel')}">
      ${p.map((t, i) => `<g transform="translate(${8 + i * 105} 20)"><rect width="94" height="58" rx="8" fill="#17151c" stroke="${i === 5 ? 'var(--c)' : '#5c5866'}"/><text x="47" y="26" text-anchor="middle" class="p1-n">${i + 1}</text><text x="47" y="46" text-anchor="middle" class="p1-s">${L(t)}</text></g>${i < 5 ? `<path d="M${104 + i * 105} 49 h7" stroke="#d6ff3a" stroke-width="2.5"/>` : ''}`).join('')}
      <text x="320" y="108" text-anchor="middle" class="p1-s">${L('Si una fase no funciona, vuelve atrás: el proceso es de ida y vuelta.')}</text>
    </svg>`;
  }
  const figFabrica = () => `<div class="mix-game p1-fab" data-meta></div>`;
  const figContraste = () => `<div class="mix-game p1-con" data-contraste></div>`;

  const ES = {
    t: {},
    ui: {
      indice: 'Índice', tocAria: 'Índice de la teoría', cuadernoLabel: 'En tu cuaderno de artista:', misionK: 'MISIÓN',
      diasIntro: 'La teoría está repartida en <b>cinco días</b>. Cada día se lee o se explica en clase en <b>15 minutos como máximo</b> y te prepara para una actividad. Los vídeos de «Para ver más» son para ampliar en casa: no entran en esos 15 minutos.',
      diaK: 'DÍA', minutos: '15 min', prepara: 'Te prepara para', actK: 'Actividad',
      dias: ['¿Qué es diseñar?', 'El cartel y la publicidad', 'Mirar como Javier Jaén', 'Forma, color y composición', 'Del encargo al cartel'],
      saberK: 'Saber básico', verMas: 'Para ver más (en casa)', abreYT: 'Se abre en YouTube',
      subt: 'Los vídeos están en español. En YouTube puedes activar los subtítulos y traducirlos automáticamente a tu idioma.',
      videosT: 'Vídeos de la unidad', videosP: 'Todos los vídeos de la teoría, ordenados por días. Se abren en YouTube.',
      enlacesT: 'Para mirar y aprender',
      recIntro: '<b>Material:</b> cuaderno de artista, lápiz, goma, rotuladores, lápices de colores, témpera, revistas para recortar, tijeras, pegamento y el soporte que indiquen las bases del concurso para el cartel final.'
    },
    enlaces: [
      ['Javier Jaén Studio', 'https://www.javierjaen.com/', 'La web del diseñador: aquí puedes ver sus carteles, portadas e ilustraciones para elegir los que vas a analizar.'],
      ['Delegación del Gobierno contra la Violencia de Género', 'https://violenciagenero.igualdad.gob.es/', 'Información y recursos oficiales. Teléfono 016: gratuito, confidencial y 24 horas.'],
      ['WebAIM · Comprobador de contraste', 'https://webaim.org/resources/contrastchecker/', 'Comprueba si dos colores se leen bien juntos, como hacen los diseñadores profesionales.']
    ],
    sec: {
      disenar: ['¿Qué es diseñar?', h => `
        <p class="def"><b>Diseñar</b> es dar forma a algo para que cumpla una función y comunique una idea. Un diseño no se hace «porque queda bonito»: se hace <b>para alguien</b> y <b>para algo</b>.</p>
        <ul class="cual cual5">
          <li><b>Diseño gráfico</b><span>Carteles, logotipos, portadas, señales, webs. Comunica con imagen y texto.</span></li>
          <li><b>Diseño de producto</b><span>Objetos que usamos: una silla, una botella, un juguete.</span></li>
          <li><b>Diseño de moda</b><span>Ropa, calzado y complementos.</span></li>
          <li><b>Diseño de interiores</b><span>Cómo se organizan y se viven los espacios.</span></li>
          <li><b>Escenografía</b><span>El espacio del teatro, del cine o de un concierto.</span></li>
        </ul>
        <p>Javier Jaén trabaja sobre todo en <b>diseño gráfico</b>: carteles, portadas de libros e ilustración para periódicos y revistas.</p>`],
      inclusivo: ['Diseñar para todo el mundo', h => `
        <p class="def"><b>Diseño inclusivo</b> es pensar desde el principio en personas diferentes: quien ve poco, quien no distingue algunos colores, quien lee despacio o habla otro idioma.</p>
        <ul class="cards3">
          <li><b>Contraste</b><span>Texto oscuro sobre fondo claro (o al revés). Si dos colores se parecen en claridad, el mensaje desaparece.</span></li>
          <li><b>Letra legible</b><span>Grande, sencilla y con pocas palabras. Un cartel se lee en tres segundos y de lejos.</span></li>
          <li><b>Mensaje claro</b><span>Una imagen que se entiende sin texto ayuda a quien no domina el idioma.</span></li>
        </ul>
        <p class="tip">Lo comprobarás con el <b>Probador de contraste</b> del día 4.</p>`],
      cartel: ['El cartel', h => `
        <p class="def">El <b>cartel</b> es un mensaje visual pensado para la calle: se ve de lejos, deprisa y entre otras muchas imágenes. Por eso tiene que <b>llamar la atención</b> y <b>entenderse en un vistazo</b>.</p>
        <ul class="cual cual3">
          <li><b>Informar</b><span>Cuenta un dato: un concierto, una fecha, un horario.</span></li>
          <li><b>Persuadir</b><span>Quiere que hagas algo: comprar, votar, participar.</span></li>
          <li><b>Concienciar</b><span>Quiere que pienses o cambies una actitud.</span></li>
        </ul>
        <h3 class="sub">Tipos de publicidad</h3>
        <ul class="cards3">
          <li><b>Comercial</b><span>Vende un producto o una marca.</span></li>
          <li><b>Institucional</b><span>La hace un organismo público: un ayuntamiento, un ministerio, un centro educativo.</span></li>
          <li><b>Social</b><span>Defiende una causa: igualdad, salud, medio ambiente.</span></li>
        </ul>`],
      recursos: ['Los recursos de la publicidad', h => `
        <ul class="cual cual3">
          <li><b>Recursos formales</b><span>Lo que se ve: imagen, color, tipografía y composición.</span></li>
          <li><b>Recursos lingüísticos</b><span>Lo que se lee: eslogan corto, juego de palabras, preguntas, verbos que interpelan («Mira», «Escucha»).</span></li>
          <li><b>Recursos persuasivos</b><span>Lo que se siente: sorpresa, emoción, humor, ironía, identificación («podría ser yo»).</span></li>
        </ul>
        <p class="tip"><b>Imagen y texto se ayudan</b>: el texto no debe repetir lo que ya cuenta la imagen; debe completarlo o darle la vuelta.</p>`],
      social: ['El cartel del 25N', h => `
        <p class="def">El <b>25 de noviembre</b> es el <b>Día Internacional de la Eliminación de la Violencia contra la Mujer</b>. Las campañas de ese día son <b>publicidad social e institucional</b>: buscan concienciar, romper el silencio y dar información útil.</p>
        <ul class="cards3">
          <li><b>Respeto</b><span>Se habla de la violencia sin mostrarla: las imágenes violentas no ayudan a nadie. La idea pesa más que el impacto.</span></li>
          <li><b>Esperanza</b><span>Muchas campañas muestran la salida: la voz, la ayuda, la libertad, la red de apoyo.</span></li>
          <li><b>Información útil</b><span>Las campañas suelen incluir el teléfono de ayuda.</span></li>
        </ul>
        <p class="ojo"><b>016:</b> teléfono de atención a la violencia contra las mujeres. Es gratuito, confidencial, funciona las 24 horas y no deja rastro en la factura. También por WhatsApp (600 000 016). Si tú o alguien que conoces necesita ayuda, habla con un adulto de confianza o con el equipo del centro.</p>`],
      jaen: ['¿Quién es Javier Jaén?', h => `
        <p>Javier Jaén (Barcelona, 1983) es <b>diseñador gráfico e ilustrador</b>. Ha trabajado para periódicos, revistas, editoriales y campañas de todo el mundo. Él mismo dice que se siente más un <b>traductor</b>: convierte ideas complejas en imágenes sencillas.</p>
        <ul class="cual cual5">
          <li><b>Síntesis</b><span>Una sola idea por imagen. Nada sobra.</span></li>
          <li><b>Objetos cotidianos</b><span>Usa cosas que todos conocemos: un lápiz, una cerilla, una llave.</span></li>
          <li><b>Doble sentido</b><span>Une o transforma objetos para que digan algo nuevo.</span></li>
          <li><b>Humor e ironía</b><span>Primero sonríes; después piensas.</span></li>
          <li><b>Pocos medios</b><span>Fondos lisos, color plano, poco texto y mucho espacio vacío.</span></li>
        </ul>
        <p class="tip">Mira su trabajo en su web (pestaña <b>Recursos</b>). Aquí no copiamos sus imágenes: tienen autor y derechos.</p>`],
      metafora: ['La metáfora visual', h => `
        <p class="def">Una <b>metáfora visual</b> une dos cosas que no tienen nada que ver para que, juntas, cuenten una <b>idea nueva</b>. Es como una metáfora de un poema, pero con imágenes.</p>
        ${h.fig('metafora')}
        <ul class="cards3">
          <li><b>Fusión</b><span>Dos objetos se convierten en uno (un candado con forma de pájaro).</span></li>
          <li><b>Sustitución</b><span>Un objeto ocupa el lugar de otro (una cerilla en vez de una vela).</span></li>
          <li><b>Transformación</b><span>Un objeto cambia poco a poco hasta ser otro.</span></li>
        </ul>
                ${h.fig('fabrica')}`],
      analizar: ['Cómo analizar un cartel', h => `
        <ol class="pasos3">
          <li><b>¿Qué veo?</b>Objetos, colores, texto. Solo lo que se ve, sin interpretar.</li>
          <li><b>¿Qué se une o se transforma?</b>Busca los dos objetos y cómo se combinan.</li>
          <li><b>¿Qué significa?</b>¿Qué idea nueva cuentan juntos? ¿A quién va dirigido?</li>
        </ol>
        <ul class="cards3 c2"><li><b>4 · ¿Qué recurso usa?</b><span>Metáfora visual, ironía, síntesis, contraste, juego de palabras…</span></li>
        <li><b>Y además…</b><span>¿Para qué sirve (informar, persuadir, concienciar)? ¿Qué tipo de diseño es (cartel, portada, ilustración de prensa)?</span></li></ul>
        ${h.cuaderno('haz una ficha con estas preguntas para cada cartel que analices.')}`],
      forma: ['Forma y geometría en el cartel', h => `
        <p class="def">La <b>forma</b> es lo primero que reconocemos. En el diseño gráfico se trabaja con <b>formas simples</b> (círculo, cuadrado, triángulo, silueta) porque se leen más rápido.</p>
        ${h.fig('cartel')}
        <ul class="cards3">
          <li><b>Silueta</b><span>Si el objeto se reconoce solo por su contorno, funciona.</span></li>
          <li><b>Retícula</b><span>Divide el formato en partes iguales para colocar cada elemento con orden.</span></li>
          <li><b>Simetría</b><span>Da calma y equilibrio. La asimetría da movimiento y tensión.</span></li>
        </ul>`],
      color: ['El color con intención', h => `
        <ul class="cual cual3">
          <li><b>Pocos colores</b><span>Dos o tres colores y un neutro. Más colores, más ruido.</span></li>
          <li><b>Color simbólico</b><span>El morado se asocia al feminismo y a las campañas del 25N; el blanco, a la paz.</span></li>
          <li><b>Contraste</b><span>Claro sobre oscuro o al revés. Sin contraste no hay mensaje.</span></li>
        </ul>
                ${h.fig('contraste')}`],
      composicion: ['La composición', h => `
        <ul class="cards3">
          <li><b>Jerarquía</b><span>Decide qué se ve primero, segundo y tercero: imagen, mensaje, datos.</span></li>
          <li><b>Peso visual</b><span>Lo grande, lo oscuro y lo que contrasta pesa más. Equilibra los pesos.</span></li>
          <li><b>Espacio vacío</b><span>No llenes todo. El vacío hace que la idea destaque.</span></li>
        </ul>
        <p class="tip"><b>Prueba de los tres segundos:</b> enseña tu boceto tres segundos a alguien. Si no sabe qué dice, simplifica.</p>`],
      proceso: ['El proceso de creación', h => `
        ${h.fig('proceso')}
        <ul class="cual cual3">
          <li><b>Objetivo y bases</b><span>Lee las bases del concurso: formato, si hay texto obligatorio, plazo. Escribe el objetivo en una frase.</span></li>
          <li><b>Ideas y bocetos</b><span>Muchas ideas pequeñas y rápidas (miniaturas). La primera idea casi nunca es la mejor.</span></li>
          <li><b>Arte final</b><span>Solo cuando la idea funciona, pasas al formato definitivo.</span></li>
        </ul>`],
      tecnicas: ['Técnicas mixtas en el cartel', h => `
        <p class="def">Las <b>técnicas mixtas</b> combinan varias técnicas en una misma obra. En el diseño se usan mucho porque cada técnica aporta algo distinto.</p>
        <ul class="cual cual5">
          <li><b>Collage</b><span>Papeles y recortes de revistas: texturas y fotos sin dibujar.</span></li>
          <li><b>Témpera</b><span>Fondos y manchas planas de color.</span></li>
          <li><b>Rotulador</b><span>Contornos limpios y letras.</span></li>
          <li><b>Lápices de colores</b><span>Detalles, sombras y degradados.</span></li>
          <li><b>Tinta</b><span>Línea negra y contraste fuerte.</span></li>
        </ul>
        <p class="tip"><b>Elige con intención:</b> no se trata de usar muchas técnicas, sino de que cada una tenga una función.</p>`],
      presentar: ['Presentar y evaluar', h => `
        <p>Al terminar presentarás tu cartel a la clase en <b>un minuto</b>:</p>
        <ul class="cards3">
          <li><b>La idea</b><span>¿Qué quieres decir? ¿Qué objetos has unido?</span></li>
          <li><b>Cómo lo hiciste</b><span>Técnicas, colores y composición.</span></li>
          <li><b>Qué aprendiste</b><span>Una dificultad y cómo la resolviste.</span></li>
        </ul>
        <p>Después harás tu <b>autoevaluación</b> y valorarás con respeto el cartel de un compañero: una cosa que funciona y un consejo.</p>`]
    },
    mision: {
      titulo: 'Cartel 25N: mirar como Javier Jaén',
      reto: 'El <b>25 de noviembre</b> es el Día Internacional de la Eliminación de la Violencia contra la Mujer. El centro convoca un <b>concurso de carteles</b> y tú vas a presentar el tuyo. Antes aprenderás a mirar como <b>Javier Jaén</b>, un diseñador que cuenta ideas enormes con dos objetos y casi sin palabras.',
      fasesT: 'Cómo se juega',
      fases: [['Mira', 'Analiza cómo construye Javier Jaén el mensaje visual.'], ['Imagina', 'Convierte palabras en objetos y objetos en metáforas.'], ['Diseña', 'Crea tu cartel con técnicas mixtas.'], ['Presenta', 'Explica tu cartel y valora el proceso.']],
      entregasT: 'Qué tienes que entregar',
      entregas: ['El <b>cuaderno de artista</b> con el análisis de los carteles y el desarrollo de ideas.', 'El <b>cartel final</b> para el concurso del centro.', 'La <b>presentación</b> en clase y la <b>autoevaluación</b>.'],
      pista: 'Una buena idea se entiende sin explicarla. Si tienes que contarla, simplifica.'
    },
    act: {
      intro: 'Tres actividades individuales que van de mirar a crear. Cada una tiene una herramienta para que veas cómo vas antes de la nota (no pone nota).',
      acts: [
        ['¿Cómo construye Jaén el mensaje visual?', 'Analizar', {
          cuaderno: true,
          obj: 'Analizar cómo construye Javier Jaén sus mensajes visuales y valorar el papel del diseño social.',
          pasos: [
            'Entra en la web de Javier Jaén (pestaña <b>Recursos</b>) y elige <b>tres</b> carteles o ilustraciones que te llamen la atención.',
            ['Para cada uno, haz una ficha en el cuaderno con las preguntas del <b>día 3</b>:', ['¿Qué veo? (objetos, colores, texto)', '¿Qué objetos se unen o se transforman?', '¿Qué significa? ¿A quién va dirigido?', '¿Qué recurso usa? (metáfora visual, ironía, síntesis…)']],
            'Dibuja un <b>esquema rápido</b> de cada uno: no hace falta copiarlo, solo la idea.',
            'Indica su <b>función</b> (informar, persuadir, concienciar) y el <b>tipo de diseño</b> (cartel, portada, ilustración de prensa…).',
            'Termina con tu <b>opinión</b>: ¿puede un buen diseño ayudar a cambiar las cosas? Escribe al menos tres líneas y razónalo.'
          ],
          donde: 'En el cuaderno de artista.',
          entrega: 'Las fichas en el cuaderno, que revisa el profesor.'
        }, '<div class="fw" data-fw="cotejo"></div>'],
        ['Ideas para el cartel del 25N', 'Imaginar', {
          cuaderno: true,
          obj: 'Generar ideas y bocetos de metáforas visuales para el cartel y elegir la técnica según la intención.',
          pasos: [
            'Lee las <b>bases del concurso</b> del centro y escribe el objetivo de tu cartel en una frase.',
            '<b>Lluvia de palabras:</b> escribe 10 palabras relacionadas con el 25N y el respeto (igualdad, libertad, voz…).',
            '<b>De palabras a objetos:</b> al lado de cada palabra, dibuja un objeto que la represente.',
            '<b>Une objetos:</b> haz al menos <b>6 miniaturas</b> (5 × 7 cm) que combinen dos objetos en una metáfora visual. Si te atascas, usa la Fábrica de metáforas.',
            'Rodea la mejor y explica en dos líneas por qué la eliges (pásale la prueba de los tres segundos).',
            '<b>Prueba técnicas</b> en un trozo de papel y decide cuáles usarás y para qué (por ejemplo, collage para el fondo y rotulador para el contorno).'
          ],
          donde: 'En el cuaderno de artista.',
          entrega: 'Las páginas de ideas en el cuaderno, que revisa el profesor.'
        }, '<div class="fw" data-fw="escala"></div>'],
        ['Diseño final', 'Crear y presentar', {
          cuaderno: false,
          obj: 'Crear el cartel del 25N con técnicas mixtas, adaptado a las bases y al público, y presentarlo.',
          pasos: [
            'Pasa tu idea al <b>formato</b> que piden las bases del concurso.',
            'Construye la <b>composición</b>: una imagen protagonista, espacio vacío y un texto corto y legible.',
            'Aplica <b>técnicas mixtas</b> con intención (collage, témpera, rotulador, lápices de colores…).',
            'Comprueba el <b>contraste</b> con el probador del día 4: el mensaje tiene que leerse de lejos.',
            'Revisa el <b>acabado</b>: bordes limpios, nada despegado, sin manchas.',
            '<b>Presenta</b> tu cartel a la clase en un minuto: qué quieres decir, qué objetos has unido y qué técnicas has usado.',
            'Haz tu <b>autoevaluación</b> y valora con respeto el cartel de un compañero.'
          ],
          donde: 'En el formato y soporte que indiquen las bases del concurso (no en el cuaderno).',
          entrega: 'El cartel, para el concurso del centro. La autoevaluación, en el formulario de Classroom.'
        }, '<div class="fw" data-fw="diana"></div>']
      ],
      cuadSi: '📒 Se realiza en el cuaderno de artista', cuadNo: 'No se realiza en el cuaderno de artista',
      cotejoT: 'Lista de cotejo: ¿cómo vas?',
      cotejoP: 'Marca lo que tienes hecho. Las marcas se guardan solo en este dispositivo.',
      grupos: [
        ['Análisis', ['Tengo tres fichas con las cuatro preguntas.', 'He indicado la función y el tipo de diseño.', 'He escrito mi opinión razonada.']],
        ['Ideas', ['Tengo 10 palabras convertidas en objetos.', 'Tengo al menos 6 miniaturas.', 'He elegido una idea y las técnicas.']],
        ['Diseño final', ['Mi cartel cumple las bases.', 'Se lee de lejos.', 'He presentado y me he autoevaluado.']]
      ],
      progreso: (n, t) => `Llevas ${n} de ${t}`, borrar: 'Borrar mis marcas', confirmar: '¿Seguro? Pulsa otra vez para borrar.'
    },
    rub: {
      intro: 'Así se evalúa esta unidad. Cada indicador se puntúa de 1 a 10. La nota de cada criterio es la media de sus indicadores. La lista de cotejo, la escala y la diana sirven para orientarte durante el trabajo; la nota sale de esta rúbrica.',
      criteriosT: 'Criterios de evaluación',
      criterios: [
        ['2.2', 'Elaborar producciones gráfico-plásticas de forma creativa, determinando las intenciones expresivas y seleccionando con corrección las herramientas, medios, soportes y lenguajes más adecuados de entre los que conforman el repertorio personal de recursos.'],
        ['3.1', 'Participar, con iniciativa, confianza y creatividad, en la exploración de diferentes medios, técnicas y formatos audiovisuales, decodificando sus lenguajes, identificando las herramientas y distinguiendo sus fines.'],
        ['4.1', 'Crear un producto artístico, diseñando las fases del proceso y seleccionando las técnicas y herramientas más adecuadas para conseguir un resultado adaptado a una intención y a un público determinados.'],
        ['4.2', 'Exponer el resultado final de la creación de un producto artístico, individual o grupal, poniendo en común y valorando críticamente el desarrollo de su elaboración, las dificultades encontradas, los procesos realizados y los logros alcanzados.'],
        ['4.3', 'Identificar oportunidades relacionadas con el ámbito artístico, comprendiendo su valor añadido y expresando la opinión personal de forma razonada y respetuosa.']
      ],
      niveles: ['Insuficiente (1–4)', 'Suficiente (5)', 'Bien (6)', 'Notable (7–8)', 'Sobresaliente (9–10)'],
      criterio: 'Criterio',
      bloques: [
        ['Actividad 1. ¿Cómo construye Jaén el mensaje visual?', [
          ['IL 3.1.1', 'Decodifica el mensaje', '3.1', 'Describe lo que se ve, identifica los objetos que se unen y explica el significado.', ['No analiza los carteles.', 'Describe lo que ve sin interpretar.', 'Identifica los objetos y da un significado sencillo.', 'Explica con claridad cómo se construye el mensaje en los tres carteles.', 'Análisis profundo y original; descubre dobles sentidos.']],
          ['IL 3.1.2', 'Recursos y función', '3.1', 'Identifica los recursos (metáfora visual, ironía, síntesis…) y la función del cartel.', ['No los identifica.', 'Nombra un recurso sin explicarlo.', 'Identifica recursos y función con algún error.', 'Identifica y explica recursos y función.', 'Relaciona recursos, función y público con vocabulario específico.']],
          ['IL 3.1.3', 'Campos del diseño', '3.1', 'Sitúa cada trabajo en su campo y tipo de diseño.', ['No lo sitúa.', 'Lo sitúa en uno solo.', 'Sitúa los tres con algún error.', 'Sitúa los tres correctamente.', 'Los sitúa y explica qué hace un diseñador en ese campo.']],
          ['IL 4.3.1', 'Valor del diseño', '4.3', 'Expresa una opinión razonada y respetuosa sobre el valor del diseño para concienciar.', ['No da su opinión.', 'Opinión de una frase sin razones.', 'Opinión con una razón.', 'Opinión razonada con ejemplos.', 'Opinión madura, argumentada y respetuosa con otras ideas.']]]],
        ['Actividad 2. Ideas para el cartel del 25N', [
          ['IL 4.1.1', 'Proceso y bocetos', '4.1', 'Sigue el proceso: objetivo, palabras, objetos, miniaturas y elección justificada.', ['Sin bocetos.', 'Menos de tres miniaturas.', 'Seis miniaturas poco variadas.', 'Seis miniaturas variadas y elección justificada.', 'Proceso rico y creativo; las ideas evolucionan.']],
          ['IL 2.2.1', 'Técnica e intención', '2.2', 'Prueba técnicas y elige las más adecuadas a lo que quiere comunicar.', ['No prueba técnicas.', 'Prueba una sin elegir.', 'Elige técnicas sin explicar.', 'Elige y explica para qué sirve cada técnica.', 'Selección muy acertada y razonada.']]]],
        ['Actividad 3. Diseño final', [
          ['IL 4.1.2', 'Forma y composición', '4.1', 'Composición clara: imagen protagonista, jerarquía y espacio vacío.', ['Composición confusa.', 'Demasiados elementos.', 'Ordenada, con alguna distracción.', 'Clara, con jerarquía y espacio vacío.', 'Muy eficaz: se entiende en tres segundos.']],
          ['IL 4.1.3', 'Color y legibilidad', '4.1', 'Usa el color con intención y buen contraste; el texto se lee de lejos.', ['No se lee.', 'Contraste pobre.', 'Se lee de cerca.', 'Buen contraste y color con intención.', 'Color expresivo y legibilidad excelente.']],
          ['IL 4.1.4', 'Bases y público', '4.1', 'El cartel cumple las bases del concurso y se adapta al público del centro.', ['No cumple las bases.', 'Cumple solo en parte.', 'Cumple las bases.', 'Cumple las bases y piensa en el público.', 'Mensaje respetuoso y muy adecuado al público.']],
          ['IL 2.2.2', 'Técnicas mixtas y acabado', '2.2', 'Combina técnicas con intención y cuida el acabado.', ['Sin terminar.', 'Una sola técnica o acabado descuidado.', 'Dos técnicas con algún fallo de acabado.', 'Técnicas combinadas con intención y buen acabado.', 'Dominio de las técnicas y acabado impecable.']],
          ['IL 4.2.1', 'Presentación', '4.2', 'Expone su cartel: idea, proceso, dificultades y logros.', ['No lo presenta.', 'Lo presenta sin explicar.', 'Explica la idea o el proceso.', 'Explica idea, proceso y una dificultad.', 'Exposición clara y completa con vocabulario de la unidad.']],
          ['IL 4.2.2', 'Autoevaluación', '4.2', 'Valora críticamente su trabajo y el de un compañero con respeto.', ['No se autoevalúa.', 'Solo pone una nota.', 'Señala algo bueno o malo.', 'Valora logros y dificultades.', 'Valoración crítica, argumentada y respetuosa.']]]]
      ]
    },
    form: {
      aviso: 'Evaluación formativa: no pone nota. Tu profesor te indica en clase cómo vas y tú lo marcas aquí. Se guarda solo en este dispositivo.',
      borrar: 'Borrar', confirmar: '¿Seguro? Pulsa otra vez.',
      cotejo: { titulo: 'Lista de cotejo del análisis · actividad 1', items: [
        ['IL 3.1.1', 'En cada ficha describo lo que veo antes de interpretar.'],
        ['IL 3.1.1', 'Identifico qué objetos se unen o se transforman.'],
        ['IL 3.1.1', 'Explico qué significa y a quién va dirigido.'],
        ['IL 3.1.2', 'Nombro el recurso y la función de cada cartel.'],
        ['IL 3.1.3', 'Indico el tipo de diseño de cada trabajo.'],
        ['IL 4.3.1', 'Mi opinión tiene razones y ejemplos.']] },
      escala: { titulo: 'Escala de valoración de las ideas · actividad 2', niveles: ['Inicial', 'En proceso', 'Conseguido', 'Destacado'], items: [
        ['IL 4.1.1', 'He escrito el objetivo del cartel según las bases.'],
        ['IL 4.1.1', 'Tengo 10 palabras convertidas en objetos.'],
        ['IL 4.1.1', 'Mis miniaturas combinan objetos de formas distintas.'],
        ['IL 4.1.1', 'He elegido la mejor idea y sé explicar por qué.'],
        ['IL 2.2.1', 'He probado técnicas y sé para qué usaré cada una.']] },
      diana: { titulo: 'Diana del cartel · actividad 3', intro: 'Cada eje es un aspecto del cartel. Pulsa el anillo en el que estás: cuanto más hacia fuera, mejor. Usa la 1.ª revisión a mitad del trabajo y la 2.ª al final.', niveles: ['Inicial', 'En proceso', 'Conseguido', 'Destacado'],
        ejes: [['Composición', 'IL 4.1.2'], ['Color y contraste', 'IL 4.1.3'], ['Bases y público', 'IL 4.1.4'], ['Técnicas y acabado', 'IL 2.2.2'], ['Presentación', 'IL 4.2.1']], rondas: ['1.ª revisión', '2.ª revisión'] }
    },
    fab: {
      titulo: 'Fábrica de metáforas', a: 'Objeto A', b: 'Objeto B', azar: 'Al azar',
      pregunta: '¿Qué idea nueva cuentan juntos? Escribe tres mensajes posibles en tu cuaderno.',
      pistas: ['Fusiona: ¿y si uno tuviera la forma del otro?', 'Sustituye: ¿y si uno ocupara el lugar del otro?', 'Transforma: ¿y si uno se fuera convirtiendo en el otro?'],
      obj: { jaula: 'jaula', pajaro: 'pájaro', llave: 'llave', candado: 'candado', corazon: 'corazón', mano: 'mano', megafono: 'megáfono', flor: 'flor', reloj: 'reloj', bombilla: 'bombilla', ojo: 'ojo', paraguas: 'paraguas' }
    },
    con: {
      titulo: 'Probador de contraste', fondo: 'Color del fondo', texto: 'Color del texto', lejos: 'Ver de lejos',
      muestra: 'TU MENSAJE', sub: 'Cartel 25N · IES',
      ratio: r => `Contraste: ${r} : 1`,
      v: ['No se lee: cambia uno de los dos colores.', 'Solo vale para títulos muy grandes.', 'Se lee bien.', '¡Excelente! Se lee incluso de lejos.']
    }
  };

  /* ---------- fábrica de metáforas ---------- */
  const ICO = {
    jaula: '<path d="M25 85 V40 a25 25 0 0 1 50 0 V85 Z M35 85 V30 M45 85 V22 M55 85 V22 M65 85 V30 M20 85 H80 M50 15 v-6" fill="none"/>',
    pajaro: '<path d="M20 60 q20 -30 50 -16 q-12 4 -16 12 q12 2 18 12 q-30 10 -52 -8z" /><path d="M70 46 l12 -3 l-9 8z"/>',
    llave: '<circle cx="30" cy="50" r="14" fill="none"/><path d="M44 50 H86 M74 50 v12 M82 50 v9" fill="none"/>',
    candado: '<path d="M35 46 v-12 a15 15 0 0 1 30 0 v12" fill="none"/><rect x="26" y="46" width="48" height="38" rx="5"/>',
    corazon: '<path d="M50 84 L20 52 a16 16 0 0 1 30 -18 a16 16 0 0 1 30 18 Z"/>',
    mano: '<path d="M38 86 V48 M38 52 V22 a5 5 0 0 1 10 0 V48 M48 46 V18 a5 5 0 0 1 10 0 V48 M58 48 V24 a5 5 0 0 1 10 0 V56 q0 30 -30 30 M38 60 l-12 -10 a5 5 0 0 0 -7 7 l19 22" fill="none"/>',
    megafono: '<path d="M22 44 h14 l34 -18 v48 l-34 -18 h-14z"/><path d="M34 62 l6 18 h8 l-4 -16" fill="none"/>',
    flor: '<circle cx="50" cy="36" r="9"/><circle cx="50" cy="20" r="9" fill="none"/><circle cx="64" cy="34" r="9" fill="none"/><circle cx="36" cy="34" r="9" fill="none"/><circle cx="50" cy="50" r="9" fill="none"/><path d="M50 59 V88 M50 76 q-14 -8 -18 -2" fill="none"/>',
    reloj: '<circle cx="50" cy="50" r="32" fill="none"/><path d="M50 30 V50 L64 58" fill="none"/>',
    bombilla: '<path d="M38 64 q-14 -12 -14 -28 a26 26 0 0 1 52 0 q0 16 -14 28 z" fill="none"/><path d="M40 70 h20 M42 78 h16 M46 86 h8" fill="none"/>',
    ojo: '<path d="M14 50 q36 -36 72 0 q-36 36 -72 0z" fill="none"/><circle cx="50" cy="50" r="11"/>',
    paraguas: '<path d="M16 48 a34 30 0 0 1 68 0 q-8 -6 -17 0 q-8 -6 -17 0 q-8 -6 -17 0 q-9 -6 -17 0z"/><path d="M50 48 V80 a7 7 0 0 1 -14 0" fill="none"/>'
  };
  function montarFabrica(box) {
    const F = T('fab'), K = Object.keys(ICO);
    let a = 'candado', b = 'pajaro', pista = 0;
    const ico = (k, col, tr = '') => `<g transform="${tr}" fill="${col}" stroke="${col}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${ICO[k]}</g>`;
    function pintar() {
      box.innerHTML = `<div class="mix-head"><b>${F.titulo}</b><button type="button" class="mix-go" data-azar>${F.azar}</button></div>
        <div class="p1-sel">${[['a', F.a, a], ['b', F.b, b]].map(([n, t, v]) => `<label><span>${t}</span><select data-s="${n}">${K.map(k => `<option value="${k}" ${k === v ? 'selected' : ''}>${F.obj[k]}</option>`).join('')}</select></label>`).join('')}</div>
        <svg viewBox="0 0 640 170" class="p1-fsvg" role="img" aria-label="${F.obj[a]} + ${F.obj[b]}">
          <rect x="10" y="10" width="150" height="150" fill="#17151c" stroke="#5c5866"/>${ico(a, '#f3efe6', 'translate(35 35)')}
          <text x="190" y="98" class="p1-op">+</text>
          <rect x="230" y="10" width="150" height="150" fill="#17151c" stroke="#5c5866"/>${ico(b, '#5ad1ff', 'translate(255 35)')}
          <text x="410" y="98" class="p1-op">=</text>
          <rect x="450" y="10" width="180" height="150" fill="#17151c" stroke="var(--c)" stroke-width="3"/>
          <g opacity=".95">${ico(a, '#f3efe6', 'translate(470 35)')}</g><g style="mix-blend-mode:screen">${ico(b, '#5ad1ff', 'translate(510 35)')}</g>
          <text x="612" y="40" class="p1-op p1-q">?</text>
        </svg>
        <p class="mix-p"><b>${F.pregunta}</b></p><p class="mix-p">💡 ${F.pistas[pista]}</p>`;
      box.querySelectorAll('[data-s]').forEach(s => s.onchange = () => { if (s.dataset.s === 'a') a = s.value; else b = s.value; pista = (pista + 1) % 3; sfx('burbuja'); pintar(); });
      box.querySelector('[data-azar]').onclick = () => { a = K[Math.floor(Math.random() * K.length)]; do { b = K[Math.floor(Math.random() * K.length)]; } while (b === a); pista = (pista + 1) % 3; sfx('laser'); pintar(); };
    }
    pintar();
  }

  /* ---------- probador de contraste (cálculo WCAG) ---------- */
  const PAL = ['#ffffff', '#f3efe6', '#ffd400', '#ff9f1c', '#e6007e', '#d9161e', '#6b2c91', '#3a1d5c', '#0057b8', '#1f9e3a', '#7a7a7a', '#111111'];
  const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4)); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  const ratio = (x, y) => { const [a, b] = [lum(x), lum(y)].sort((p, q) => q - p); return (a + .05) / (b + .05); };
  function montarContraste(box) {
    const C = T('con'); let f = '#6b2c91', t = '#ffffff', lejos = false;
    function pintar() {
      const r = ratio(f, t), n = r >= 7 ? 3 : r >= 4.5 ? 2 : r >= 3 ? 1 : 0;
      box.innerHTML = `<div class="mix-head"><b>${C.titulo}</b><label class="p1-lej"><input type="checkbox" ${lejos ? 'checked' : ''}> ${C.lejos}</label></div>
        <div class="p1-cgrid"><div>${[['f', C.fondo, f], ['t', C.texto, t]].map(([k, tt, v]) => `<p class="mix-p"><b>${tt}</b></p><div class="p1-pal" role="group" aria-label="${tt}">${PAL.map(c => `<button type="button" data-${k}="${c}" class="${c === v ? 'on' : ''}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div>`).join('')}</div>
        <div class="p1-prev${lejos ? ' lejos' : ''}" style="background:${f};color:${t}"><svg viewBox="0 0 100 100" class="p1-pi"><g fill="${t}" stroke="${t}" stroke-width="4" stroke-linejoin="round">${ICO.megafono}</g></svg><b>${C.muestra}</b><small>${C.sub}</small></div></div>
        <p class="mix-pt"><b>${C.ratio(r.toFixed(1))}</b> · <span class="p1-v p1-v${n}">${C.v[n]}</span></p>`;
      box.querySelectorAll('[data-f]').forEach(bt => bt.onclick = () => { f = bt.dataset.f; sfx('burbuja'); pintar(); });
      box.querySelectorAll('[data-t]').forEach(bt => bt.onclick = () => { t = bt.dataset.t; sfx('burbuja'); pintar(); });
      box.querySelector('.p1-lej input').onchange = e => { lejos = e.target.checked; sfx('laser'); pintar(); };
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
    bar();
    box.appendChild(borrarBtn(F, () => { guardar('cotejo', {}); montarCotejo(box); }));
  }
  function montarEscala(box) {
    const F = T('form'), D = F.escala, v = leer('escala', {});
    box.innerHTML = `<h4>${D.titulo}</h4><p class="fw-aviso">${F.aviso}</p>
      <table class="fw-t fw-esc"><thead><tr><th>IL</th><th></th>${D.niveles.map(n => `<th>${n}</th>`).join('')}</tr></thead><tbody>
      ${D.items.map(([il, txt], j0) => `<tr><td><b>${il}</b></td><td>${txt}</td>${D.niveles.map((n, j) => `<td><input type="radio" name="p1esc-${j0}" aria-label="${il} · ${n}" value="${j}" ${v[j0] === j ? 'checked' : ''}></td>`).join('')}</tr>`).join('')}
      </tbody></table><div class="fw-bar"><span></span><i><b></b></i></div>`;
    const bar = () => { const s = leer('escala', {}), n = D.items.length; const pts = D.items.reduce((a, it, j) => a + (s[j] != null ? s[j] + 1 : 0), 0); box.querySelector('.fw-bar span').textContent = `${Math.round(pts / (n * 4) * 100)} %`; box.querySelector('.fw-bar b').style.width = (pts / (n * 4) * 100) + '%'; };
    box.querySelectorAll('input').forEach(i => i.onchange = () => { const s = leer('escala', {}); s[i.name.split('-')[1]] = +i.value; guardar('escala', s); sfx('coin'); bar(); });
    bar();
    box.appendChild(borrarBtn(F, () => { guardar('escala', {}); montarEscala(box); }));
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
    root.querySelectorAll('[data-meta]').forEach(montarFabrica);
    root.querySelectorAll('[data-contraste]').forEach(montarContraste);
    root.querySelectorAll('[data-fw="cotejo"]').forEach(montarCotejo);
    root.querySelectorAll('[data-fw="escala"]').forEach(montarEscala);
    root.querySelectorAll('[data-fw="diana"]').forEach(montarDiana);
  }

  if (!document.getElementById('css-pepa2n1')) {
    const st = document.createElement('style'); st.id = 'css-pepa2n1';
    st.textContent = `
.fig-p1,.p1-fsvg,.p1-prev{direction:ltr}
.fig-p1 text{font-family:var(--body);fill:#f3efe6}
.fig-p1 .p1-t{font-family:var(--marker);font-size:18px;fill:#f3efe6}.fig-p1 .p1-c{fill:var(--c)}
.p1-op{font-family:var(--marker);font-size:44px;fill:#d6ff3a}.p1-q{fill:var(--c);font-size:36px}
.fig-p1 .p1-n{font-family:var(--pixel);font-size:13px;fill:#ff2d6f}
.fig-p1 .p1-s{font-size:12px;fill:#f3efe6}
.fig-p1 .p1-k text{font-size:15px}.fig-p1 .p1-n2{font-family:var(--pixel);font-size:13px;fill:#ff2d6f}
.p1-sel{display:flex;gap:14px;flex-wrap:wrap;margin:8px 0}
.p1-sel label{display:grid;gap:4px;font-size:14px}
.p1-sel select{font:inherit;padding:6px 8px;background:#1f1c25;color:#f3efe6;border:2px solid #5c5866}
.p1-fsvg{width:100%;display:block;margin:6px 0}
.p1-cgrid{display:grid;grid-template-columns:1fr 240px;gap:18px;align-items:start}
@media (max-width:640px){.p1-cgrid{grid-template-columns:1fr}}
.p1-pal{display:grid;grid-template-columns:repeat(6,34px);gap:6px;margin-bottom:10px}
.p1-pal button{width:34px;height:34px;border:2px solid #5c5866;cursor:pointer;padding:0}
.p1-pal button.on{outline:3px solid var(--fluor);outline-offset:2px}
.p1-prev{aspect-ratio:3/4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;border:2px solid #5c5866;transition:filter .3s,transform .3s}
.p1-prev b{font-family:var(--marker);font-size:30px;letter-spacing:.02em}
.p1-prev small{font-size:12px}
.p1-pi{width:70px;height:70px}
.p1-prev.lejos{filter:blur(2.2px);transform:scale(.55)}
.p1-lej{font-size:14px;display:flex;gap:6px;align-items:center;cursor:pointer}
.p1-v0{color:#ff7a7a}.p1-v1{color:#ffb347}.p1-v2{color:#d6ff3a}.p1-v3{color:#3ddc84}
@media (prefers-reduced-motion:reduce){.p1-prev{transition:none}}
`;
    document.head.appendChild(st);
  }

  NIVEL.crear({
    id: 'pepa2-n1', ns: NS, color: 'var(--fluor)', ES,
    DIAS: [
      [['disenar', 'inclusivo'], [0]],
      [['cartel', 'recursos', 'social'], [0]],
      [['jaen', 'metafora', 'analizar'], [0, 1]],
      [['forma', 'color', 'composicion'], [1, 2]],
      [['proceso', 'tecnicas', 'presentar'], [1, 2]]
    ],
    SABER: {
      disenar: ['PEPA.2.B.5'], inclusivo: ['PEPA.2.B.5'],
      cartel: ['PEPA.2.B.6'], recursos: ['PEPA.2.B.6'], social: ['PEPA.2.B.6'],
      jaen: ['PEPA.2.A.7', 'PEPA.2.B.5'], metafora: ['PEPA.2.B.6'], analizar: ['PEPA.2.B.6'],
      forma: ['PEPA.2.B.2'], color: ['PEPA.2.B.4'], composicion: ['PEPA.2.B.4'],
      proceso: ['PEPA.2.B.1'], tecnicas: ['PEPA.2.A.7'], presentar: ['PEPA.2.B.1']
    },
    VIDEOS: {
      cartel: [
        ['El cartel: tipos, elementos y características', 'YqNb_7-S9i0', '', 'Rocio Carreon'],
        ['Composición gráfica publicitaria', 'xyu4en28TgA', '', 'MASS MEDIA WISE Comunicación Estratégica']
      ],
      jaen: [
        ['Entrevista a Javier Jaén: diseños que te hacen reír y pensar', '5lUwHrIzDmo', '', 'autoenfoque'],
        ['Busca la manera de contarlo · Javier Jaén', '79x9sffOzuk', '', 'Idep Barcelona']
      ],
      metafora: [
        ['Cómo usar metáforas visuales: 7 formas', '_0L0Y9E_ZZk', '', 'mariana costa sandía']
      ],
      color: [
        ['Psicología del color en diseño gráfico', 'X8kbrAzV6BM', '', 'Marco Creativo']
      ]
    },
    ACT_IL: [['IL 3.1.1', 'IL 3.1.2', 'IL 3.1.3', 'IL 4.3.1'], ['IL 4.1.1', 'IL 2.2.1'], ['IL 4.1.2', 'IL 4.1.3', 'IL 4.1.4', 'IL 2.2.2', 'IL 4.2.1', 'IL 4.2.2']],
    figs: { metafora: figMetafora, cartel: figCartel, proceso: figProceso, fabrica: figFabrica, contraste: figContraste },
    init
  });
})();
