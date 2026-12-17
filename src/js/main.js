(function () {
  'use strict';

  // La configuración vive en js/config.js
  const CONFIG = window.LICEO_CONFIG;
  const WA_NUMBER = CONFIG.whatsapp.replace(/\D/g, ''); // wa.me solo acepta dígitos
  const waLink = text => 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text || CONFIG.mensajeBase);

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Íconos ---------- */
  const WA_PATH = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z';
  const ICONS = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    check: '<path d="M5 13l4 4L19 7"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    flask: '<path d="M9 3h6M10 3v6l-5.500 9.600A1.600 1.600 0 0 0 5.900 21h12.200a1.600 1.600 0 0 0 1.400-2.400L14 9V3"/><path d="M7.500 15h9"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.200 0 1.900-.9 1.600-1.900-.3-1 .3-2.100 1.400-2.100H17a4 4 0 0 0 4-4c0-5-4-10-9-10z"/><path d="M7.500 11h.01M10 7.500h.01M14.500 7.500h.01M17 11h.01"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5-10-5z"/><path d="M6 11.500V16c0 1.500 2.700 3 6 3s6-1.500 6-3v-4.500"/><path d="M22 9v6"/>',
    users: '<path d="M17 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1"/><circle cx="10" cy="7" r="4"/><path d="M21 20v-1a4 4 0 0 0-3-3.900M16 3.100a4 4 0 0 1 0 7.800"/>',
    star: '<path d="M12 3l2.900 5.900 6.500.9-4.700 4.600 1.100 6.500L12 17.800 6.200 20.900l1.100-6.500L2.600 9.800l6.500-.9L12 3z"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.500 1 1.200 1 2.100h5c0-.9.400-1.600 1-2.100A6 6 0 0 0 12 3z"/>',
    book: '<path d="M4 19.500A2.500 2.500 0 0 1 6.500 17H20V3H6.500A2.500 2.500 0 0 0 4 5.500v14z"/><path d="M6.500 17A2.500 2.500 0 0 0 4 19.500 2.500 2.500 0 0 0 6.500 22H20v-5"/>',
    board: '<rect x="3" y="4" width="18" height="12" rx="1.500"/><path d="M8 20l4-4 4 4"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    ball: '<circle cx="12" cy="12" r="9"/><path d="M5.500 5.500c3 3 3 10 0 13M18.500 5.500c-3 3-3 10 0 13M3 12h18"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 21h8M10 17h4"/>',
    clipboard: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
    chat: '<path d="M4 5h16v11H10l-4 4v-4H4V5z"/>',
    heart: '<path d="M12 20s-8-5-8-11a4.500 4.500 0 0 1 8-2.500A4.500 4.500 0 0 1 20 9c0 6-8 11-8 11z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    phone: '<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    pin: '<path d="M12 21s7-6.200 7-11a7 7 0 1 0-14 0c0 4.800 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>',
    calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    fb: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.500 6.500h.01"/>',
    yt: '<rect x="3" y="5" width="18" height="14" rx="4"/><path d="M10 9l5 3-5 3V9z"/>'
  };
  const icon = (n, c = 'w-5 h-5') => n === 'wa'
    ? `<svg class="${c}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="${WA_PATH}"/></svg>`
    : `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[n] || ''}</svg>`;
  const hydrate = (root = document) =>
    $$('i[data-icon]', root).forEach(el => { el.outerHTML = icon(el.dataset.icon, el.dataset.class || 'w-5 h-5'); });

  /* ---------- WhatsApp: enlaces ---------- */
  function wireWA(root = document) {
    $$('[data-wa]', root).forEach(a => {
      a.href = waLink(a.dataset.msg);
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('aria-describedby', 'wa-note');
    });
  }
  $$('[data-wa-display]').forEach(el => { el.textContent = CONFIG.whatsappVisible; });

  /* ---------- Datos ---------- */
  const identity = [
    { ic: 'shield', t: 'Formación en valores', d: 'Respeto, honestidad y responsabilidad guían la convivencia diaria.', more: ['Proyecto de valores en cada grado', 'Servicio comunitario estudiantil'] },
    { ic: 'clock', t: 'Flexibilidad y horarios a tu medida', d: 'Diseñado para que puedas estudiar sin descuidar tu empleo ni tus responsabilidades familiares.', more: ['Horarios adaptados ( sabatinos)', 'Plan de estudios estructurado para avanzar a tu propio ritmo', 'Facilidades y apoyo en la entrega de asignaciones durante semanas de alta carga laboral'] },
    { ic: 'book', t: 'Titulación oficial y certificación', d: 'Obtén tu título con total respaldo legal para acceder a mejores empleos o continuar estudios superiores.', more: ['Título de Bachiller oficial reconocido por el Ministerio de Educación', 'Reconocimiento y acreditación de tus conocimientos y experiencia previa', 'Gestión ágil de notas certificadas y documentos académicos sin burocracia'] },
    { ic: 'users', t: 'Ambiente exclusivo para adultos', d: 'Un espacio de estudio basado en el respeto mutuo, donde compartes clases con personas que tienen tus mismos objetivos e inquietudes.', more: ['Clases integradas únicamente por estudiantes adultos y trabajadores', 'Clima de aula enfocado en la empatía, el intercambio de experiencias y el apoyo mutuo', 'Trato profesional y horizontal por parte de docentes que entienden tu etapa de vida'] }
  ];

  const programs = [
    {
      id: 'book', icon: 'book', grad: 'linear-gradient(135deg,#1E3A8A,#2563EB)',
      t: 'Bachillerato General e Integral', nivel: 'Períodos Semestrales / Modalidad Acelerada',
      d: 'Enfocado en consolidar tus conocimientos para obtener tu título de bachiller, acceder a la universidad o optar a ascensos laborales.',
      incluye: ['Materias fundamentales concentradas en módulos prácticos y directos', 'Formación en ciencias aplicadas, razonamiento matemático y herramientas digitales', 'Orientación y preparación para el ingreso a la educación superior'],
      req: ['Edad correspondiente a la modalidad de adultos (según normativa legal)', 'Cédula de identidad y notas certificadas del último año aprobado', 'Entrevista de ubicación para determinar tu nivel académico']
    },
    {
      id: 'person', icon: 'users', grad: 'linear-gradient(135deg,#78350F,#B45309)',
      t: 'Nivelación e Inserción Acompañada', nivel: 'Reinserción Educativa',
      d: 'Diseñado para quienes llevan tiempo sin estudiar y necesitan un repaso gradual antes de abordar los contenidos del bachillerato.',
      incluye: ['Módulos intensivos de refrescamiento en comprensión lectora, redacción y matemática básica', 'Guías simplificadas y técnicas de estudio adaptadas a adultos', 'Talleres de preparación mental y motivación para la vuelta a las aulas'],
      req: ['Sin límite de años fuera del sistema escolar', 'Entrevista inicial con el equipo de orientación', 'Documentos de escolaridad previa']
    },
    {
      id: 'extra', icon: 'clock', grad: 'linear-gradient(135deg,#0F172A,#0F766E)',
      t: 'Régimen Modular por Asignaturas', nivel: 'Avance Personalizado',
      d: 'Un sistema flexible que te permite cursar y aprobar materias de forma independiente, sin riesgo de perder un año escolar completo si tus turnos de trabajo cambian.',
      incluye: ['Inscripción por materias según el tiempo que tengas disponible', 'Acreditación de asignaturas aprobadas sin fecha de caducidad', 'Reinscripción continua al culminar cada módulo'],
      req: ['Entrevista inicial para diseñar tu ruta de estudio personalizada', 'Cédula de identidad', 'Certificado de las notas o materias previamente aprobadas']
    }
  ];

  const steps = [
    { t: 'Solicitud de información', ic: 'chat', time: 'Respuesta en horario de atención',
      d: 'Escríbenos por WhatsApp o llena el formulario de contacto. Te explicamos la propuesta del liceo, los cupos disponibles y los costos vigentes.',
      need: ['Grado al que aspira el estudiante', 'Un teléfono de contacto', 'Tus preguntas sobre el liceo'], cta: true },
    { t: 'Entrevista y evaluación diagnóstica', ic: 'clipboard', time: 'Aproximadamente 2 horas',
      d: 'El estudiante realiza una evaluación sencilla en matemática y castellano, y la familia conversa con nuestro equipo de orientación.',
      need: ['Asistir con el estudiante y su representante', 'Lápiz, bolígrafo y calculadora', 'Llegar 15 minutos antes'] },
    { t: 'Entrega de requisitos', ic: 'book', time: 'En la fecha indicada por admisiones',
      d: 'Una vez aprobada la evaluación, entregas los documentos del estudiante en la oficina de control de estudios.',
      need: ['Partida de nacimiento y cédula (estudiante y representante)', 'Boletín de notas del año anterior', 'Constancia de buena conducta y fotos tipo carnet'] },
    { t: 'Formalización de matrícula', ic: 'cap', time: 'Un día de gestión',
      d: 'Firmas el compromiso de inscripción, realizas el primer pago y recibes la bienvenida, el horario y la lista de útiles.',
      need: ['Compromiso de inscripción firmado', 'Comprobante del primer pago', 'Datos de contacto actualizados'], last: true }
  ];

  const facilities = [
    { t: 'Laboratorios de ciencias', ic: 'flask', d: 'Química, Biología y Física con material para prácticas guiadas por docentes especialistas.', img: '/src/assets/img/fac_laboratorio.jpg', wide: true },
    { t: 'Sala de computación', ic: 'monitor', d: 'Equipos conectados para programación, ofimática e investigación.', img: '/src/assets/img/fac_computacion.jpg' },
    { t: 'Áreas deportivas', ic: 'ball', d: 'Cancha techada y áreas abiertas para clases, entrenamientos y torneos.', img: '/src/assets/img/fac_deportivas.jpg' },
    { t: 'Biblioteca', ic: 'book', d: 'Colección de consulta, salas de estudio silenciosas y apoyo en tareas de investigación.', img: '/src/assets/img/fac_biblioteca.jpg', wide: true },
    { t: 'Aulas climatizadas', ic: 'board', d: 'Salones cómodos, con buena iluminación y grupos de tamaño manejable.', img: '/src/assets/img/fac_aulas.jpg' },
    { t: 'Salón de usos múltiples', ic: 'users', d: 'Actos cívicos, reuniones de representantes y presentaciones estudiantiles.', img: '/src/assets/img/fac_salon.jpg' },
    { t: 'Espacio de arte y cultura', ic: 'palette', d: 'Taller para música, teatro, danza y artes plásticas.', img: 'https://images.unsplash.com/photo-1580893246395-52aead8960dc?w=800&q=80' }
  ];
  const activities = ['Fútbol sala', 'Baloncesto', 'Voleibol', 'Ajedrez', 'Coro', 'Teatro', 'Danza', 'Robótica', 'Periodismo escolar', 'Debate', 'Brigada ecológica', 'Servicio comunitario'];

  const testimonials = [
    { q: 'Tenía más de 10 años sin estudiar y sentía miedo de no poder con el ritmo. Los profesores entienden tus tiempos, te apoyan en cada paso y la flexibilidad de horarios me permitió graduarme sin descuidar mi trabajo ni a mi familia.', n: 'Carmen Rodríguez', r: 'Egresada, madre de Familia' },
    { q: 'Obtener mi título de bachiller me abrió las puertas al ascenso que llevaba años esperando en mi empresa. La formación fue práctica, directa al grano y me dio la base para inscribirme en la universidad', n: 'Luis Hernández', r: 'Egresado, estudiante universitario' },
    { q: 'Estudiar aquí me demostró que nunca es tarde para superarse. La modalidad de clases se adaptó perfectamente a mi jornada laboral y hoy cuento con las herramientas para seguir impulsando mi emprendimiento', n: 'Marisol Pérez', r: 'Egresada, emprendedora' },
    { q: 'Trabajo a tiempo completo y pensaba que no tendría tiempo para estudiar. El horario se adaptó perfectamente a mi jornada y los profesores siempre estuvieron dispuestos a orientarme. Graduarme no solo me abrió puertas en el trabajo, sino que me permitió ser un ejemplo para mis hijos.', n: 'Andrea Gómez', r: 'Egresada, madre trabajadora ' }
  
  
  ];

  /* ---------- Identidad (tarjetas expandibles) ---------- */
  $('#identity-grid').innerHTML = identity.map((c, i) => `
    <article class="card lift p-6 flex flex-col h-full">
  <!-- Contenido superior (Icono, Título y Descripción) -->
  <div class="flex-1">
    <span class="grid place-items-center w-12 h-12 rounded-xl bg-soft text-head">${icon(c.ic, 'w-6 h-6')}</span>
    <h4 class="mt-4 text-xl font-semibold font-display">${c.t}</h4>
    <p class="mt-1.5 text-mute">${c.d}</p>
  </div>
  
  <!-- Contenido inferior (Botón y Lista desplegable) -->
  <div class="mt-4 pt-3 border-t border-white/10">
    <button type="button" class="id-btn inline-flex items-center gap-2 font-semibold text-head" aria-expanded="false" aria-controls="id-more-${i}">
      <span class="chev">${icon('plus', 'w-4 h-4')}</span><span class="id-label">Ver más</span>
    </button>
    <div class="reveal-more" id="id-more-${i}">
      <div>
        <ul class="pt-3 space-y-2 text-sm" role="list">${c.more.map(m => `<li class="flex gap-2">${icon('check', 'w-4 h-4 text-gold mt-0.5 shrink-0')}${m}</li>`).join('')}</ul>
      </div>
    </div>
  </div>
</article>`).join('');

