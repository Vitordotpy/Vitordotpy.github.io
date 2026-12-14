// Idioma (PT/EN/ES), galeria de telas e versão mais recente de cada programa pela API do GitHub.
(function () {
  const T = {
    en: {
      'nav.phantom': 'PhantomOverlay', 'nav.shark': 'Attack Shark', 'nav.faq': 'FAQ',
      'hero.eyebrow': 'FREE · OPEN SOURCE · NO ADS',
      'hero.title': 'Tools for PC gamers',
      'hero.lead': 'See everything your hardware is doing while you play, test and look after your drives, and let your mouse switch profiles on its own when a game starts.',
      'hero.po': 'Hardware monitor, FPS overlay and benchmarks',
      'hero.shark': 'Automatic mouse profile for every game',
      'po.tagline': 'Hardware monitor, FPS overlay, benchmarks and PC tools in one app.',
      'po.tab.dash': 'Overview', 'po.tab.overlay': 'Overlay', 'po.tab.bench': 'Benchmark',
      'po.f1.t': 'In-game FPS overlay',
      'po.f1.d': 'FPS, frametime, 1% low and GPU, VRAM, CPU and RAM sensors on top of your game, without injecting anything into it. Anywhere on screen, with threshold colors and the font size you want.',
      'po.f2.t': 'Readouts on the taskbar',
      'po.f2.d': 'CPU and GPU temperature and load always visible next to the clock, changing color when things get hot.',
      'po.f3.t': 'Disk Info and Disk Mark',
      'po.f3.d': 'Full S.M.A.R.T. for SATA, NVMe and USB drives, with health, temperature and power-on hours. SEQ and RND speed tests with real queue depth, profiles and history.',
      'po.f4.t': 'Benchmarks and stress test',
      'po.f4.d': 'CPU render, game scene and ray tracing on the GPU, memory and disk. Stress test with a temperature limit and overclock stability checks.',
      'po.f5.t': 'Disk usage',
      'po.f5.d': 'A map of what fills your drive, with folder zoom, colors by file type and a list of the biggest items.',
      'po.f6.t': 'And more',
      'po.f6.d': 'Game library with profiles, bottleneck detector, network test, optimization, startup programs, drivers, RGB lighting and COM ports for Arduino. In Portuguese, English and Spanish, °C or °F.',
      'po.req': 'Windows 10 or 11 (64-bit). Updates itself. Linux is experimental.',
      'dl.title': 'Download', 'dl.latest': 'Latest version:', 'dl.win': 'Download for Windows',
      'dl.linux': 'Linux (experimental)', 'dl.linux.s': 'x64 installer', 'dl.portable': 'Portable version',
      'dl.notes': 'Release notes and all files', 'dl.code': 'Source code', 'dl.issue': 'Report a problem', 'dl.linux.sh': 'install.sh',
      'sh.tagline': 'Open a game and your mouse switches to the game profile. Close it and it goes back to your everyday one. On its own.',
      'sh.f1.t': 'Per-game profile',
      'sh.f1.d': 'E.g. 1000 Hz and aiming DPI in game, 500 Hz the rest of the time to save battery. Detects Steam, Epic and other games.',
      'sh.f2.t': 'V8 and X6',
      'sh.f2.d': 'Talks to the mouse directly through the USB receiver: the official software doesn’t need to stay open.',
      'sh.f3.t': 'Fully configurable',
      'sh.f3.d': 'DPI, polling, lighting, button remapping, keyboard macros and X6 battery, in a tabbed settings window.',
      'sh.f4.t': 'Six languages',
      'sh.f4.d': 'Portuguese, English, Spanish, Chinese, Japanese and Russian. Windows and Linux, and it updates itself.',
      'sh.req': 'Windows 10 or 11, no administrator needed. Linux via install.sh.',
      'sh.disclaimer': 'Independent project, not affiliated with the Attack Shark brand.',
      'faq.title': 'FAQ',
      'faq.q1': 'Windows said "Windows protected your PC". Is it safe?',
      'faq.a1': 'It shows up because the installers don’t have a paid code-signing certificate. Click "More info" and "Run anyway". The code is open, and every PhantomOverlay release includes SHA-256 checksums so you can verify the download.',
      'faq.q2': 'Is it really free?',
      'faq.a2': 'Yes. Both programs are free, ad-free and open source (MIT license).',
      'faq.q3': 'Why does PhantomOverlay ask for administrator rights?',
      'faq.a3': 'To read CPU sensors, drive health and game FPS. For CPU temperature and power, the app offers to install the PawnIO driver with one click.',
      'faq.q4': 'How do I update?',
      'faq.a4': 'Both look for new versions on their own and update while keeping your settings. You can also download again here and install over it.',
      'faq.q5': 'I found a problem or have an idea',
      'faq.a5': 'Open an issue on the program’s GitHub: there are ready-made forms for problems, ideas and questions.',
      'foot.made': 'Made by', 'foot.license': 'Open source, MIT license.',
      'foot.credits': 'PhantomOverlay is based on ResetExplode; Attack Shark Profile Switcher is based on alexandrewillame’s project.',
      'size.exe': 'installer .exe',
    },
    es: {
      'nav.phantom': 'PhantomOverlay', 'nav.shark': 'Attack Shark', 'nav.faq': 'Dudas',
      'hero.eyebrow': 'GRATIS · CÓDIGO ABIERTO · SIN PUBLICIDAD',
      'hero.title': 'Herramientas para quien juega en PC',
      'hero.lead': 'Mira todo lo que hace tu hardware mientras juegas, prueba y cuida tus discos, y deja que el mouse cambie de perfil solo cuando abre el juego.',
      'hero.po': 'Monitor de hardware, overlay de FPS y benchmarks',
      'hero.shark': 'Perfil del mouse automático en cada juego',
      'po.tagline': 'Monitor de hardware, overlay de FPS, benchmarks y herramientas para el PC, en una sola app.',
      'po.tab.dash': 'Resumen', 'po.tab.overlay': 'Overlay', 'po.tab.bench': 'Benchmark',
      'po.f1.t': 'Overlay de FPS en el juego',
      'po.f1.d': 'FPS, frametime, 1% low y sensores de GPU, VRAM, CPU y RAM sobre el juego, sin inyectar nada en él. En cualquier lugar de la pantalla, con colores por límite y el tamaño de fuente que quieras.',
      'po.f2.t': 'Lecturas en la barra de tareas',
      'po.f2.d': 'Temperatura y uso de la CPU y la GPU siempre a la vista junto al reloj, cambiando de color cuando se calienta.',
      'po.f3.t': 'Disk Info y Disk Mark',
      'po.f3.d': 'S.M.A.R.T. completo de SATA, NVMe y USB, con salud, temperatura y horas de uso. Prueba de velocidad SEQ y RND con cola real, perfiles e historial.',
      'po.f4.t': 'Benchmarks y prueba de estrés',
      'po.f4.d': 'Render de CPU, escena de juego y ray tracing en la GPU, memoria y disco. Prueba de estrés con límite de temperatura y verificación de estabilidad del overclock.',
      'po.f5.t': 'Uso del espacio',
      'po.f5.d': 'Mapa de lo que ocupa el disco, con zoom por carpeta, colores por tipo de archivo y la lista de los elementos más grandes.',
      'po.f6.t': 'Y más',
      'po.f6.d': 'Biblioteca de juegos con perfiles, detector de cuello de botella, prueba de red, optimización, programas de inicio, drivers, iluminación RGB y puertos COM para Arduino. En portugués, inglés y español, °C o °F.',
      'po.req': 'Windows 10 u 11 (64 bits). Se actualiza solo. Linux experimental.',
      'dl.title': 'Descargar', 'dl.latest': 'Versión más reciente:', 'dl.win': 'Descargar para Windows',
      'dl.linux': 'Linux (experimental)', 'dl.linux.s': 'instalador x64', 'dl.portable': 'Versión portátil',
      'dl.notes': 'Novedades y todos los archivos', 'dl.code': 'Código fuente', 'dl.issue': 'Reportar un problema', 'dl.linux.sh': 'install.sh',
      'sh.tagline': 'Abres el juego y el mouse pasa al perfil de juego. Lo cierras y vuelve al del día a día. Solo.',
      'sh.f1.t': 'Perfil por juego',
      'sh.f1.d': 'Ej.: 1000 Hz y DPI de puntería en el juego, 500 Hz el resto del tiempo para ahorrar batería. Detecta juegos de Steam, Epic y otros.',
      'sh.f2.t': 'V8 y X6',
      'sh.f2.d': 'Habla directo con el mouse por el receptor USB: el software oficial no necesita quedarse abierto.',
      'sh.f3.t': 'Todo configurable',
      'sh.f3.d': 'DPI, polling, iluminación, botones reasignados, macros de teclado y batería del X6, en una ventana de configuración con pestañas.',
      'sh.f4.t': 'Seis idiomas',
      'sh.f4.d': 'Portugués, inglés, español, chino, japonés y ruso. Windows y Linux, y se actualiza solo.',
      'sh.req': 'Windows 10 u 11, sin necesidad de administrador. Linux con install.sh.',
      'sh.disclaimer': 'Proyecto independiente, sin relación con la marca Attack Shark.',
      'faq.title': 'Dudas comunes',
      'faq.q1': 'Windows mostró "Windows protegió su PC". ¿Es seguro?',
      'faq.a1': 'Aparece porque los instaladores no tienen firma digital de pago. Haz clic en "Más información" y "Ejecutar de todas formas". El código es abierto y cada versión de PhantomOverlay trae el SHA-256 de los archivos para verificar la descarga.',
      'faq.q2': '¿De verdad es gratis?',
      'faq.a2': 'Sí. Los dos programas son gratuitos, sin publicidad y de código abierto (licencia MIT).',
      'faq.q3': '¿Por qué PhantomOverlay pide administrador?',
      'faq.a3': 'Para leer los sensores de la CPU, la salud de los discos y los FPS de los juegos. Para la temperatura y el consumo de la CPU, la app ofrece instalar el driver PawnIO con un clic.',
      'faq.q4': '¿Cómo actualizo?',
      'faq.a4': 'Los dos buscan versiones nuevas solos y se actualizan manteniendo tu configuración. También puedes descargar de nuevo aquí e instalar encima.',
      'faq.q5': 'Encontré un problema o tengo una idea',
      'faq.a5': 'Abre un issue en el GitHub del programa: hay formularios listos para problemas, ideas y dudas.',
      'foot.made': 'Hecho por', 'foot.license': 'Código abierto, licencia MIT.',
      'foot.credits': 'PhantomOverlay está basado en ResetExplode; Attack Shark Profile Switcher está basado en el proyecto de alexandrewillame.',
      'size.exe': 'instalador .exe',
    },
  };

  // Português é o texto que já está na página.
  const pt = {};
  document.querySelectorAll('[data-i18n]').forEach(el => { pt[el.dataset.i18n] = el.textContent; });
  T.pt = Object.assign({ 'size.exe': 'instalador .exe' }, pt);

  const htmlLang = { pt: 'pt-BR', en: 'en', es: 'es' };
  let lang = localStorage.getItem('lang');
  if (!T[lang]) {
    const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    lang = T[nav] ? nav : 'en';
  }

  function apply(l) {
    lang = l;
    localStorage.setItem('lang', l);
    document.documentElement.lang = htmlLang[l];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = T[l][el.dataset.i18n] ?? T.pt[el.dataset.i18n];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === l));
    // Telas do app no idioma escolhido (img/en/..., img/es/...; português na raiz de img/)
    const on = document.querySelector('.tabs button.on');
    if (on) shot.src = shotPath(on.dataset.shot);
    renderReleases();
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => apply(b.dataset.lang)));

  // Galeria do PhantomOverlay
  const shot = document.getElementById('po-shot');
  const shotPath = p => lang === 'pt' ? p : p.replace('img/', `img/${lang}/`);
  document.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === b));
    shot.src = shotPath(b.dataset.shot);
    shot.alt = b.textContent;
  }));
  // Pré-carrega as outras telas
  window.addEventListener('load', () => document.querySelectorAll('.tabs button').forEach(b => { new Image().src = shotPath(b.dataset.shot); }));

  // Versão mais recente (API pública do GitHub; se falhar, os links continuam apontando para a última versão)
  const releases = {};
  function fmtDate(iso) {
    try { return new Date(iso).toLocaleDateString(htmlLang[lang], { day: 'numeric', month: 'short', year: 'numeric' }); }
    catch { return ''; }
  }
  function mb(bytes) { return (bytes / 1048576).toLocaleString(htmlLang[lang], { maximumFractionDigits: 0 }) + ' MB'; }
  function renderReleases() {
    for (const [key, r] of Object.entries(releases)) {
      document.querySelectorAll(`.${key}-ver`).forEach(e => { e.textContent = r.tag_name; });
      document.querySelectorAll(`.${key}-date`).forEach(e => { e.textContent = '· ' + fmtDate(r.published_at); });
      const exe = (r.assets || []).find(a => /\.exe$/i.test(a.name));
      if (exe) document.querySelectorAll(`.${key}-size-win`).forEach(e => { e.textContent = `${T[lang]['size.exe']} · ${mb(exe.size)}`; });
    }
  }
  [['po', 'Vitordotpy/PhantomOverlay'], ['sh', 'Vitordotpy/Attack-Shark-Profile-Switcher']].forEach(([key, repo]) => {
    fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } })
      .then(r => r.ok ? r.json() : Promise.reject(r.status))
      .then(j => { releases[key] = j; renderReleases(); })
      .catch(() => document.querySelectorAll(`.${key}-ver`).forEach(e => { e.textContent = '—'; }));
  });

  apply(lang);
})();
