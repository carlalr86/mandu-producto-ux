/* Mandü People & Payroll · navegación compartida
   Arma el menú lateral y la navbar a partir de <body data-modulo data-pantalla>,
   para que las dos pantallas del prototipo usen exactamente la misma navegación. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const fmt = n => n.toLocaleString('es-AR');

  /* ---------- Íconos de línea (trazo 1.8), los mismos de Mandü Hub más los de administración ---------- */
  const ICONS = {
    home: '<path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H14v-6h-4v6H5.5A1.5 1.5 0 0 1 4 19z"/>',
    dash: '<rect x="3.5" y="3.5" width="7" height="9" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="5" rx="1.8"/><rect x="13.5" y="11.5" width="7" height="9" rx="1.8"/><rect x="3.5" y="15.5" width="7" height="5" rx="1.8"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c0-4 3.4-6.5 7.5-6.5s7.5 2.5 7.5 6.5"/>',
    people: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15.5 4.8a3.5 3.5 0 0 1 0 6.4M17.5 14.3c2 .8 3.5 2.9 3.5 5.7"/>',
    'user-plus': '<circle cx="10" cy="8" r="4"/><path d="M3 20.5c0-3.8 3.1-6.5 7-6.5 1.3 0 2.5.3 3.5.8M18 14v6M15 17h6"/>',
    'user-minus': '<circle cx="10" cy="8" r="4"/><path d="M3 20.5c0-3.8 3.1-6.5 7-6.5 1.3 0 2.5.3 3.5.8M15 17h6"/>',
    org: '<rect x="9" y="3.5" width="6" height="5" rx="1.2"/><rect x="3" y="15.5" width="6" height="5" rx="1.2"/><rect x="15" y="15.5" width="6" height="5" rx="1.2"/><path d="M12 8.5V12M6 15.5V12h12v3.5"/>',
    building: '<path d="M5 20.5v-15A1.5 1.5 0 0 1 6.5 4h7A1.5 1.5 0 0 1 15 5.5v15M15 10h3.5a1.5 1.5 0 0 1 1.5 1.5v9M3 20.5h18M8.5 8h3M8.5 12h3M8.5 16h3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
    luggage: '<rect x="5" y="7.5" width="14" height="12" rx="2.5"/><path d="M9 7.5V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2.5M9.5 11.5v4M14.5 11.5v4"/>',
    'cal-x': '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M10 13.2l4 4M14 13.2l-4 4"/>',
    'cal-edit': '<path d="M20.5 11V7.5A2.5 2.5 0 0 0 18 5H6a2.5 2.5 0 0 0-2.5 2.5v10A2.5 2.5 0 0 0 6 20h5M3.5 10h17M8 3v4M16 3v4"/><path d="M14.5 20.5l.5-2.5 4.5-4.5 2 2-4.5 4.5z"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
    layers: '<path d="M12 3.5 3 8l9 4.5L21 8zM3 12l9 4.5 9-4.5M3 16l9 4.5 9-4.5"/>',
    scale: '<path d="M12 4v16.5M7 20.5h10M5 7h14M5 7l-2.5 6a2.8 2.8 0 0 0 5 0zM19 7l-2.5 6a2.8 2.8 0 0 0 5 0z"/>',
    monitor: '<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M8.5 20.5h7M12 16.5v4M7 11h2.5l1.5-2.5 2 4.5 1.5-2H17"/>',
    'file-chart': '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 17v-3M12 17v-5M15 17v-2"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    gear: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    dollar: '<path d="M12 3v18M16.5 7.5c-.6-1.4-2.3-2.2-4.5-2.2-2.6 0-4.4 1.2-4.4 3.2 0 4.6 9.2 2 9.2 6.8 0 2-1.9 3.4-4.8 3.4-2.5 0-4.4-1-5-2.7"/>',
    receipt: '<path d="M6 3.5h12v17l-2.4-1.5-2.4 1.5-1.2-.8-1.2.8L8.4 19 6 20.5zM9 8h6M9 12h6M9 16h3"/>',
    list: '<path d="M8.5 6.5h11M8.5 12h11M8.5 17.5h11M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7h7M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 17.5h.01M12 17.5h.01M15.5 17.5h.01"/>',
    percent: '<path d="M18.5 5.5l-13 13"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>',
    bars: '<path d="M5 20v-6M11 20V10M17 20V5M3 20h18"/>',
    table: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 9.5v10"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    spark: '<path d="M12 2.5l1.9 6a2.5 2.5 0 0 0 1.6 1.6l6 1.9-6 1.9a2.5 2.5 0 0 0-1.6 1.6l-1.9 6-1.9-6a2.5 2.5 0 0 0-1.6-1.6l-6-1.9 6-1.9a2.5 2.5 0 0 0 1.6-1.6z"/>',
    bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>',
    help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.2 1-1.2 1.9M12 16.8v.2"/>',
    grid: '<path d="M5 5h.01M12 5h.01M19 5h.01M5 12h.01M12 12h.01M19 12h.01M5 19h.01M12 19h.01M19 19h.01" stroke-width="3"/>',
    db: '<ellipse cx="12" cy="6" rx="7" ry="2.8"/><path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.300 7-2.8V6M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.300 7-2.8v-6"/>',
    sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    download: '<path d="M12 4v11M7.500 11l4.5 4.5 4.5-4.500M5 19.5h14"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chev: '<path d="M9 6l6 6-6 6"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    updown: '<path d="M8 9.500 12 5.500l4 4M8 14.500l4 4 4-4"/>',
    sort: '<path d="M12 19V5M6.500 10.500 12 5l5.500 5.500"/>',
    first: '<path d="M17 6l-6 6 6 6M7 6v12"/>',
    refresh: '<path d="M19.5 12a7.5 7.5 0 0 1-13 5.1M4.5 12a7.5 7.5 0 0 1 13-5.1M17.500 3.500v3.500H14M6.500 20.500V17H10"/>',
    check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
    more: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="2.8"/>',
    ext: '<path d="M14 5h5v5M19 5l-8 8M17 14v4.500a1 1 0 0 1-1 1H5.500a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1H10"/>',
    edit: '<path d="M4 20l1-4.500L16.500 4a2.100 2.100 0 0 1 3 3L8 18.500z"/>',
    panel: '<rect x="3.500" y="4.500" width="17" height="15" rx="2.500"/><path d="M9 4.500v15M14.500 9.500 12 12l2.500 2.500"/>',
    clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>',
    logout: '<path d="M10 4.500H6.500A1.500 1.500 0 0 0 5 6v12a1.500 1.500 0 0 0 1.500 1.500H10M15 8l4 4-4 4M19 12H9.500"/>',
  };
  document.body.insertAdjacentHTML('afterbegin',
    `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(ICONS).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('')}</svg>`);
  const icon = (name, size = 20, cls = '') => `<svg class="ic ${cls}" width="${size}" height="${size}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

  /* ---------- Avisos ---------- */
  document.body.insertAdjacentHTML('beforeend', '<div class="toast" id="toast" role="status"></div><div class="tip" id="tip" role="tooltip"></div>');
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }
  /* Etiqueta flotante: nombres del menú contraído y detalle de los gráficos */
  function tip(html, x, y, mode = 'cursor') {
    const t = $('#tip');
    t.innerHTML = html;
    const w = t.offsetWidth, h = t.offsetHeight;
    let left = mode === 'side' ? x : x + 14, top = mode === 'side' ? y - h / 2 : y + 16;
    left = Math.max(8, Math.min(left, innerWidth - w - 8));
    top = Math.max(8, Math.min(top, innerHeight - h - 8));
    t.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`;
    t.classList.add('show');
  }
  const tipOff = () => $('#tip').classList.remove('show');

  /* ---------- Menú: módulos y pantallas ----------
     People usa los nombres reales del menú del producto; los títulos de grupo son una propuesta.
     En Payroll, los ítems del grupo Nómina siguen siendo supuestos a validar. */
  const OPERACION = { titulo: 'Operación', items: [
    { id: 'masivas', label: 'Operaciones masivas', icon: 'layers' },
    { id: 'procesos', label: 'Procesos generados', icon: 'monitor' },
  ] };
  const INFORMES = { titulo: 'Informes', items: [
    { id: 'reportes', label: 'Reportes', icon: 'file-chart' },
    { id: 'legales', label: 'Informes legales', icon: 'scale' },
  ] };
  const MODULOS = {
    people: {
      nombre: 'People', desc: 'Gestión de personas', icon: 'user', color: 'celeste', href: 'index.html', config: 'Configuración básica',
      grupos: [
        { items: [{ id: 'inicio', label: 'Inicio', icon: 'home', href: 'index.html' }] },
        { titulo: 'Personas', items: [
          { id: 'colaborador', label: 'Colaborador', icon: 'people' },
          { id: 'organizacion', label: 'Organización', icon: 'building' },
          { id: 'organigrama', label: 'Organigrama', icon: 'org' },
        ] },
        { titulo: 'Tiempo y bienestar', items: [
          { id: 'vacaciones', label: 'Vacaciones', icon: 'luggage' },
          { id: 'ausencias', label: 'Ausencias', icon: 'cal-x' },
          { id: 'salud', label: 'Salud ocupacional', icon: 'heart' },
        ] },
        OPERACION,
        INFORMES,
      ],
    },
    payroll: {
      nombre: 'Payroll', desc: 'Liquidaciones, conceptos y nómina', icon: 'dollar', color: 'amarillo', href: 'colaboradores.html', config: 'Configuración',
      grupos: [
        { items: [{ id: 'inicio', label: 'Inicio', icon: 'home' }] },
        { titulo: 'Nómina', items: [
          { id: 'colaboradores', label: 'Colaboradores', icon: 'people', href: 'colaboradores.html' },
          { id: 'liquidaciones', label: 'Liquidaciones', icon: 'receipt' },
          { id: 'conceptos', label: 'Conceptos', icon: 'list' },
          { id: 'simulador', label: 'Simulador de sueldos', icon: 'calc' },
          { id: 'impuestos', label: 'Impuestos y cargas', icon: 'percent' },
        ] },
        OPERACION,
        INFORMES,
      ],
    },
  };
  const PERSONAS = [
    ['76867', 'Gonzalez, María Alejandra'], ['1716', 'Gómez Calcagno, Rocío Mariel'], ['2304', 'Ferreyra, Julián'],
    ['3112', 'Benítez, Lucía'], ['4410', 'Aguirre, Tomás'], ['5027', 'Navarro, Paula'],
  ];

  const app = $('#app'), side = $('#side'), bar = $('#bar');
  const modKey = document.body.dataset.modulo || 'people';
  const pantalla = document.body.dataset.pantalla || 'inicio';
  const mod = MODULOS[modKey];

  /* ---------- Menú lateral ---------- */
  const navItem = it => {
    const on = it.id === pantalla ? ' on' : '';
    const inner = `${icon(it.icon)}<span>${it.label}</span>`;
    return it.href
      ? `<a class="nav-item${on}" href="${it.href}" data-tip="${it.label}"${on ? ' aria-current="page"' : ''}>${inner}</a>`
      : `<button class="nav-item${on}" data-tip="${it.label}" data-toast="${it.label}">${inner}</button>`;
  };
  side.innerHTML = `
    <a class="side-brand" href="index.html" aria-label="Mandü, ir al inicio">
      <img class="full" src="assets/mandu-logo-blanco.svg" alt="Mandü"><img class="iso" src="assets/mandu-isologo-blanco.svg" alt="">
    </a>
    <div class="pop-wrap mod-wrap">
      <button class="mod" data-pop aria-haspopup="true" data-tip="Módulo: ${mod.nombre}">
        <span class="mod-ic ${mod.color}">${icon(mod.icon, 18)}</span>
        <span class="mod-txt"><small>Módulo</small><strong>${mod.nombre}</strong></span>
        ${icon('updown', 16)}
      </button>
      <div class="pop mod-pop">
        <div class="pop-title">Cambiar de módulo</div>
        ${Object.entries(MODULOS).map(([k, m]) => `
          <a class="pop-item" href="${m.href}"><span class="mod-ic ${m.color}">${icon(m.icon, 18)}</span>
            <span><strong>${m.nombre}</strong><small>${m.desc}</small></span>${k === modKey ? icon('check', 17) : ''}</a>`).join('')}
        <button class="pop-item" data-toast="Tu Recibo Administrador"><span class="mod-ic menta">${icon('file', 18)}</span>
          <span><strong>Tu Recibo Administrador</strong><small>Recibos y documentos firmados</small></span>${icon('ext', 16)}</button>
      </div>
    </div>
    <nav class="side-nav" aria-label="Menú de ${mod.nombre}">
      ${mod.grupos.map(g => `<div class="nav-group">${g.titulo ? `<div class="nav-title">${g.titulo}</div>` : ''}${g.items.map(navItem).join('')}</div>`).join('')}
    </nav>
    <div class="side-foot">
      <button class="nav-item" data-tip="${mod.config}" data-toast="${mod.config}">${icon('gear')}<span>${mod.config}</span></button>
      <button class="nav-item" id="sideToggle" data-tip="Expandir menú">${icon('panel')}<span>Contraer menú</span></button>
    </div>`;

  /* Expandido por defecto en pantallas anchas; la elección queda guardada */
  const KEY = 'pp-menu';
  const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const setMini = mini => { app.classList.toggle('mini', mini); $('#sideToggle').setAttribute('aria-expanded', String(!mini)); tipOff(); };
  setMini(saved() ? saved() === 'mini' : innerWidth < 1180);
  $('#sideToggle').addEventListener('click', () => {
    const mini = !app.classList.contains('mini');
    setMini(mini);
    try { localStorage.setItem(KEY, mini ? 'mini' : 'full'); } catch {}
  });
  addEventListener('resize', () => { if (!saved()) setMini(innerWidth < 1180); });
  side.addEventListener('mouseover', e => {
    const el = e.target.closest('[data-tip]');
    if (!el || !app.classList.contains('mini')) return tipOff();
    const r = el.getBoundingClientRect();
    tip(el.dataset.tip, r.right + 12, r.top + r.height / 2, 'side');
  });
  side.addEventListener('mouseleave', tipOff);

  /* ---------- Navbar ---------- */
  const mac = /Mac|iPhone|iPad/.test(navigator.platform);
  bar.innerHTML = `
    <div class="search pop-wrap" id="search">
      ${icon('search', 18)}
      <input id="q" type="search" placeholder="Buscar colaborador, legajo o pantalla" autocomplete="off" aria-label="Buscar colaborador, legajo o pantalla">
      <kbd>${mac ? '⌘K' : 'Ctrl K'}</kbd>
      <div class="pop search-pop" id="qPop"></div>
    </div>
    <div class="bar-actions">
      <button class="mandi" data-toast="Habla con Mandi" title="Habla con Mandi">${icon('spark', 17, 'fill')}<span>Habla con Mandi</span></button>
      <div class="pop-wrap">
        <button class="icon-btn" data-pop aria-label="Monitor de procesos: 2 en curso" title="Monitor de procesos">${icon('monitor')}<span class="count lima">2</span></button>
        <div class="pop" style="width: 330px">
          <div class="pop-title">Procesos en curso</div>
          <div class="proc"><div class="proc-top"><strong>Liquidación mensual · diciembre</strong><span>64 %</span></div><div class="prog"><i style="width:64%"></i></div><small>Iniciada 10:42 · 966 de 1.509 legajos</small></div>
          <div class="proc"><div class="proc-top"><strong>Importación de novedades</strong><span>En cola</span></div><div class="prog"><i style="width:0"></i></div><small>Empieza al terminar la liquidación</small></div>
          <div class="pop-sep"></div>
          <div class="proc"><div class="proc-top"><strong>Generación de recibos · noviembre</strong><span>Finalizado</span></div><small>Hace 12 minutos · 1.509 recibos</small></div>
          <a class="pop-link" data-toast="Monitor de procesos">Abrir Monitor de procesos ${icon('arrow', 15)}</a>
        </div>
      </div>
      <div class="pop-wrap">
        <button class="icon-btn" data-pop aria-label="Notificaciones: 1 sin leer" title="Notificaciones">${icon('bell')}<span class="count">1</span></button>
        <div class="pop" style="width: 320px">
          <div class="pop-title">Notificaciones</div>
          <button class="pop-item" data-toast="Documentación por vencer"><span class="mod-ic" style="background:var(--naranja)">${icon('clock', 18)}</span><span><strong>3 colaboradores con documentación por vencer</strong><small>Hoy · Gestión de personas</small></span></button>
          <a class="pop-link" data-toast="Notificaciones">Ver todas ${icon('arrow', 15)}</a>
        </div>
      </div>
      <div class="pop-wrap hide-sm">
        <button class="icon-btn" data-pop aria-label="Ayuda" title="Ayuda">${icon('help')}</button>
        <div class="pop">
          <div class="pop-title">Ayuda</div>
          <button class="pop-item" data-toast="Guía de funcionalidades">${icon('file', 18)}<span>Guía de funcionalidades</span></button>
          <button class="pop-item" data-toast="Glosario de definiciones">${icon('list', 18)}<span>Glosario de definiciones</span></button>
          <button class="pop-item" data-toast="Contactar a soporte">${icon('help', 18)}<span>Contactar a soporte</span></button>
        </div>
      </div>
      <div class="pop-wrap hide-sm">
        <button class="icon-btn" data-pop aria-label="Aplicaciones de Mandü" title="Aplicaciones">${icon('grid')}</button>
        <div class="pop" style="width: 320px">
          <div class="pop-title">Aplicaciones</div>
          <div class="apps">
            <button class="pop-item" data-toast="Mandü Hub"><span class="mod-ic lima">${icon('dash', 18)}</span><span><strong>Mandü Hub</strong><small>Desempeño y cultura</small></span></button>
            <a class="pop-item" href="index.html"><span class="mod-ic celeste">${icon('user', 18)}</span><span><strong>People</strong><small>Gestión de personas</small></span></a>
            <a class="pop-item" href="colaboradores.html"><span class="mod-ic amarillo">${icon('dollar', 18)}</span><span><strong>Payroll</strong><small>Nómina</small></span></a>
            <button class="pop-item" data-toast="Tu Recibo Administrador"><span class="mod-ic menta">${icon('file', 18)}</span><span><strong>Tu Recibo</strong><small>Administrador</small></span></button>
          </div>
        </div>
      </div>
      <div class="pop-wrap">
        <button class="user" data-pop aria-label="Cuenta de Analía Gómez"><span class="av">AG</span><span class="name">Analía</span>${icon('down', 15)}</button>
        <div class="pop">
          <div class="pop-item" style="pointer-events:none"><span class="av">AG</span><span><strong>Analía Gómez</strong><small>a.gomez@mandu.com</small></span></div>
          <div class="pop-sep"></div>
          <button class="pop-item" data-toast="Mi perfil">${icon('user', 18)}<span>Mi perfil</span></button>
          <button class="pop-item" data-toast="Preferencias">${icon('sliders', 18)}<span>Preferencias</span></button>
          <button class="pop-item" data-toast="Cerrar sesión">${icon('logout', 18)}<span>Cerrar sesión</span></button>
        </div>
      </div>
      <div class="pop-wrap">
        <button class="base" data-pop aria-label="Base de datos activa" title="Base de datos activa">${icon('db', 17)}<span id="baseName">ART TEST</span><i class="dot"></i></button>
        <div class="pop">
          <div class="pop-title">Base de datos</div>
          ${['ART TEST', 'ART PRODUCCIÓN', 'ART CAPACITACIÓN'].map((b, i) => `
            <button class="pop-item" data-base="${b}">${icon('db', 18)}<span><strong>${b}</strong><small>${i === 0 ? 'Conectada' : 'Disponible'}</small></span>${i === 0 ? icon('check', 17) : ''}</button>`).join('')}
        </div>
      </div>
    </div>`;

  /* Desplegables: uno abierto por vez; se cierran al elegir, con clic afuera o con Esc */
  document.addEventListener('click', e => {
    const trig = e.target.closest('[data-pop]');
    const wrap = e.target.closest('.pop-wrap');
    $$('.pop-wrap.open').forEach(w => { if (w !== wrap) w.classList.remove('open'); });
    if (trig) trig.parentElement.classList.toggle('open');
    else if (e.target.closest('.pop a, .pop button')) wrap?.classList.remove('open');
    const t = e.target.closest('[data-toast]');
    if (t) toast(t.dataset.toast);
    const b = e.target.closest('[data-base]');
    if (b) {
      $('#baseName').textContent = b.dataset.base;
      $$('[data-base]').forEach(x => { x.querySelector('.ic:last-child:not(:first-child)')?.remove(); x.querySelector('small').textContent = 'Disponible'; });
      b.querySelector('small').textContent = 'Conectada';
      b.insertAdjacentHTML('beforeend', icon('check', 17));
      toast(`Base activa: ${b.dataset.base}`);
    }
  });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { $$('.pop-wrap.open').forEach(w => w.classList.remove('open')); document.activeElement?.blur?.(); }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('#q').focus(); }
  });

  /* Buscador global: pantallas de los dos módulos y colaboradores */
  const PANTALLAS = Object.values(MODULOS).flatMap(m => m.grupos.flatMap(g => g.items.map(it => ({ ...it, modulo: m.nombre }))));
  function renderSearch() {
    const q = norm($('#q').value.trim());
    const pant = PANTALLAS.filter(p => !q || norm(p.label).includes(q)).slice(0, q ? 6 : 5);
    const pers = q ? PERSONAS.filter(([leg, nom]) => norm(nom).includes(q) || leg.includes(q)).slice(0, 4) : [];
    let html = '';
    if (pers.length) html += `<div class="pop-title">Colaboradores</div>` + pers.map(([leg, nom]) =>
      `<button class="pop-item" data-toast="Legajo ${leg} · ${nom}"><span class="mod-ic menta">${icon('user', 18)}</span><span><strong>${nom}</strong><small>Legajo ${leg}</small></span></button>`).join('');
    if (pant.length) html += `<div class="pop-title">${q ? 'Pantallas' : 'Ir a'}</div>` + pant.map(p => {
      const inner = `${icon(p.icon, 18)}<span><strong>${p.label}</strong><small>${p.modulo}</small></span>`;
      return p.href ? `<a class="pop-item" href="${p.href}">${inner}</a>` : `<button class="pop-item" data-toast="${p.label} · ${p.modulo}">${inner}</button>`;
    }).join('');
    $('#qPop').innerHTML = html || `<div class="empty">Sin resultados para “${$('#q').value.trim()}”</div>`;
  }
  $('#q').addEventListener('focus', () => { renderSearch(); $('#search').classList.add('open'); });
  $('#q').addEventListener('input', () => { renderSearch(); $('#search').classList.add('open'); });

  window.PP = { $, $$, icon, toast, tip, tipOff, norm, fmt };
})();