$('#identity-grid').addEventListener('click', e => {
  const b = e.target.closest('.id-btn');
  if (!b) return;
  const open = b.getAttribute('aria-expanded') !== 'true';
  b.setAttribute('aria-expanded', open);
  $('.id-label', b).textContent = open ? 'Ver menos' : 'Ver más';
});

  /* ---------- Oferta académica ---------- */
  $('#program-grid').innerHTML = programs.map(p => `
    <article class="card lift p-7 flex flex-col">
      <span class="grid place-items-center w-14 h-14 rounded-2xl text-white" style="background:${p.grad}">${icon(p.icon, 'w-7 h-7')}</span>
      <p class="mt-6 text-sm font-semibold text-mute">${p.nivel}</p>
      <h3 class="mt-1 text-2xl font-semibold">${p.t}</h3>
      <p class="mt-3 text-mute">${p.d}</p>
      <h4 class="mt-5 font-semibold">Qué incluye</h4>
      <ul class="mt-2 space-y-2 text-sm" role="list">${p.incluye.map(x => `<li class="flex gap-2">${icon('check', 'w-4 h-4 text-gold mt-0.5 shrink-0')}${x}</li>`).join('')}</ul>
      <h4 class="mt-5 font-semibold">Requisitos básicos</h4>
      <ul class="mt-2 space-y-2 text-sm grow" role="list">${p.req.map(x => `<li class="flex gap-2">${icon('check', 'w-4 h-4 text-head mt-0.5 shrink-0')}${x}</li>`).join('')}</ul>
      
    </article>`).join('');

  /* ---------- Instalaciones ---------- */
  $('#facility-grid').innerHTML = facilities.map((f, k) => `
    <article class="card fac-card lift overflow-hidden flex flex-col ${f.wide ? 'lg:col-span-2' : ''}">
      <div class="fac-art" style="position:relative;overflow:hidden;">
        <img src="${f.img}" alt="${f.t}" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .5s ease;" class="fac-img">
        <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(8,12,28,.72) 0%,rgba(8,12,28,.18) 60%,transparent 100%);"></div>
      </div>
      <div class="p-6">
        <h3 class="text-xl font-semibold flex items-center gap-2"><span class="text-head">${icon(f.ic, 'w-5 h-5')}</span>${f.t}</h3>
        <p class="mt-2 text-mute">${f.d}</p>
      </div>
    </article>`).join('');
  
  /* ---------- Admisiones ---------- */
  function wireTabs(list, onSelect) {
    const tabs = () => $$('[role="tab"]', list);
    list.addEventListener('click', e => { const t = e.target.closest('[role="tab"]'); if (t) onSelect(tabs().indexOf(t)); });
    list.addEventListener('keydown', e => {
      const all = tabs(), i = all.indexOf(document.activeElement);
      if (i < 0) return;
      let n = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % all.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + all.length) % all.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = all.length - 1;
      if (n !== null) { e.preventDefault(); onSelect(n); all[n].focus(); }
    });
  }
  const roadTabs = $('#road-tabs'), roadPanel = $('#road-panel'), roadFill = $('#road-fill');
  roadTabs.innerHTML = steps.map((s, i) => `
    <button type="button" role="tab" id="rt-${i}" aria-selected="false" aria-controls="road-panel" tabindex="-1" data-state="todo" class="road-step flex flex-col items-center text-center gap-3 p-3 rounded-2xl">
      <span class="step-dot"><span class="num font-display">${i + 1}</span><span class="ck">${icon('check', 'w-6 h-6')}</span></span>
      <span class="font-semibold leading-snug">${s.t}</span>
    </button>`).join('');
  let curStep = 0;
  function setStep(i) {
    curStep = Math.max(0, Math.min(steps.length - 1, i));
    $$('[role="tab"]', roadTabs).forEach((b, k) => {
      const on = k === curStep;
      b.setAttribute('aria-selected', on);
      b.tabIndex = on ? 0 : -1;
      b.dataset.state = on ? 'active' : (k < curStep ? 'done' : 'todo');
    });
    roadFill.style.width = (curStep / (steps.length - 1) * 100) + '%';
    const s = steps[curStep];
    roadPanel.setAttribute('aria-labelledby', 'rt-' + curStep);
    roadPanel.innerHTML = `
      <div class="grid md:grid-cols-5 gap-8">
        <div class="md:col-span-3">
          <div class="flex items-center gap-4">
            <span class="grid place-items-center w-12 h-12 rounded-xl bg-royal text-white shrink-0">${icon(s.ic, 'w-6 h-6')}</span>
            <h3 class="text-2xl sm:text-3xl font-semibold">Paso ${curStep + 1}: ${s.t}</h3>
          </div>
          <p class="mt-5 text-lg text-mute">${s.d}</p>
          <p class="mt-5 chip">${icon('clock', 'w-4 h-4')} ${s.time}</p>
        </div>
        <div class="md:col-span-2 rounded-2xl bg-soft p-6">
          <h4 class="font-semibold">Ten listo</h4>
          <ul class="mt-3 space-y-2.5" role="list">${s.need.map(n => `<li class="flex gap-2.5 text-sm">${icon('check', 'w-4 h-4 text-gold mt-0.5 shrink-0')}<span>${n}</span></li>`).join('')}</ul>
        </div>
      </div>
      <div class="mt-8 flex flex-wrap items-center justify-between gap-3">
        <button type="button" data-go="-1" class="btn btn-line" ${curStep === 0 ? 'disabled' : ''}>${icon('arrowL', 'w-4 h-4')} Anterior</button>
        <div class="flex flex-wrap gap-3">
          ${s.last ? `<a href="${waLink(CONFIG.whatsappMsg)}"</a>`
                  : `<button type="button" data-go="1" class="btn btn-royal">Siguiente paso ${icon('arrow', 'w-4 h-4')}</button>`}
        </div>
      </div>`;
    wireWA(roadPanel);
  }
  roadPanel.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) setStep(curStep + Number(b.dataset.go)); });
  wireTabs(roadTabs, setStep);
  setStep(0);

  /* ---------- Testimonios (carrusel) ---------- */
  const track = $('#testi-track');
  track.innerHTML = testimonials.map((t, i) => `
    <figure class="card p-7 shrink-0 w-[86%] sm:w-[calc(50%-.75rem)] lg:w-[calc(33.333%-1rem)] flex flex-col" aria-label="Testimonio ${i + 1} de ${testimonials.length}">
      <div class="flex gap-0.5 text-gold" role="img" aria-label="5 de 5 estrellas">${'<span>' + icon('star', 'w-5 h-5').replace('fill="none"', 'fill="currentColor"') + '</span>'.repeat(1)}${('<span>' + icon('star', 'w-5 h-5').replace('fill="none"', 'fill="currentColor"') + '</span>').repeat(4)}</div>
      <blockquote class="mt-4 grow font-display text-lg leading-relaxed">“${t.q}”</blockquote>
      <figcaption class="mt-6 flex items-center gap-3">
        <span class="grid place-items-center w-11 h-11 rounded-full bg-royal text-white font-semibold shrink-0" aria-hidden="true">${t.n.split(' ').map(w => w[0]).join('')}</span>
        <span class="leading-tight"><span class="block font-semibold">${t.n}</span><span class="block text-sm text-mute">${t.r}</span></span>
      </figcaption>
    </figure>`).join('');
  const slide = dir => track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: reduceMotion ? 'auto' : 'smooth' });
  $('#testi-prev').addEventListener('click', () => slide(-1));
  $('#testi-next').addEventListener('click', () => slide(1));

  hydrate();
  wireWA();

  /* ---------- Encabezado ---------- */
  const header = $('#site-header'), menuBtn = $('#menu-btn'), menu = $('#mobile-menu');
  function setMenu(open) {
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    $('#menu-ic-open').classList.toggle('hidden', open);
    $('#menu-ic-close').classList.toggle('hidden', !open);
  }
  menuBtn.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });
  window.addEventListener('resize', () => { if (window.innerWidth >= 768) setMenu(false); });

  const navLinks = $$('.nav-link');
  const sectionIds = ['inicio', 'nosotros', 'oferta', 'instalaciones', 'admisiones', 'testimonios', 'contacto'];
  let ticking = false;
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 8);
    const y = window.scrollY + 140;
    let current = 'inicio';
    sectionIds.forEach(id => { const el = document.getElementById(id); if (el && el.offsetTop <= y) current = id; });
    if (current === 'testimonios') current = 'admisiones';
    navLinks.forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === '#' + current ? 'true' : 'false'));
    ticking = false;
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  document.addEventListener('click', e => { if (e.target.closest('a[data-noop]')) e.preventDefault(); });

  /* ---------- Contadores ---------- */
  const counters = $$('[data-count]');
  function runCounter(el) {
    const target = Number(el.dataset.count), pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    if (reduceMotion) { el.textContent = pre + target + suf; return; }
    const dur = 1400, t0 = performance.now();
    (function tick(t) {
      const p = Math.min(1, (t - t0) / dur), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + Math.round(target * eased) + suf;
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  if ('IntersectionObserver' in window && !reduceMotion) {
    counters.forEach(c => { c.textContent = (c.dataset.prefix || '') + '0' + (c.dataset.suffix || ''); });
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { runCounter(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.6 });
    counters.forEach(c => io.observe(c));
  }
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Avisos ---------- */
  function dismissToast(el) { el.classList.remove('show'); setTimeout(() => el.remove(), 400); }
  function toast(title, msg, type, link) {
    const el = document.createElement('div');
    el.className = 'toast' + (type === 'error' ? ' error' : '');
    el.setAttribute('role', type === 'error' ? 'alert' : 'status');
    el.innerHTML = `
      <span class="${type === 'error' ? 'text-[color:var(--err)]' : 'text-[#128C4A]'} mt-0.5 shrink-0">${icon(type === 'error' ? 'info' : 'check', 'w-6 h-6')}</span>
      <div class="grow min-w-0"><p class="font-semibold"></p><p class="text-sm text-mute mt-0.5"></p></div>
      <button type="button" class="shrink-0 text-mute hover:text-ink" aria-label="Cerrar aviso">${icon('close', 'w-5 h-5')}</button>`;
    $$('p', el)[0].textContent = title;
    $$('p', el)[1].textContent = msg;
    if (link) {
      const a = document.createElement('a');
      a.href = link; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.className = 'mt-2 inline-block font-semibold text-head underline';
      a.textContent = 'Abrir WhatsApp';
      $$('p', el)[1].after(a);
    }
    $('button', el).addEventListener('click', () => dismissToast(el));
    $('#toasts').appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
    setTimeout(() => dismissToast(el), 9000);
  }

  /* ---------- Formulario → WhatsApp ---------- */
  const form = $('#contact-form');
  const rules = {
    nombre: v => {
      v = v.trim();
      if (!v) return 'Escribe tu nombre y apellido.';
      if (v.length < 3) return 'El nombre debe tener al menos 3 caracteres.';
      if (/\d/.test(v)) return 'El nombre no puede contener números.';
      return '';
    },
    telefono: v => {
      const d = v.replace(/\D/g, '');
      if (!v.trim()) return 'Escribe un teléfono de contacto.';
      if (/[^\d\s()+\-.]/.test(v)) return 'Usa solo números, espacios, guiones o el signo +.';
      if (d.length < 10 || d.length > 13) return 'Ingresa un teléfono válido de 10 a 13 dígitos.';
      return '';
    },
    grado: v => v ? '' : 'Selecciona el grado de interés.',
    mensaje: v => {
      v = v.trim();
      if (!v) return 'Escribe un mensaje.';
      if (v.length < 10) return 'El mensaje debe tener al menos 10 caracteres.';
      return '';
    }
  };
  function validateField(id) {
    const el = $('#' + id), msg = rules[id](el.value);
    $('#err-' + id).textContent = msg;
    if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    return !msg;
  }
  const touched = new Set();
  Object.keys(rules).forEach(id => {
    const el = $('#' + id);
    el.addEventListener('blur', () => { touched.add(id); validateField(id); });
    el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', () => { if (touched.has(id)) validateField(id); });
  });
  $('#mensaje').addEventListener('input', e => { $('#count-mensaje').textContent = e.target.value.length + ' / 400'; });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const ids = Object.keys(rules);
    ids.forEach(id => touched.add(id));
    const bad = ids.map(id => [id, validateField(id)]).find(r => !r[1]);
    if (bad) {
      $('#' + bad[0]).focus();
      toast('Revisa el formulario', 'Algunos campos necesitan tu atención antes de continuar.', 'error');
      return;
    }
    const nombre = $('#nombre').value.trim();
    const texto =
      'Hola, mi nombre es ' + nombre + '. Deseo información sobre el proceso de inscripción.\n\n' +
      '• Teléfono: ' + $('#telefono').value.trim() + '\n' +
      '• Grado de interés: ' + $('#grado').value + '\n' +
      '• Mensaje: ' + $('#mensaje').value.trim();
    const url = waLink(texto);

    // Debe ejecutarse dentro del clic para que el navegador no bloquee la ventana.
    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (win) {
      toast('Abriendo WhatsApp', 'Revisa tu mensaje y presiona enviar para completar tu solicitud.', 'success');
    } else {
      toast('Tu mensaje está listo', 'Tu navegador bloqueó la ventana. Usa este enlace para abrir WhatsApp.', 'success', url);
    }
    form.reset();
    touched.clear();
    ids.forEach(id => { $('#err-' + id).textContent = ''; $('#' + id).removeAttribute('aria-invalid'); });
    $('#count-mensaje').textContent = '0 / 400';
  });
})();
