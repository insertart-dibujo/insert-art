/* INSERT ART · PEPA 2 · Niveau 01 · Affiche 25N : regarder comme Javier Jaén · FRANÇAIS */
(function () {
  window.PEPA2N1 = window.PEPA2N1 || {};
  window.PEPA2N1.fr = {
    t: {
      'Metáfora visual: objeto A más objeto B igual a una idea nueva': 'Métaphore visuelle : objet A plus objet B égale une idée nouvelle',
      'Objeto A': 'Objet A', 'Objeto B': 'Objet B', '¿Idea nueva?': 'Idée nouvelle ?',
      'Esquema de un cartel: retícula, jerarquía y espacio vacío': 'Schéma d’une affiche : grille, hiérarchie et espace vide',
      'Retícula: líneas invisibles que ordenan': 'Grille : des lignes invisibles qui ordonnent',
      'Imagen protagonista: lo primero que se ve': 'Image principale : ce qu’on voit en premier',
      'Mensaje corto, grande y legible': 'Message court, grand et lisible',
      'Datos: quién, cuándo, dónde': 'Infos : qui, quand, où',
      'Espacio vacío: deja respirar la idea': 'Espace vide : laisse respirer l’idée',
      'Fases del proceso de creación de un cartel': 'Étapes du processus de création d’une affiche',
      'Objetivo': 'Objectif', 'Información': 'Recherche', 'Ideas': 'Idées', 'Bocetos': 'Croquis', 'Arte final': 'Version finale', 'Presentar y evaluar': 'Présenter, évaluer',
      'Si una fase no funciona, vuelve atrás: el proceso es de ida y vuelta.': 'Si une étape ne marche pas, reviens en arrière : le processus fait des allers-retours.',
      'Javier Jaén Studio': 'Javier Jaén Studio',
      'La web del diseñador: aquí puedes ver sus carteles, portadas e ilustraciones para elegir los que vas a analizar.': 'Le site du designer : tu y verras ses affiches, couvertures et illustrations pour choisir celles que tu vas analyser.',
      'Delegación del Gobierno contra la Violencia de Género': 'Délégation du gouvernement espagnol contre les violences de genre',
      'Información y recursos oficiales. Teléfono 016: gratuito, confidencial y 24 horas.': 'Informations et ressources officielles. Numéro 016 : gratuit, confidentiel, 24 h/24.',
      'WebAIM · Comprobador de contraste': 'WebAIM · Vérificateur de contraste',
      'Comprueba si dos colores se leen bien juntos, como hacen los diseñadores profesionales.': 'Vérifie si deux couleurs se lisent bien ensemble, comme le font les designers professionnels.'
    },
    ui: {
      indice: 'Sommaire', tocAria: 'Sommaire de la théorie', cuadernoLabel: 'Dans ton carnet d’artiste :', misionK: 'MISSION',
      diasIntro: 'La théorie est répartie sur <b>cinq jours</b>. Chaque jour se lit ou s’explique en classe en <b>15 minutes maximum</b> et te prépare à une activité. Les vidéos « Pour aller plus loin » sont pour la maison : elles ne font pas partie de ces 15 minutes.',
      diaK: 'JOUR', minutos: '15 min', prepara: 'Te prépare à', actK: 'Activité',
      dias: ['Qu’est-ce que le design ?', 'L’affiche et la publicité', 'Regarder comme Javier Jaén', 'Forme, couleur et composition', 'De la commande à l’affiche'],
      saberK: 'Savoir de base', verMas: 'Pour aller plus loin (à la maison)', abreYT: 'S’ouvre sur YouTube',
      subt: 'Les vidéos sont en espagnol. Sur YouTube, tu peux activer les sous-titres et les traduire automatiquement dans ta langue.',
      videosT: 'Vidéos de l’unité', videosP: 'Toutes les vidéos de la théorie, classées par jour. Elles s’ouvrent sur YouTube.',
      enlacesT: 'Regarder et apprendre',
      recIntro: '<b>Matériel :</b> carnet d’artiste, crayon, gomme, feutres, crayons de couleur, gouache, magazines à découper, ciseaux, colle et le support indiqué par le règlement du concours pour l’affiche finale.'
    },
    sec: {
      disenar: ['Qu’est-ce que le design ?', h => `
        <p class="def"><b>Faire du design</b>, c’est donner forme à quelque chose pour qu’il remplisse une fonction et communique une idée. Un design ne se fait pas « parce que c’est joli » : il se fait <b>pour quelqu’un</b> et <b>pour quelque chose</b>.</p>
        <ul class="cual cual5">
          <li><b>Design graphique</b><span>Affiches, logos, couvertures, panneaux, sites web. Il communique avec l’image et le texte.</span></li>
          <li><b>Design de produit</b><span>Les objets que nous utilisons : une chaise, une bouteille, un jouet.</span></li>
          <li><b>Design de mode</b><span>Vêtements, chaussures et accessoires.</span></li>
          <li><b>Design d’intérieur</b><span>Comment on organise et on vit les espaces.</span></li>
          <li><b>Scénographie</b><span>L’espace du théâtre, du cinéma ou d’un concert.</span></li>
        </ul>
        <p>Javier Jaén travaille surtout dans le <b>design graphique</b> : affiches, couvertures de livres et illustration pour la presse.</p>`],
      inclusivo: ['Concevoir pour tout le monde', h => `
        <p class="def">Le <b>design inclusif</b>, c’est penser dès le départ à des personnes différentes : quelqu’un qui voit mal, qui ne distingue pas certaines couleurs, qui lit lentement ou qui parle une autre langue.</p>
        <ul class="cards3">
          <li><b>Contraste</b><span>Texte foncé sur fond clair (ou l’inverse). Si deux couleurs ont la même clarté, le message disparaît.</span></li>
          <li><b>Lettres lisibles</b><span>Grandes, simples et peu de mots. Une affiche se lit en trois secondes et de loin.</span></li>
          <li><b>Message clair</b><span>Une image compréhensible sans texte aide ceux qui maîtrisent mal la langue.</span></li>
        </ul>
        <p class="tip">Tu le vérifieras avec le <b>Testeur de contraste</b> du jour 4.</p>`],
      cartel: ['L’affiche', h => `
        <p class="def">L’<b>affiche</b> est un message visuel pensé pour la rue : on la voit de loin, vite et au milieu de beaucoup d’autres images. Elle doit donc <b>attirer l’attention</b> et <b>se comprendre d’un coup d’œil</b>.</p>
        <ul class="cual cual3">
          <li><b>Informer</b><span>Elle donne une info : un concert, une date, un horaire.</span></li>
          <li><b>Persuader</b><span>Elle veut que tu fasses quelque chose : acheter, voter, participer.</span></li>
          <li><b>Sensibiliser</b><span>Elle veut que tu réfléchisses ou que tu changes d’attitude.</span></li>
        </ul>
        <h3 class="sub">Types de publicité</h3>
        <ul class="cards3">
          <li><b>Commerciale</b><span>Elle vend un produit ou une marque.</span></li>
          <li><b>Institutionnelle</b><span>Faite par un organisme public : une mairie, un ministère, un établissement scolaire.</span></li>
          <li><b>Sociale</b><span>Elle défend une cause : égalité, santé, environnement.</span></li>
        </ul>`],
      recursos: ['Les ressources de la publicité', h => `
        <ul class="cual cual3">
          <li><b>Ressources formelles</b><span>Ce qu’on voit : image, couleur, typographie et composition.</span></li>
          <li><b>Ressources linguistiques</b><span>Ce qu’on lit : slogan court, jeu de mots, questions, verbes qui interpellent (« Regarde », « Écoute »).</span></li>
          <li><b>Ressources persuasives</b><span>Ce qu’on ressent : surprise, émotion, humour, ironie, identification (« ça pourrait être moi »).</span></li>
        </ul>
        <p class="tip"><b>Image et texte s’entraident</b> : le texte ne doit pas répéter ce que dit déjà l’image ; il doit la compléter ou la retourner.</p>`],
      social: ['L’affiche du 25N', h => `
        <p class="def">Le <b>25 novembre</b> est la <b>Journée internationale pour l’élimination de la violence à l’égard des femmes</b>. Les campagnes de ce jour sont de la <b>publicité sociale et institutionnelle</b> : elles veulent sensibiliser, briser le silence et donner des informations utiles.</p>
        <ul class="cards3">
          <li><b>Respect</b><span>On parle de la violence sans la montrer : les images violentes n’aident personne. L’idée compte plus que le choc.</span></li>
          <li><b>Espoir</b><span>Beaucoup de campagnes montrent la sortie : la voix, l’aide, la liberté, le réseau de soutien.</span></li>
          <li><b>Info utile</b><span>Les campagnes indiquent souvent le numéro d’aide.</span></li>
        </ul>
        <p class="ojo"><b>016 :</b> numéro d’aide espagnol pour les violences faites aux femmes. Gratuit, confidentiel, ouvert 24 h/24, il ne laisse pas de trace sur la facture. Aussi sur WhatsApp (600 000 016). Si toi ou quelqu’un que tu connais a besoin d’aide, parles-en à un adulte de confiance ou à l’équipe de l’établissement.</p>`],
      jaen: ['Qui est Javier Jaén ?', h => `
        <p>Javier Jaén (Barcelone, 1983) est <b>graphiste et illustrateur</b>. Il a travaillé pour des journaux, des magazines, des éditeurs et des campagnes du monde entier. Il dit se sentir plutôt <b>traducteur</b> : il transforme des idées complexes en images simples.</p>
        <ul class="cual cual5">
          <li><b>Synthèse</b><span>Une seule idée par image. Rien n’est de trop.</span></li>
          <li><b>Objets du quotidien</b><span>Il utilise des choses que tout le monde connaît : un crayon, une allumette, une clé.</span></li>
          <li><b>Double sens</b><span>Il unit ou transforme des objets pour qu’ils disent quelque chose de nouveau.</span></li>
          <li><b>Humour et ironie</b><span>D’abord tu souris ; ensuite tu réfléchis.</span></li>
          <li><b>Peu de moyens</b><span>Fonds unis, couleur en aplat, peu de texte et beaucoup d’espace vide.</span></li>
        </ul>
        <p class="tip">Regarde son travail sur son site (onglet <b>Ressources</b>). Ici, on ne copie pas ses images : elles ont un auteur et des droits.</p>`],
      metafora: ['La métaphore visuelle', h => `
        <p class="def">Une <b>métaphore visuelle</b> réunit deux choses qui n’ont rien à voir pour que, ensemble, elles racontent une <b>idée nouvelle</b>. C’est comme une métaphore dans un poème, mais avec des images.</p>
        ${h.fig('metafora')}
        <ul class="cards3">
          <li><b>Fusion</b><span>Deux objets n’en font plus qu’un (un cadenas en forme d’oiseau).</span></li>
          <li><b>Substitution</b><span>Un objet prend la place d’un autre (une allumette au lieu d’une bougie).</span></li>
          <li><b>Transformation</b><span>Un objet se change peu à peu en un autre.</span></li>
        </ul>
                ${h.fig('fabrica')}`],
      analizar: ['Comment analyser une affiche', h => `
        <ol class="pasos3">
          <li><b>Qu’est-ce que je vois ?</b>Objets, couleurs, texte. Seulement ce qu’on voit, sans interpréter.</li>
          <li><b>Qu’est-ce qui est uni ou transformé ?</b>Cherche les deux objets et comment ils se combinent.</li>
          <li><b>Qu’est-ce que ça veut dire ?</b>Quelle idée nouvelle racontent-ils ensemble ? À qui s’adresse-t-elle ?</li>
        </ol>
        <ul class="cards3 c2"><li><b>4 · Quelle ressource utilise-t-elle ?</b><span>Métaphore visuelle, ironie, synthèse, contraste, jeu de mots…</span></li>
        <li><b>Et aussi…</b><span>À quoi sert-elle (informer, persuader, sensibiliser) ? Quel type de design est-ce (affiche, couverture, illustration de presse) ?</span></li></ul>
        ${h.cuaderno('fais une fiche avec ces questions pour chaque affiche que tu analyses.')}`],
      forma: ['Forme et géométrie dans l’affiche', h => `
        <p class="def">La <b>forme</b> est la première chose que l’on reconnaît. En design graphique, on travaille avec des <b>formes simples</b> (cercle, carré, triangle, silhouette) parce qu’elles se lisent plus vite.</p>
        ${h.fig('cartel')}
        <ul class="cards3">
          <li><b>Silhouette</b><span>Si l’objet se reconnaît à son seul contour, ça marche.</span></li>
          <li><b>Grille</b><span>Elle divise le format en parties égales pour placer chaque élément avec ordre.</span></li>
          <li><b>Symétrie</b><span>Elle donne calme et équilibre. L’asymétrie donne mouvement et tension.</span></li>
        </ul>`],
      color: ['La couleur avec intention', h => `
        <ul class="cual cual3">
          <li><b>Peu de couleurs</b><span>Deux ou trois couleurs et un neutre. Plus de couleurs, plus de bruit.</span></li>
          <li><b>Couleur symbolique</b><span>Le violet est associé au féminisme et aux campagnes du 25N ; le blanc, à la paix.</span></li>
          <li><b>Contraste</b><span>Clair sur foncé ou l’inverse. Sans contraste, pas de message.</span></li>
        </ul>
                ${h.fig('contraste')}`],
      composicion: ['La composition', h => `
        <ul class="cards3">
          <li><b>Hiérarchie</b><span>Décide ce qu’on voit en premier, en deuxième et en troisième : image, message, infos.</span></li>
          <li><b>Poids visuel</b><span>Ce qui est grand, foncé ou contrasté pèse plus. Équilibre les poids.</span></li>
          <li><b>Espace vide</b><span>Ne remplis pas tout. Le vide fait ressortir l’idée.</span></li>
        </ul>
        <p class="tip"><b>Test des trois secondes :</b> montre ton croquis trois secondes à quelqu’un. S’il ne sait pas ce qu’il dit, simplifie.</p>`],
      proceso: ['Le processus de création', h => `
        ${h.fig('proceso')}
        <ul class="cual cual3">
          <li><b>Objectif et règlement</b><span>Lis le règlement du concours : format, texte obligatoire, date limite. Écris ton objectif en une phrase.</span></li>
          <li><b>Idées et croquis</b><span>Beaucoup de petites idées rapides (miniatures). La première idée est rarement la meilleure.</span></li>
          <li><b>Version finale</b><span>Seulement quand l’idée fonctionne, tu passes au format définitif.</span></li>
        </ul>`],
      tecnicas: ['Techniques mixtes dans l’affiche', h => `
        <p class="def">Les <b>techniques mixtes</b> combinent plusieurs techniques dans une même œuvre. On les utilise beaucoup en design parce que chaque technique apporte quelque chose de différent.</p>
        <ul class="cual cual5">
          <li><b>Collage</b><span>Papiers et découpages de magazines : textures et photos sans dessiner.</span></li>
          <li><b>Gouache</b><span>Fonds et aplats de couleur.</span></li>
          <li><b>Feutre</b><span>Contours nets et lettres.</span></li>
          <li><b>Crayons de couleur</b><span>Détails, ombres et dégradés.</span></li>
          <li><b>Encre</b><span>Trait noir et contraste fort.</span></li>
        </ul>
        <p class="tip"><b>Choisis avec intention :</b> il ne s’agit pas d’utiliser beaucoup de techniques, mais que chacune ait une fonction.</p>`],
      presentar: ['Présenter et évaluer', h => `
        <p>À la fin, tu présenteras ton affiche à la classe en <b>une minute</b> :</p>
        <ul class="cards3">
          <li><b>L’idée</b><span>Que veux-tu dire ? Quels objets as-tu réunis ?</span></li>
          <li><b>Comment tu l’as fait</b><span>Techniques, couleurs et composition.</span></li>
          <li><b>Ce que tu as appris</b><span>Une difficulté et comment tu l’as résolue.</span></li>
        </ul>
        <p>Ensuite, tu feras ton <b>autoévaluation</b> et tu évalueras avec respect l’affiche d’un camarade : une chose qui fonctionne et un conseil.</p>`]
    },
    mision: {
      titulo: 'Affiche 25N : regarder comme Javier Jaén',
      reto: 'Le <b>25 novembre</b> est la Journée internationale pour l’élimination de la violence à l’égard des femmes. L’établissement organise un <b>concours d’affiches</b> et tu vas présenter la tienne. Avant, tu apprendras à regarder comme <b>Javier Jaén</b>, un designer qui raconte des idées énormes avec deux objets et presque sans mots.',
      fasesT: 'Comment ça se joue',
      fases: [['Regarde', 'Analyse comment Javier Jaén construit le message visuel.'], ['Imagine', 'Transforme les mots en objets et les objets en métaphores.'], ['Conçois', 'Crée ton affiche avec des techniques mixtes.'], ['Présente', 'Explique ton affiche et évalue le processus.']],
      entregasT: 'Ce que tu dois rendre',
      entregas: ['Le <b>carnet d’artiste</b> avec l’analyse des affiches et le développement des idées.', 'L’<b>affiche finale</b> pour le concours de l’établissement.', 'La <b>présentation</b> en classe et l’<b>autoévaluation</b>.'],
      pista: 'Une bonne idée se comprend sans l’expliquer. Si tu dois l’expliquer, simplifie.'
    },
    act: {
      intro: 'Trois activités individuelles qui vont de regarder à créer. Chacune a un outil pour voir où tu en es avant la note (il ne met pas de note).',
      acts: [
        ['Comment Jaén construit-il le message visuel ?', 'Analyser', {
          cuaderno: true,
          obj: 'Analyser comment Javier Jaén construit ses messages visuels et apprécier le rôle du design social.',
          pasos: [
            'Va sur le site de Javier Jaén (onglet <b>Ressources</b>) et choisis <b>trois</b> affiches ou illustrations qui attirent ton attention.',
            ['Pour chacune, fais une fiche dans le carnet avec les questions du <b>jour 3</b> :', ['Qu’est-ce que je vois ? (objets, couleurs, texte)', 'Quels objets sont unis ou transformés ?', 'Qu’est-ce que ça veut dire ? À qui s’adresse-t-elle ?', 'Quelle ressource utilise-t-elle ? (métaphore visuelle, ironie, synthèse…)']],
            'Dessine un <b>schéma rapide</b> de chacune : pas besoin de la copier, seulement l’idée.',
            'Indique sa <b>fonction</b> (informer, persuader, sensibiliser) et le <b>type de design</b> (affiche, couverture, illustration de presse…).',
            'Termine par ton <b>opinion</b> : un bon design peut-il aider à changer les choses ? Écris au moins trois lignes et justifie.'
          ],
          donde: 'Dans le carnet d’artiste.',
          entrega: 'Les fiches dans le carnet, vérifiées par le professeur.'
        }, '<div class="fw" data-fw="cotejo"></div>'],
        ['Idées pour l’affiche du 25N', 'Imaginer', {
          cuaderno: true,
          obj: 'Produire des idées et des croquis de métaphores visuelles pour l’affiche et choisir la technique selon l’intention.',
          pasos: [
            'Lis le <b>règlement du concours</b> de l’établissement et écris l’objectif de ton affiche en une phrase.',
            '<b>Pluie de mots :</b> écris 10 mots liés au 25N et au respect (égalité, liberté, voix…).',
            '<b>Des mots aux objets :</b> à côté de chaque mot, dessine un objet qui le représente.',
            '<b>Unis des objets :</b> fais au moins <b>6 miniatures</b> (5 × 7 cm) qui combinent deux objets en une métaphore visuelle. Si tu bloques, utilise la Fabrique de métaphores.',
            'Entoure la meilleure et explique en deux lignes pourquoi tu la choisis (fais-lui passer le test des trois secondes).',
            '<b>Essaie des techniques</b> sur un bout de papier et décide lesquelles tu utiliseras et pour quoi (par exemple, collage pour le fond et feutre pour le contour).'
          ],
          donde: 'Dans le carnet d’artiste.',
          entrega: 'Les pages d’idées dans le carnet, vérifiées par le professeur.'
        }, '<div class="fw" data-fw="escala"></div>'],
        ['Design final', 'Créer et présenter', {
          cuaderno: false,
          obj: 'Créer l’affiche du 25N avec des techniques mixtes, adaptée au règlement et au public, et la présenter.',
          pasos: [
            'Passe ton idée au <b>format</b> demandé par le règlement du concours.',
            'Construis la <b>composition</b> : une image principale, de l’espace vide et un texte court et lisible.',
            'Applique des <b>techniques mixtes</b> avec intention (collage, gouache, feutre, crayons de couleur…).',
            'Vérifie le <b>contraste</b> avec le testeur du jour 4 : le message doit se lire de loin.',
            'Vérifie la <b>finition</b> : bords nets, rien de décollé, pas de taches.',
            '<b>Présente</b> ton affiche à la classe en une minute : ce que tu veux dire, quels objets tu as réunis et quelles techniques tu as utilisées.',
            'Fais ton <b>autoévaluation</b> et évalue avec respect l’affiche d’un camarade.'
          ],
          donde: 'Dans le format et sur le support indiqués par le règlement du concours (pas dans le carnet).',
          entrega: 'L’affiche, pour le concours de l’établissement. L’autoévaluation, dans le formulaire de Classroom.'
        }, '<div class="fw" data-fw="diana"></div>']
      ],
      cuadSi: '📒 Se fait dans le carnet d’artiste', cuadNo: 'Ne se fait pas dans le carnet d’artiste',
      cotejoT: 'Liste de contrôle : où en es-tu ?',
      cotejoP: 'Coche ce que tu as fait. Les coches sont enregistrées seulement sur cet appareil.',
      grupos: [
        ['Analyse', ['J’ai trois fiches avec les quatre questions.', 'J’ai indiqué la fonction et le type de design.', 'J’ai écrit mon opinion justifiée.']],
        ['Idées', ['J’ai 10 mots transformés en objets.', 'J’ai au moins 6 miniatures.', 'J’ai choisi une idée et les techniques.']],
        ['Design final', ['Mon affiche respecte le règlement.', 'Elle se lit de loin.', 'J’ai présenté et je me suis autoévalué(e).']]
      ],
      progreso: (n, t) => `${n} sur ${t}`, borrar: 'Effacer mes coches', confirmar: 'Sûr ? Appuie encore pour effacer.'
    },
    rub: {
      intro: 'Voici comment cette unité est évaluée. Chaque indicateur est noté de 1 à 10. La note de chaque critère est la moyenne de ses indicateurs. La liste de contrôle, l’échelle et la cible t’orientent pendant le travail ; la note vient de cette grille.',
      criteriosT: 'Critères d’évaluation',
      criterios: [
        ['2.2', 'Élaborer des productions graphiques et plastiques de façon créative, en déterminant les intentions expressives et en choisissant correctement les outils, médiums, supports et langages les plus adaptés parmi son répertoire personnel de ressources.'],
        ['3.1', 'Participer, avec initiative, confiance et créativité, à l’exploration de différents médias, techniques et formats audiovisuels, en décodant leurs langages, en identifiant les outils et en distinguant leurs finalités.'],
        ['4.1', 'Créer un produit artistique, en concevant les étapes du processus et en choisissant les techniques et outils les plus adaptés pour obtenir un résultat adapté à une intention et à un public déterminés.'],
        ['4.2', 'Exposer le résultat final de la création d’un produit artistique, individuel ou collectif, en mettant en commun et en évaluant de manière critique le déroulement de son élaboration, les difficultés rencontrées, les processus réalisés et les réussites obtenues.'],
        ['4.3', 'Identifier des opportunités liées au domaine artistique, en comprenant leur valeur ajoutée et en exprimant son opinion personnelle de façon argumentée et respectueuse.']
      ],
      niveles: ['Insuffisant (1–4)', 'Passable (5)', 'Bien (6)', 'Très bien (7–8)', 'Excellent (9–10)'],
      criterio: 'Critère',
      bloques: [
        ['Activité 1. Comment Jaén construit-il le message visuel ?', [
          ['IL 3.1.1', 'Décode le message', '3.1', 'Décrit ce qu’on voit, identifie les objets réunis et explique le sens.', ['N’analyse pas les affiches.', 'Décrit ce qu’il voit sans interpréter.', 'Identifie les objets et donne un sens simple.', 'Explique clairement comment le message est construit dans les trois affiches.', 'Analyse profonde et originale ; découvre les doubles sens.']],
          ['IL 3.1.2', 'Ressources et fonction', '3.1', 'Identifie les ressources (métaphore visuelle, ironie, synthèse…) et la fonction de l’affiche.', ['Ne les identifie pas.', 'Nomme une ressource sans l’expliquer.', 'Identifie ressources et fonction avec quelques erreurs.', 'Identifie et explique ressources et fonction.', 'Relie ressources, fonction et public avec un vocabulaire spécifique.']],
          ['IL 3.1.3', 'Domaines du design', '3.1', 'Situe chaque travail dans son domaine et son type de design.', ['Ne le situe pas.', 'En situe un seul.', 'Situe les trois avec quelques erreurs.', 'Situe les trois correctement.', 'Les situe et explique ce que fait un designer dans ce domaine.']],
          ['IL 4.3.1', 'Valeur du design', '4.3', 'Exprime une opinion argumentée et respectueuse sur la valeur du design pour sensibiliser.', ['Ne donne pas son opinion.', 'Opinion d’une phrase sans raisons.', 'Opinion avec une raison.', 'Opinion argumentée avec des exemples.', 'Opinion mûre, argumentée et respectueuse des autres idées.']]]],
        ['Activité 2. Idées pour l’affiche du 25N', [
          ['IL 4.1.1', 'Processus et croquis', '4.1', 'Suit le processus : objectif, mots, objets, miniatures et choix justifié.', ['Pas de croquis.', 'Moins de trois miniatures.', 'Six miniatures peu variées.', 'Six miniatures variées et choix justifié.', 'Processus riche et créatif ; les idées évoluent.']],
          ['IL 2.2.1', 'Technique et intention', '2.2', 'Essaie des techniques et choisit les plus adaptées à ce qu’il veut communiquer.', ['N’essaie pas de techniques.', 'En essaie une sans choisir.', 'Choisit des techniques sans expliquer.', 'Choisit et explique à quoi sert chaque technique.', 'Choix très pertinent et argumenté.']]]],
        ['Activité 3. Design final', [
          ['IL 4.1.2', 'Forme et composition', '4.1', 'Composition claire : image principale, hiérarchie et espace vide.', ['Composition confuse.', 'Trop d’éléments.', 'Ordonnée, avec quelques distractions.', 'Claire, avec hiérarchie et espace vide.', 'Très efficace : se comprend en trois secondes.']],
          ['IL 4.1.3', 'Couleur et lisibilité', '4.1', 'Utilise la couleur avec intention et un bon contraste ; le texte se lit de loin.', ['Illisible.', 'Contraste faible.', 'Se lit de près.', 'Bon contraste et couleur avec intention.', 'Couleur expressive et lisibilité excellente.']],
          ['IL 4.1.4', 'Règlement et public', '4.1', 'L’affiche respecte le règlement du concours et s’adapte au public de l’établissement.', ['Ne respecte pas le règlement.', 'Le respecte en partie.', 'Respecte le règlement.', 'Respecte le règlement et pense au public.', 'Message respectueux et très adapté au public.']],
          ['IL 2.2.2', 'Techniques mixtes et finition', '2.2', 'Combine les techniques avec intention et soigne la finition.', ['Pas terminée.', 'Une seule technique ou finition négligée.', 'Deux techniques avec quelques défauts de finition.', 'Techniques combinées avec intention et bonne finition.', 'Maîtrise des techniques et finition impeccable.']],
          ['IL 4.2.1', 'Présentation', '4.2', 'Présente son affiche : idée, processus, difficultés et réussites.', ['Ne la présente pas.', 'La présente sans expliquer.', 'Explique l’idée ou le processus.', 'Explique idée, processus et une difficulté.', 'Présentation claire et complète avec le vocabulaire de l’unité.']],
          ['IL 4.2.2', 'Autoévaluation', '4.2', 'Évalue de manière critique son travail et celui d’un camarade avec respect.', ['Ne s’autoévalue pas.', 'Met seulement une note.', 'Signale une chose bonne ou mauvaise.', 'Évalue réussites et difficultés.', 'Évaluation critique, argumentée et respectueuse.']]]]
      ]
    },
    form: {
      aviso: 'Évaluation formative : elle ne met pas de note. Ton professeur t’indique en classe où tu en es et tu le notes ici. C’est enregistré seulement sur cet appareil.',
      borrar: 'Effacer', confirmar: 'Sûr ? Appuie encore.',
      cotejo: { titulo: 'Liste de contrôle de l’analyse · activité 1', items: [
        ['IL 3.1.1', 'Dans chaque fiche, je décris ce que je vois avant d’interpréter.'],
        ['IL 3.1.1', 'J’identifie quels objets sont unis ou transformés.'],
        ['IL 3.1.1', 'J’explique ce que ça veut dire et à qui ça s’adresse.'],
        ['IL 3.1.2', 'Je nomme la ressource et la fonction de chaque affiche.'],
        ['IL 3.1.3', 'J’indique le type de design de chaque travail.'],
        ['IL 4.3.1', 'Mon opinion a des raisons et des exemples.']] },
      escala: { titulo: 'Échelle d’évaluation des idées · activité 2', niveles: ['Débutant', 'En cours', 'Atteint', 'Remarquable'], items: [
        ['IL 4.1.1', 'J’ai écrit l’objectif de l’affiche selon le règlement.'],
        ['IL 4.1.1', 'J’ai 10 mots transformés en objets.'],
        ['IL 4.1.1', 'Mes miniatures combinent les objets de façons différentes.'],
        ['IL 4.1.1', 'J’ai choisi la meilleure idée et je sais expliquer pourquoi.'],
        ['IL 2.2.1', 'J’ai essayé des techniques et je sais à quoi servira chacune.']] },
      diana: { titulo: 'Cible de l’affiche · activité 3', intro: 'Chaque axe est un aspect de l’affiche. Clique sur l’anneau où tu te trouves : plus c’est vers l’extérieur, mieux c’est. Utilise la 1re révision à mi-parcours et la 2e à la fin.', niveles: ['Débutant', 'En cours', 'Atteint', 'Remarquable'],
        ejes: [['Composition', 'IL 4.1.2'], ['Couleur et contraste', 'IL 4.1.3'], ['Règlement et public', 'IL 4.1.4'], ['Techniques et finition', 'IL 2.2.2'], ['Présentation', 'IL 4.2.1']], rondas: ['1re révision', '2e révision'] }
    },
    fab: {
      titulo: 'Fabrique de métaphores', a: 'Objet A', b: 'Objet B', azar: 'Au hasard',
      pregunta: 'Quelle idée nouvelle racontent-ils ensemble ? Écris trois messages possibles dans ton carnet.',
      pistas: ['Fusionne : et si l’un avait la forme de l’autre ?', 'Remplace : et si l’un prenait la place de l’autre ?', 'Transforme : et si l’un devenait peu à peu l’autre ?'],
      obj: { jaula: 'cage', pajaro: 'oiseau', llave: 'clé', candado: 'cadenas', corazon: 'cœur', mano: 'main', megafono: 'mégaphone', flor: 'fleur', reloj: 'horloge', bombilla: 'ampoule', ojo: 'œil', paraguas: 'parapluie' }
    },
    con: {
      titulo: 'Testeur de contraste', fondo: 'Couleur du fond', texto: 'Couleur du texte', lejos: 'Voir de loin',
      muestra: 'TON MESSAGE', sub: 'Affiche 25N · collège',
      ratio: r => `Contraste : ${r} : 1`,
      v: ['Illisible : change une des deux couleurs.', 'Ne marche que pour de très grands titres.', 'Se lit bien.', 'Excellent ! Se lit même de loin.']
    }
  };
})();
