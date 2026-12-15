/* =========================================================
   Mochi · Portafolio — cambio de idioma (español / inglés)
   ---------------------------------------------------------
   La página está escrita en español. Este archivo traduce al
   inglés cada texto que aparezca en el diccionario EN de abajo.
   Para traducir un texto nuevo: agrega una línea
     'Texto en español': 'English text',
   El idioma elegido se recuerda en el navegador.
   ========================================================= */
(function () {
  const EN = {
    /* menú y pie */
    'Inicio': 'Home', 'Proyectos': 'Projects', 'Sobre mí': 'About me', 'Servicios': 'Services', 'Contacto': 'Contact',
    'Creative Solution · Diseño y experiencias interactivas': 'Creative Solution · Design and interactive experiences',
    '© 2026 Sara · Mochi': '© 2026 Sara · Mochi', '© 2026 Mochi': '© 2026 Mochi',

    /* portada */
    'diseñadora y desarrolladora creativa': 'creative designer and developer',
    'Hola, soy': "Hi, I'm",
    'Soy diseñadora y desarrolladora creativa apasionada por el modelado 3D, el arte digital y la creación de experiencias interactivas. Exploro nuevas formas de dar vida a ideas mediante el diseño, la tecnología y la imaginación.':
      "I'm a creative designer and developer passionate about 3D modeling, digital art and building interactive experiences. I explore new ways to bring ideas to life through design, technology and imagination.",
    'Desarrollo': 'Game', 'de videojuegos': 'development', 'Diseño': 'UX/UI', 'Modelado': '3D modeling', 'y animación 3D': 'and animation',
    'Gráfico': 'Graphic design', 'y multimedia': 'and multimedia', '¡nuevo!': 'new!',
    'Convertir ideas en experiencias memorables.': 'Turning ideas into memorable experiences.', 'Ilustración de Sara con audífonos rosados': 'Illustration of Sara with pink headphones',

    /* proyectos (inicio) */
    'algunos de mis trabajos': 'some of my work', 'Proyectos y modelos': 'Projects and models',
    'Videojuegos, modelos 3D, sistemas interactivos y diseño de marca.': 'Video games, 3D models, interactive systems and brand design.',
    'Ver más →': 'See more →', 'explora por área': 'explore by area',

    /* un poquito sobre mí */
    'Un poquito sobre mí': 'A little about me',
    'Me interesa combinar creatividad y tecnología para desarrollar proyectos visuales únicos. Disfruto trabajar en modelado 3D, diseño digital y desarrollo de videojuegos, aprendiendo constantemente nuevas herramientas y técnicas que me permitan convertir ideas en experiencias memorables.':
      'I love combining creativity and technology to build unique visual projects. I enjoy working on 3D modeling, digital design and game development, always learning new tools and techniques that help me turn ideas into memorable experiences.',
    'Más sobre mí': 'More about me',

    /* sobre mí */
    'sobre mí': 'about me', 'Hola, soy Sara': "Hi, I'm Sara",
    'Soy Sara, una creadora apasionada por el diseño digital, el modelado 3D y el desarrollo de experiencias interactivas. Disfruto transformar ideas en proyectos visuales que combinan creatividad, narrativa y tecnología.':
      "I'm Sara, a creator passionate about digital design, 3D modeling and interactive experiences. I enjoy turning ideas into visual projects that combine creativity, storytelling and technology.",
    'Actualmente continúo explorando nuevas herramientas y técnicas que me permitan ampliar mis conocimientos y desarrollar proyectos cada vez más completos, tanto en el ámbito artístico como en el tecnológico.':
      "I'm currently exploring new tools and techniques to broaden my skills and build more complete projects, on both the artistic and the technical side.",
    'En este espacio presento parte de mi recorrido, mis habilidades y algunos proyectos que reflejan mi estilo personal.':
      'Here you will find part of my journey, my skills and some projects that reflect my personal style.',
    'Habilidades': 'Skills',
    'A lo largo de mi formación he trabajado con diferentes herramientas orientadas al diseño, la creación de contenido digital y el desarrollo interactivo. Estas tecnologías me permiten abordar proyectos desde distintas perspectivas y adaptarme a nuevos desafíos creativos.':
      'Throughout my studies I have worked with different tools for design, digital content creation and interactive development. They let me approach projects from different angles and adapt to new creative challenges.',
    'Mi recorrido': 'My journey', 'Ver proyectos': 'See projects', 'Mis redes': 'My socials', 'Portafolio de arte': 'Art portfolio',

    /* recorrido (estudios) */
    'de dónde vengo': 'where I come from',
    'Ingeniería en Multimedia': 'Multimedia Engineering', 'Proyectos académicos': 'Academic projects', 'Máster en animación 3D': "Master's in 3D animation",
    'Primero empecé mi carrera de Ingeniería en Multimedia en la Universidad Militar Nueva Granada en el año 2022, durante la primera mitad del año.':
      'I started my Multimedia Engineering degree at Universidad Militar Nueva Granada in the first half of 2022.',
    'Durante mi proceso de aprendizaje en la UMNG, participé en diferentes proyectos académicos, desde piezas 2D y modelos 3D hasta experiencias pensadas para realidad virtual.':
      'During my studies at UMNG I took part in different academic projects, from 2D pieces and 3D models to experiences designed for virtual reality.',
    'En el año 2026 empecé un máster en animación 3D en Libel Academy, fortaleciendo mis habilidades en Blender, modelado, animación y composición visual.':
      "In 2026 I began a master's in 3D animation at Libel Academy, strengthening my skills in Blender, modeling, animation and visual composition.",

    /* servicios */
    'en resumen': 'in short', 'En qué te puedo ayudar': 'How I can help',
    'Puedo encargarme de una parte o acompañarte desde la primera idea hasta los archivos finales.': 'I can take care of one part or stay with you from the first idea to the final files.',
    'Videojuegos': 'Video games', 'Diseño de juego, mecánicas y narrativa, con prototipos jugables en Unity.': 'Game design, mechanics and narrative, with playable prototypes in Unity.',
    'Diseño UX/UI': 'UX/UI design', 'Pantallas para apps, webs y juegos, probadas con gente real antes de darlas por listas.': 'Screens for apps, websites and games, tested with real people before calling them done.',
    'Modelado 3D': '3D modeling', 'Personajes y escenarios, del boceto al modelo texturizado y animado.': 'Characters and environments, from sketch to textured, animated model.',
    'Gráfico y multimedia': 'Graphic design and multimedia', 'Logos, piezas para redes y contenido para marcas pequeñas.': 'Logos, social media pieces and content for small brands.',
    '¿Tienes algo en mente? Escríbeme y lo conversamos.': "Have something in mind? Write to me and let's talk.", 'Escribirme': 'Write to me',
    'Animación': 'Animation', 'Narrativa': 'Storytelling',

    /* contacto */
    'contáctame': 'contact me', 'Hablemos': "Let's talk",
    'Estoy siempre abierta a nuevos retos, proyectos y colaboraciones. Puedes contactarme por correo, redes sociales o mediante el formulario de contacto.':
      "I'm always open to new challenges, projects and collaborations. You can reach me by email, on social media or through the contact form.",
    'Teléfono': 'Phone', 'Correo': 'Email', 'Redes': 'Socials', 'Copiar correo': 'Copy email', '¡Copiado!': 'Copied!', 'Selecciona y copia': 'Select and copy',
    'Envíame un mensaje': 'Send me a message', 'Nombre': 'Name', 'Mensaje': 'Message', 'Enviar mensaje': 'Send message',
    'Completa los tres campos, por favor.': 'Please fill in all three fields.',
    'Revisa tu correo, parece que le falta algo.': 'Check your email address, something seems to be missing.',
    'Enviando...': 'Sending...', '¡Gracias! Tu mensaje llegó. Te respondo pronto.': 'Thanks! Your message arrived. I will reply soon.',
    'No se pudo enviar desde aquí. Escríbeme directo a': "It couldn't be sent from here. Write to me directly at",
    'Se abrirá tu aplicación de correo con el mensaje listo. Si no se abre, escríbeme a svalentina770@gmail.com.': "Your email app will open with the message ready. If it doesn't, write to me at svalentina770@gmail.com.",

    /* página de proyectos */
    '/ Proyectos': '/ Projects', '(y modelos 3D)': '(and 3D models)',
    'Selecciona un proyecto para ver sus imágenes, mi rol y cómo lo hice.': 'Pick a project to see its images, my role and how I made it.',
    '¿y si hacemos el próximo?': 'shall we make the next one?', '¿Viste algo que te gustó?': 'See something you liked?',
    'Cuéntame qué tienes en mente y lo armamos.': "Tell me what you have in mind and we'll build it.",
    'trabajos': 'works', 'proyectos': 'projects', 'modelos 3D': '3D models', 'Todos': 'All', 'Modelos 3D': '3D models',
    'mi favorito': 'my favorite', 'Ver ficha del proyecto': 'View project', 'Mi rol': 'My role', 'Herramientas': 'Tools',
    '← Anterior': '← Previous', 'Siguiente →': 'Next →', 'Cerrar': 'Close', 'Anterior': 'Previous', 'Siguiente': 'Next',
    'Jugar en itch.io': 'Play on itch.io', 'Ver en ArtStation': 'View on ArtStation', 'Ver en Sketchfab': 'View on Sketchfab',
    'Todavía no hay proyectos en esta área.': 'No projects in this area yet.',

    /* datos de cada proyecto */
    'Mochi · Marca personal': 'Mochi · Personal brand', 'Proyecto ECG': 'ECG Project', 'Panda en kimono': 'Panda in a kimono', 'Quimera': 'Chimera', 'Otros modelos': 'Other models',
    'Juego educativo · UI/UX': 'Educational game · UI/UX', 'Brandboard · Identidad visual': 'Brandboard · Visual identity',
    'Proyecto académico · Manual de marca · Redes sociales': 'Academic project · Brand manual · Social media',
    'Juego · UI/UX · Terreno': 'Game · UI/UX · Terrain', 'RPG por turnos · UI/UX': 'Turn-based RPG · UI/UX',
    'Sistema interactivo · Enseñanza': 'Interactive system · Teaching', 'Render · Texturas · Iluminación': 'Render · Textures · Lighting',
    'Marca · Identidad visual': 'Brand · Visual identity', 'Personaje 3D · Blender, Substance Painter y Unreal': '3D character · Blender, Substance Painter and Unreal',
    'Personaje 3D · Unreal': '3D character · Unreal',
    'Personaje 3D · Modelado, texturizado y rigging': '3D character · Modeling, texturing and rigging', 'Modelo 3D': '3D model', 'Exploración 3D': '3D exploration',
    'Proyecto como juego educativo, para encender el pensamiento crítico y filosófico de los estudiantes, mediante cartas y enseñanzas. Encargada de la UI/UX y diseño de la misma.':
      "An educational game designed to spark students' critical and philosophical thinking through letters and lessons. I was in charge of the UI/UX and its design.",
    'Brandboard de mi marca personal, Mochi Creative Solution: logo, variaciones sobre distintos fondos, paleta de color, tipografías, patrón con el isotipo y aplicaciones en mockups.':
      'Brandboard for my personal brand, Mochi Creative Solution: logo, variations on different backgrounds, color palette, typefaces, a pattern made with the symbol and mockup applications.',
    'Proyecto académico para Pure Terra Foods, una marca de fruta deshidratada: elaboración del manual de marca y diseño de publicaciones para redes sociales, con aplicaciones del logo en mockups.':
      'Academic project for Pure Terra Foods, a dried fruit brand: brand manual and social media posts, with logo applications on mockups.',
    'Proyecto de un juego, con el objetivo de conocer plantas dentro de la universidad, fomentar su cuidado, para al momento de crecer poder luchar contra otros jugadores para conseguir más plantas y luego derrotar a los jefes de cada zona. Encargada de la UI/UX y creación del terreno.':
      'A game about discovering the plants on campus and caring for them; once they grow, players battle each other to collect more plants and then defeat the boss of each zone. I was in charge of the UI/UX and building the terrain.',
    'Diseño y desarrollo de un sistema de combate por turnos estilo RPG, con enfoque en progresión del jugador, creado a partir de un juego análogo y llevado a un formato digital. Participé principalmente como diseñadora UI/UX. El proyecto se realizó junto a una investigación que presentamos en REDCOLSI 2026, en mayo.':
      'Design and development of an RPG-style turn-based combat system focused on player progression, adapted from a tabletop game into a digital format. I worked mainly as the UI/UX designer. The project was developed alongside a research paper we presented at REDCOLSI 2026, in May.',
    'Más información': 'More information', 'Investigación': 'Research',
    'Creación y diseño de un sistema interactivo de enseñanza de la colocación de los electrodos dentro de un paciente.':
      'Design and creation of an interactive system that teaches how to place electrodes on a patient.',
    'Este proyecto se da por varios retos para la creación de render, aplicación de texturas, integración de luces y sombras.':
      'A series of challenges focused on rendering, applying textures and working with light and shadow.',
    'Proyecto basado en la creación de una marca llamada Nux, su manual de marca, logo, mockups, identidad visual.':
      'Creation of a brand called Nux: brand manual, logo, mockups and visual identity.',
    'Scarlett es un personaje 3D estilizado de cabello rojo, con traje de cuero, hebilla en forma de engranaje y cristales flotando en la mano. La esculpí y modelé en Blender, la texturicé en Substance Painter 3D y después la integré en Unreal Engine, donde armé una pequeña experiencia jugable para verla moverse dentro de un nivel.':
      'Scarlett is a stylized red-haired 3D character with a leather suit, a gear-shaped buckle and crystals floating over her hand. I sculpted and modeled her in Blender, textured her in Substance Painter 3D and then brought her into Unreal Engine, where I built a small playable experience to see her move through a level.',
    'Personaje 3D de una panda con kimono floral, flores de cerezo en las orejas y abanico. El proceso va desde el modelado con topología limpia hasta el texturizado, el rigging del cuerpo y la cara, y la presentación final del personaje en escena.':
      'A 3D panda character with a floral kimono, cherry blossoms on her ears and a fan. The process goes from modeling with clean topology to texturing, body and face rigging, and the final presentation of the character in a scene.',
    'Modelo inspirado en la Quimera, una criatura mítica del manual de Dungeons and Dragons. Creado en Maya y texturizado en Adobe Substance.':
      'A model inspired by the Chimera, a mythical creature from the Dungeons and Dragons manual. Made in Maya and textured in Adobe Substance.',
    'Modelo inspirado en un televisor antiguo, creado en Maya y texturizado en Adobe Substance.': 'A model inspired by an old TV, made in Maya and textured in Adobe Substance.',
    'Modelo inspirado en mi perrito Rocky, un pequeño pinscher de 4 añitos. Creado en Maya y texturizado en Adobe Substance.':
      'A model inspired by my dog Rocky, a little 4-year-old pinscher. Made in Maya and textured in Adobe Substance.',
    'Una selección de modelos adicionales realizados como práctica de exploración 3D y diseño.': 'A selection of extra models made while practicing 3D and design.',
    'UI/UX y diseño del juego': 'UI/UX and game design', 'Concepto, diseño de logo e identidad visual': 'Concept, logo design and visual identity',
    'Manual de marca y diseño de publicaciones': 'Brand manual and post design', 'UI/UX y creación del terreno': 'UI/UX and terrain creation',
    'Diseñadora UI/UX': 'UI/UX designer', 'Esculpido, texturizado, render e integración en Unreal': 'Sculpting, texturing, rendering and Unreal integration',
    'Modelado, texturizado, rigging y render': 'Modeling, texturing, rigging and rendering',
    'Diálogos en la biblioteca': 'Dialogue in the library', 'Diálogo en la biblioteca': 'Dialogue in the library', 'Menú de ajustes': 'Settings menu', 'Indicador de interacción': 'Interaction prompt',
    'Aplicaciones en mockups': 'Mockup applications', 'Mockups de la marca Mochi': 'Mochi brand mockups', 'Paleta y tipografías': 'Palette and typefaces', 'Paleta de color y tipografías': 'Color palette and typefaces',
    'Variaciones del logo': 'Logo variations', 'Variaciones del logo Mochi': 'Mochi logo variations', 'Versión en rosa': 'Pink version', 'Logo sobre patrón rosa': 'Logo on pink pattern',
    'Mockups de la marca': 'Brand mockups', 'Portada de la serie: fresco vs. deshidratado': 'Series cover: fresh vs. dried', 'Beneficios del deshidratado': 'Benefits of dried fruit',
    'Pregunta frecuente: el azúcar': 'FAQ: sugar', 'Pregunta frecuente: fruta fresca': 'FAQ: fresh fruit', 'Línea de productos': 'Product line',
    'Dato curioso con el personaje del mango': 'Fun fact with the mango character', 'Cierre con llamado a la acción': 'Closing call to action',
    'Vista 360°': '360° view', 'Render final': 'Final render', 'Esculpido': 'Sculpt', 'Texturizado': 'Texturing', 'Pruebas de iluminación': 'Lighting tests',
    'Presentación': 'Presentation', 'Detalle del rostro': 'Face detail', 'Scarlett en Unreal: pequeña experiencia jugable': 'Scarlett in Unreal: a small playable experience',
    'Render del personaje': 'Character render', 'Topología': 'Topology', 'Rigging de cuerpo y cara': 'Body and face rigging', 'Presentación en escena': 'Scene presentation',
    'Gíralo con el mouse o el dedo': 'Drag to rotate it', 'Render de cuerpo completo y detalle': 'Full-body render and detail',
    'Esculpido de frente, perfil y espalda': 'Sculpt: front, side and back', 'Personaje texturizado en pose A': 'Textured character in A-pose', 'Comparación de iluminación': 'Lighting comparison',
    'Personaje sobre pedestal': 'Character on a pedestal', 'Primer plano del rostro': 'Face close-up', 'Render de la panda de frente y de perfil': 'Panda render, front and side',
    'Topología del modelo': 'Model topology', 'Rig del personaje': 'Character rig', 'La panda en una escena con cerezos': 'The panda in a cherry blossom scene', 'Modelo 3D de Rocky': '3D model of Rocky'
  };
  const RULES = [
    [/^(\d+) proyectos?$/, (m, n) => n + (n === '1' ? ' project' : ' projects')],
    [/^(\d+) fotos?( · (\d+) videos?)?$/, (m, a, b, c) => a + (a === '1' ? ' photo' : ' photos') + (c ? ' · ' + c + (c === '1' ? ' video' : ' videos') : '')],
    [/^(\d+) videos?$/, (m, n) => n + (n === '1' ? ' video' : ' videos')],
    [/^Ver (\d+) de (\d+)$/, (m, a, b) => 'View ' + a + ' of ' + b],
    [/^Galería de (.+)$/, (m, t) => 'Gallery: ' + t],
    [/^Proyecto anterior: (.+)$/, (m, t) => 'Previous project: ' + t],
    [/^Siguiente proyecto: (.+)$/, (m, t) => 'Next project: ' + t],
    [/^(.+) imagen (\d+)$/, (m, t, n) => (EN[t] || t) + ' image ' + n],
    [/^Ver (.+)$/, (m, t) => 'View ' + (EN[t] || t)]
  ];
  const ATTRS = ['alt', 'aria-label', 'title', 'placeholder'];
  const KEY = 'mochi-lang';
  let lang = 'es';
  try { lang = localStorage.getItem(KEY) === 'en' ? 'en' : 'es'; } catch (e) {}

  function tr(es) {
    const k = es.trim().replace(/\s+/g, ' ');
    if (!k) return null;
    if (EN[k] !== undefined) return EN[k];
    for (const [re, fn] of RULES) { const m = k.match(re); if (m) return fn(...m); }
    return null;
  }
  const orig = new WeakMap();      // nodo de texto -> texto original en español
  const origAttr = new WeakMap();  // elemento -> {atributo: valor original}
  let busy = false;

  function doText(n) {
    if (!orig.has(n)) orig.set(n, n.nodeValue);
    const es = orig.get(n);
    if (lang === 'es') { if (n.nodeValue !== es) n.nodeValue = es; return; }
    const en = tr(es);
    if (en !== null) { const lead = es.match(/^\s*/)[0], tail = es.match(/\s*$/)[0]; const v = lead + en + tail; if (n.nodeValue !== v) n.nodeValue = v; }
  }
  function doAttrs(el) {
    let o = origAttr.get(el);
    for (const a of ATTRS) {
      if (!el.hasAttribute(a)) continue;
      if (!o) { o = {}; origAttr.set(el, o); }
      if (!(a in o)) o[a] = el.getAttribute(a);
      const es = o[a], v = lang === 'es' ? es : (tr(es) ?? es);
      if (el.getAttribute(a) !== v) el.setAttribute(a, v);
    }
  }
  function walk(root) {
    if (root.nodeType === 3) { const pe = root.parentElement; if (pe && !/^(SCRIPT|STYLE)$/.test(pe.tagName) && !pe.closest('[data-noi18n]')) doText(root); return; }
    if (root.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(root.tagName) || root.closest('[data-noi18n]')) return;
    doAttrs(root);
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: n => (n.nodeType === 1 && (/^(SCRIPT|STYLE)$/.test(n.tagName) || n.hasAttribute('data-noi18n'))) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    let n; while ((n = tw.nextNode())) { n.nodeType === 3 ? doText(n) : doAttrs(n); }
  }
  function apply() {
    busy = true;
    document.documentElement.lang = lang;
    walk(document.body);
    const b = document.getElementById('lang-btn');
    if (b) { b.textContent = lang === 'es' ? 'EN' : 'ES'; b.setAttribute('aria-label', lang === 'es' ? 'View in English' : 'Ver en español'); }
    mo.takeRecords();
    busy = false;
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }
  const mo = new MutationObserver(list => {
    if (busy) return;
    busy = true;
    for (const m of list) {
      if (m.type === 'characterData') { const n = m.target; if (n.parentElement && n.parentElement.closest('[data-noi18n]')) continue; orig.set(n, n.nodeValue); doText(n); }
      else if (m.type === 'attributes') { const o = origAttr.get(m.target); if (o) delete o[m.attributeName]; doAttrs(m.target); }
      else m.addedNodes.forEach(walk);
    }
    mo.takeRecords();
    busy = false;
  });

  window.I18N = {
    get lang() { return lang; },
    t: es => (lang === 'en' ? (tr(es) ?? es) : es),
    set(l) { lang = l === 'en' ? 'en' : 'es'; try { localStorage.setItem(KEY, lang); } catch (e) {} apply(); }
  };

  function init() {
    const links = document.querySelector('nav .links');
    if (links && !document.getElementById('lang-btn')) {
      const b = document.createElement('button');
      b.type = 'button'; b.id = 'lang-btn'; b.className = 'lang-btn';
      b.addEventListener('click', () => I18N.set(lang === 'es' ? 'en' : 'es'));
      links.appendChild(b);
    }
    apply();
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
