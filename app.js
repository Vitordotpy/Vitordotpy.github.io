// Idioma (PT/EN/ES), telas por idioma, galerias, detecção do sistema e versão mais recente pela API do GitHub.
(function () {
  'use strict';
  const T = {
    en: {
      'skip': 'Skip to content',
      'nav.label': 'Sections', 'nav.features': 'Features', 'nav.compare': 'Free vs. paid', 'nav.privacy': 'Privacy', 'nav.faq': 'FAQ', 'nav.download': 'Download',
      'hero.eyebrow': 'Free · Open source · Windows and Linux',
      'hero.title1': 'What other apps charge for,', 'hero.title2': 'in one. Free.',
      'hero.lead': 'FPS and sensor overlay, hardware monitor, benchmarks, upscaling, screen sharing with friends without a server, animated wallpaper, soundpad and more. No ads, no account, no subscription.',
      'hero.tag.overlay': 'In-game overlay', 'hero.tag.app': 'The app',
      'dl.win': 'Download for Windows', 'dl.linux': 'Linux', 'dl.linux.s': 'experimental · x64', 'dl.free': 'free',
      'cta.more': 'Portable version, requirements and all files',
      'cta.mobile': 'PhantomOverlay is for PC. On your phone? Send the link to yourself:', 'cta.share': 'Send the link', 'cta.copied': 'Link copied',
      'pills.label': 'Highlights', 'pill.1': '100% free', 'pill.2': 'No ads, no account', 'pill.3': 'Open source (MIT)', 'pill.4': 'Windows 10/11 and Linux', 'pill.5': 'English, Portuguese and Spanish', 'pill.6': 'Updates itself',
      'all.kicker': 'Everything in one app', 'all.title': 'One program instead of seven',
      'all.lead': 'Each feature below is usually a separate app, often a paid one. Here they share the same window, the same settings and the same installer.',
      't.overlay': 'FPS overlay', 't.overlay.d': 'FPS, 1% low and sensors on top of your game',
      't.monitor': 'Hardware monitor', 't.monitor.d': 'Every sensor, GPU details and bottlenecks',
      't.bench': 'Benchmarks', 't.bench.d': 'CPU, GPU, ray tracing, memory, disk and stress',
      't.upscale': 'Upscaling', 't.upscale.d': 'FSR 1 and NIS in any game, with frame generation',
      't.share': 'Screen sharing', 't.share.d': 'No server, end-to-end encrypted',
      't.wall': 'Animated wallpaper', 't.wall.d': 'Video, GIFs and shaders behind your icons',
      't.sound': 'Soundpad', 't.sound.d': 'Sounds on a key in Discord and in game',
      't.more': 'Drives and much more', 't.more.d': 'S.M.A.R.T., Disk Mark, network, game library…',
      'new': 'new',
      'ov.kicker': 'Overlay', 'ov.title': 'Your FPS and sensors, on top of your game',
      'ov.lead': 'FPS, frametime, 1% low and a graph, plus GPU, VRAM, CPU, RAM and disk, the way you want it: as a column or a strip, in any corner, with warning and critical colors.',
      'ov.b1': 'Overlay profiles: one for every game and one for each game',
      'ov.b2': 'Shows always, outside the desktop or only while a game is open',
      'ov.b3': 'On Windows, FPS comes from the system itself (ETW), with nothing injected into the game',
      'ov.b4': 'On Linux, the ENABLE FPS IN THIS GAME button sets up MangoHud in one click',
      'ov.b5': 'Ctrl+Shift+O turns it on and off, even in game',
      'mo.kicker': 'Hardware monitor', 'mo.title': 'See everything your PC is doing',
      'mo.lead': 'Temperature, load, clock and power of every part, with history, full graphics card details and a detector that tells you whether your FPS is held back by the GPU, the CPU, memory or heat.',
      'mo.b1': 'Every sensor in real time, with search and filters',
      'mo.b2': 'Readouts next to the clock, on the taskbar (Windows) or the panel (Linux)',
      'mo.b3': 'PC health: the app points out what is getting in the way and helps fix it',
      'mo.b4': 'On Linux, sensors without root',
      'mo.tabs': 'Monitor screens', 'mo.t1': 'Overview', 'mo.t2': 'Sensors', 'mo.t3': 'Graphics card', 'mo.t4': 'Bottleneck',
      'be.kicker': 'Benchmarks and stress test', 'be.title': 'Really test your PC, no license needed',
      'be.lead': 'PHANTOM BENCH renders a 3D scene on the CPU, like the best-known rendering tests, and also measures your graphics card, ray tracing, memory and disk.',
      'be.b1': 'Single-core and multi-core CPU render, game simulation, memory and disk',
      'be.b2': 'Game scene and ray tracing (DXR) on the GPU, with a reliable-result badge (Windows)',
      'be.b3': 'CPU, RAM and GPU stress test that stops on its own at the temperature limit',
      'be.b4': 'Overclock stability check and result history',
      'up.kicker': 'Upscaling', 'up.title': 'More FPS in any game, even the ones without FSR',
      'up.lead': 'Run the game windowed at a lower resolution and PhantomOverlay scales it to full screen with FSR 1 or NIS. Clicks go straight through to the game.',
      'up.b1': 'Optional 2x frame generation (experimental)',
      'up.b2': 'Per-game profile, Ctrl+Shift+U shortcut and live stats (FPS, GPU cost, latency)',
      'up.b3': 'Light: on an RTX 3050, from 960×540 to 1920×1080 FSR costs 0.4 ms per frame',
      'up.b4': 'On Linux, also through gamescope, set per game in the Library',
      'sh2.kicker': 'Screen sharing', 'sh2.title': 'Show your game to friends, with no server in between',
      'sh2.lead': 'Open a room, send the link and you are done: anyone with PhantomOverlay watches in up to 1080p at 60 FPS, with your PC sound, on the same network or over the internet. Everything is end-to-end encrypted with the room key.',
      'sh2.b1': 'Whole screen or just the game window, with GPU video encoding',
      'sh2.b2': 'Viewers can see the host PC sensors on top of the video',
      'sh2.b3': 'Automatic quality: it drops when someone’s network gets worse and comes back on its own',
      'sh2.b4': 'The host sees who is watching and can kick people',
      'sh2.b5': 'No account and no server of ours: the connection is set up through public relays, already encrypted',
      'sh2.tabs': 'Screen sharing screens', 'sh2.t1': 'Watching', 'sh2.t2': 'Hosting',
      'wa.kicker': 'Animated wallpaper', 'wa.title': 'A living desktop that gets out of the way when you play',
      'wa.lead': 'Video, GIF, APNG and animated WebP, images with parallax or slow zoom, and GLSL shaders, behind your desktop icons. Comes with three examples of its own: Aurora, Living gradient and Mountains.',
      'wa.b1': 'Pauses on its own with a full-screen game, a maximized window, on battery or with the screen locked',
      'wa.b2': 'Video decoded by the graphics card, with an FPS limit and the cost on screen',
      'wa.b3': 'One per monitor or one stretched across all of them',
      'wa.b4': 'When you turn it off, your original background comes back: the system wallpaper is never changed',
      'wa.tabs': 'Wallpaper', 'wa.t1': 'On the desktop', 'wa.t2': 'In the app',
      'so.kicker': 'Soundpad', 'so.title': 'One sound per key, together with your voice',
      'so.lead': 'Add sounds (MP3, WAV, OGG, M4A, FLAC, WMA), give each one a global key and pick the PhantomOverlay microphone in Discord or in your game.',
      'so.b1': 'Volume per sound and separate volumes for your voice, for the others and for your headphones',
      'so.b2': 'On Linux, the app creates the virtual microphone itself, no driver needed',
      'so.b3': 'On Windows, it uses a virtual audio cable (installed separately), with step-by-step help on screen',
      'so.b4': 'Your voice only goes through your PC memory: it is never recorded or sent',
      'more.kicker': 'And also', 'more.title': 'The tools you would download one by one',
      'more.1': 'Full S.M.A.R.T. for SATA, NVMe and USB: health, temperature, power-on hours and alerts.',
      'more.2': 'Sequential and random read and write, with real queue depth and no system cache.',
      'more.3t': 'Disk usage', 'more.3': 'A map of what fills your drive, with folder zoom and the biggest files.',
      'more.4t': 'Game library', 'more.4': 'Steam, Epic, GOG and Ubisoft in one place, with a performance profile per game.',
      'more.5t': 'Estimated FPS', 'more.5': 'How the most played games should run on your PC, by resolution and quality.',
      'more.6t': 'Network', 'more.6': 'Latency, jitter, loss, speed and bufferbloat.',
      'more.7t': 'Optimization and startup', 'more.7': 'Startup programs, gaming tweaks and installing essential apps.',
      'more.8t': 'RGB and drivers', 'more.8': 'Lighting integration, drivers and COM ports for Arduino and ESP32 (Windows).',
      'cmp.kicker': 'Free vs. paid', 'cmp.title': 'The bill you won’t have to pay',
      'cmp.caption': 'What PhantomOverlay offers for free and how it usually is in other apps',
      'cmp.h1': 'Feature', 'cmp.h3': 'In other apps',
      'cmp.r1': 'Animated wallpaper (video, GIF, shader)', 'cmp.r2': 'FSR 1 / NIS upscaling and frame generation in any game',
      'cmp.r3': 'Soundpad with global hotkeys', 'cmp.r4': 'Screen sharing at 1080p 60 FPS with sound',
      'cmp.r5': 'CPU, GPU and ray tracing benchmark with history', 'cmp.r6': 'Hardware monitor, overlay and drive tests',
      'cmp.r7': 'No ads and no sign-up', 'cmp.r8': 'Open source',
      'cmp.free': 'Free', 'cmp.paid': 'Paid app', 'cmp.sub': 'Subscription', 'cmp.pro': 'Paid full version', 'cmp.one': 'In one app',
      'cmp.many': '3 or 4 separate apps', 'cmp.yes': 'Yes', 'cmp.some': 'Not always', 'cmp.rare': 'Rarely',
      'cmp.note': 'Compared with what is common in similar apps; some have a limited free version, and prices and plans change.',
      'pv.kicker': 'Privacy and open source', 'pv.title': 'Your PC, your data',
      'pv.1t': 'No account, no tracking', 'pv.1': 'No sign-up, ads or telemetry. The app only talks to the internet to check for updates on GitHub and for the features you use, like the network test.',
      'pv.2t': 'End-to-end encrypted', 'pv.2': 'In screen sharing, video and sound go straight between PCs, encrypted with the room key. Relays only help set up the connection and never see the content. The key never goes into the log.',
      'pv.3t': 'Truly open source', 'pv.3': 'All the code is on GitHub (MIT license). Every release is built by GitHub Actions and ships SHA-256 checksums so you can verify your download.',
      'dl.title': 'Download PhantomOverlay', 'dl.latest': 'Latest version:',
      'dl.win.req': 'Windows 10 or 11, 64-bit. Installs to Program Files, creates shortcuts and updates itself.',
      'dl.linux.req': 'x64, X11 or XWayland. Installs to ~/.local/share without root: make it executable (chmod +x) and open it.',
      'dl.installer': 'Installer', 'dl.portable': 'Portable version', 'dl.exp': 'experimental',
      'dl.notes': 'What’s new in this version', 'dl.code': 'Source code', 'dl.issue': 'Report a problem',
      'dl.official': 'Official downloads only on GitHub. The app runs as administrator on Windows: don’t use copies from other sites.',
      'sk.kicker': 'Also by the same author',
      'sk.tagline': 'Open a game and your mouse switches to the game profile. Close it and it goes back to your everyday one. On its own.',
      'sk.b1': 'Per-game profile: for example 1000 Hz and aiming DPI in game, 500 Hz the rest of the time to save battery',
      'sk.b2': 'V8 and X6 mice, straight through the USB receiver, without the official software open',
      'sk.b3': 'DPI, polling, lighting, buttons, macros and X6 battery',
      'sk.b4': 'Windows and Linux, in six languages, and it updates itself',
      'sk.disclaimer': 'Independent project, not affiliated with the Attack Shark brand.',
      'size.exe': 'installer .exe',
      'faq.title': 'FAQ',
      'faq.q1': 'Is it really free? What’s the catch?', 'faq.a1': 'There is no catch: it is free, with no ads, no account and no "pro" version. The code is open (MIT license) and anyone can check what the app does.',
      'faq.q2': 'Windows said "Windows protected your PC". Is it safe?', 'faq.a2': 'It shows up because the installer doesn’t have a paid code-signing certificate yet. Click "More info" and "Run anyway". Every release includes SHA-256 checksums so you can verify the download.',
      'faq.q3': 'Does it work on Linux?', 'faq.a3': 'Yes, still experimental: sensors without root, overlay on X11 and XWayland, FPS through MangoHud in one click, upscaling, screen sharing, wallpaper (X11) and soundpad with a virtual microphone. Some screens depend on Windows, like drivers and ray tracing.',
      'faq.q4': 'Does the overlay touch the game? What about anti-cheat?', 'faq.a4': 'The overlay is a window on top of the game. On Windows, FPS comes from the system’s own events (ETW), with nothing injected into the game. On Linux, FPS comes from MangoHud, a Vulkan layer that runs with the game. Every game has its own rules: if in doubt, check them.',
      'faq.q5': 'How does screen sharing work without a server?', 'faq.a5': 'On the same network, the PCs find each other. Over the internet, the invite link uses public relays (Nostr) only to set up the connection, already encrypted, and the video goes straight between the PCs; the router opens the port by itself when it can. If a direct connection isn’t possible, another viewer relays it, still end-to-end encrypted.',
      'faq.q6': 'Why does the app ask for administrator rights on Windows?', 'faq.a6': 'To read CPU sensors, drive health and game FPS. For CPU temperature and power, the app offers to install the PawnIO driver in one click.',
      'faq.q7': 'How do I update?', 'faq.a7': 'The app checks GitHub for new versions when it opens and every 12 hours. It lets you know or, if you prefer, downloads, verifies the SHA-256 and updates itself, keeping your settings.',
      'faq.q8': 'I found a problem or have an idea', 'faq.a8': 'Open an issue on GitHub: there are ready-made forms for problems, ideas and questions.',
      'final.title': 'Ready to swap seven apps for one?', 'final.gh': 'See it on GitHub', 'final.gh.s': 'open source · MIT',
      'foot.made': 'Made by', 'foot.license': 'Open source, MIT license.',
      'foot.credits': 'PhantomOverlay is based on ResetExplode; Attack Shark Profile Switcher is based on alexandrewillame’s project.',
      'foot.links': 'Links', 'foot.releases': 'All versions', 'foot.lic': 'License', 'foot.sec': 'Security',
      'alt.heroGame': 'PhantomOverlay overlay on top of a game: 144 FPS, frametime, 1% low, frametime graph and GPU, VRAM, CPU and RAM sensors',
      'alt.dash': 'PhantomOverlay window on the Overview: CPU temperature, a graph of the last minutes and a table with processor, graphics card, memory and drive',
      'alt.dash.short': 'PhantomOverlay Overview', 'alt.sensors': 'Sensors screen with every sensor in real time', 'alt.gpu': 'Graphics card screen with full details and live sensors', 'alt.bottleneck': 'Bottleneck detector with live readings',
      'alt.overlay': 'PhantomOverlay Overlay screen: on/off, when it shows, live preview at 144 FPS and per-game profiles',
      'alt.bench': 'PHANTOM BENCH rendering the test scene on the CPU, with progress and readings during the test',
      'alt.upscale': 'Upscaling screen: engine, live stats, game choice and FSR 1, NIS and linear filters',
      'alt.share': 'Beto watching Ana’s room at 1280×720, with her PC sensors on top of the video', 'alt.shareHost': 'Ana hosting: live preview, 1280×720 at 60 FPS, NVIDIA NVENC encoder and two viewers',
      'alt.desktop': 'The Aurora example running as an animated wallpaper across the whole desktop', 'alt.wallpaper': 'Wallpaper screen with the Aurora, Living gradient and Mountains examples in the library',
      'alt.soundpad': 'Soundpad screen with six sounds, each with its own numpad key and volume',
      'dl.latestShort': 'latest version', 'lb.hint': 'Tap the image to zoom in', 'lb.close': 'Close', 'lb.label': 'Enlarged image',
      'alt.shark2': 'Profile switch notice when a game opens', 'alt.shark1': 'Tray icon menu with the profiles',
    },
    es: {
      'skip': 'Saltar al contenido',
      'nav.label': 'Secciones', 'nav.features': 'Funciones', 'nav.compare': 'Gratis vs. pago', 'nav.privacy': 'Privacidad', 'nav.faq': 'Dudas', 'nav.download': 'Descargar',
      'hero.eyebrow': 'Gratis · Código abierto · Windows y Linux',
      'hero.title1': 'Lo que otras apps cobran,', 'hero.title2': 'en una sola. Gratis.',
      'hero.lead': 'Overlay de FPS y sensores, monitor de hardware, benchmarks, upscaling, compartir pantalla con amigos sin servidor, fondo de pantalla animado, soundpad y más. Sin publicidad, sin cuenta, sin suscripción.',
      'hero.tag.overlay': 'Overlay en el juego', 'hero.tag.app': 'La app',
      'dl.win': 'Descargar para Windows', 'dl.linux': 'Linux', 'dl.linux.s': 'experimental · x64', 'dl.free': 'gratis',
      'cta.more': 'Versión portátil, requisitos y todos los archivos',
      'cta.mobile': 'PhantomOverlay es para PC. ¿Estás en el móvil? Envíate el enlace:', 'cta.share': 'Enviar el enlace', 'cta.copied': 'Enlace copiado',
      'pills.label': 'Destacados', 'pill.1': '100% gratis', 'pill.2': 'Sin publicidad y sin cuenta', 'pill.3': 'Código abierto (MIT)', 'pill.4': 'Windows 10/11 y Linux', 'pill.5': 'Español, inglés y portugués', 'pill.6': 'Se actualiza solo',
      'all.kicker': 'Todo en una sola app', 'all.title': 'Un programa en lugar de siete',
      'all.lead': 'Cada función de abajo suele ser una app aparte, muchas veces de pago. Aquí comparten la misma ventana, la misma configuración y el mismo instalador.',
      't.overlay': 'Overlay de FPS', 't.overlay.d': 'FPS, 1% low y sensores sobre el juego',
      't.monitor': 'Monitor de hardware', 't.monitor.d': 'Todos los sensores, ficha de la GPU y cuello de botella',
      't.bench': 'Benchmarks', 't.bench.d': 'CPU, GPU, ray tracing, memoria, disco y estrés',
      't.upscale': 'Upscaling', 't.upscale.d': 'FSR 1 y NIS en cualquier juego, con generación de cuadros',
      't.share': 'Compartir pantalla', 't.share.d': 'Sin servidor, cifrado de extremo a extremo',
      't.wall': 'Fondo de pantalla animado', 't.wall.d': 'Video, GIF y shaders detrás de los iconos',
      't.sound': 'Soundpad', 't.sound.d': 'Sonidos con una tecla en Discord y en el juego',
      't.more': 'Discos y mucho más', 't.more.d': 'S.M.A.R.T., Disk Mark, red, biblioteca de juegos…',
      'new': 'nuevo',
      'ov.kicker': 'Overlay', 'ov.title': 'Tus FPS y tus sensores, sobre el juego',
      'ov.lead': 'FPS, frametime, 1% low y gráfico, con GPU, VRAM, CPU, RAM y disco, como tú quieras: en columna o en franja, en cualquier esquina, con colores de atención y de alerta.',
      'ov.b1': 'Perfiles de overlay: uno para todos los juegos y uno para cada juego',
      'ov.b2': 'Aparece siempre, fuera del escritorio o solo con un juego abierto',
      'ov.b3': 'En Windows, los FPS vienen del propio sistema (ETW), sin inyectar nada en el juego',
      'ov.b4': 'En Linux, el botón ACTIVAR FPS EN ESTE JUEGO configura MangoHud con un clic',
      'ov.b5': 'El atajo Ctrl+Shift+O lo enciende y apaga, incluso dentro del juego',
      'mo.kicker': 'Monitor de hardware', 'mo.title': 'Mira todo lo que hace tu PC',
      'mo.lead': 'Temperatura, carga, reloj y consumo de cada pieza, con historial, ficha completa de la tarjeta gráfica y un detector que dice si lo que limita tus FPS es la GPU, la CPU, la memoria o el calor.',
      'mo.b1': 'Todos los sensores en tiempo real, con búsqueda y filtros',
      'mo.b2': 'Lecturas junto al reloj, en la barra de tareas (Windows) o en el panel (Linux)',
      'mo.b3': 'Salud del PC: la app señala lo que molesta y ayuda a corregirlo',
      'mo.b4': 'En Linux, sensores sin necesidad de root',
      'mo.tabs': 'Pantallas del monitor', 'mo.t1': 'Resumen', 'mo.t2': 'Sensores', 'mo.t3': 'Tarjeta gráfica', 'mo.t4': 'Cuello de botella',
      'be.kicker': 'Benchmarks y prueba de estrés', 'be.title': 'Prueba tu PC de verdad, sin licencia',
      'be.lead': 'PHANTOM BENCH renderiza una escena 3D en la CPU, como las pruebas de renderizado más conocidas, y también mide la tarjeta gráfica, el ray tracing, la memoria y el disco.',
      'be.b1': 'Render de CPU single-core y multi-core, simulación de juego, memoria y disco',
      'be.b2': 'Escena de juego y ray tracing (DXR) en la GPU, con sello de resultado confiable (Windows)',
      'be.b3': 'Prueba de estrés de CPU, RAM y GPU que se detiene sola al llegar al límite de temperatura',
      'be.b4': 'Verificación de estabilidad del overclock e historial de resultados',
      'up.kicker': 'Upscaling', 'up.title': 'Más FPS en cualquier juego, incluso en los que no tienen FSR',
      'up.lead': 'Ejecuta el juego en ventana a una resolución menor y PhantomOverlay lo amplía a pantalla completa con FSR 1 o NIS. Los clics pasan directo al juego.',
      'up.b1': 'Generación de cuadros 2x opcional (experimental)',
      'up.b2': 'Perfil por juego, atajo Ctrl+Shift+U y mediciones en vivo (FPS, costo en la GPU, latencia)',
      'up.b3': 'Ligero: en una RTX 3050, de 960×540 a 1920×1080 el FSR cuesta 0,4 ms por cuadro',
      'up.b4': 'En Linux, también con gamescope, configurado por juego en la Biblioteca',
      'sh2.kicker': 'Compartir pantalla', 'sh2.title': 'Muestra tu juego a tus amigos, sin servidor de por medio',
      'sh2.lead': 'Abre una sala, envía el enlace y listo: quien tenga PhantomOverlay mira hasta en 1080p y 60 FPS, con el sonido del PC, en la misma red o por internet. Todo cifrado de extremo a extremo con la clave de la sala.',
      'sh2.b1': 'Pantalla completa o solo la ventana del juego, con video por la tarjeta gráfica',
      'sh2.b2': 'Quien mira puede ver los sensores del PC que transmite sobre el video',
      'sh2.b3': 'Calidad automática: baja cuando la red de alguien empeora y vuelve sola',
      'sh2.b4': 'Quien transmite ve quién está mirando y puede expulsar',
      'sh2.b5': 'Sin cuenta y sin servidor nuestro: la conexión se acuerda por relays públicos, ya cifrada',
      'sh2.tabs': 'Pantallas de compartir', 'sh2.t1': 'Quien mira', 'sh2.t2': 'Quien transmite',
      'wa.kicker': 'Fondo de pantalla animado', 'wa.title': 'Un escritorio vivo, que se aparta cuando juegas',
      'wa.lead': 'Video, GIF, APNG y WebP animado, imagen con paralaje o zoom lento y shaders GLSL, detrás de los iconos del escritorio. Trae tres ejemplos propios: Aurora, Degradado vivo y Montañas.',
      'wa.b1': 'Se pausa solo con un juego en pantalla completa, una ventana maximizada, con batería o con la pantalla bloqueada',
      'wa.b2': 'Video decodificado por la tarjeta gráfica, con límite de FPS y el costo en pantalla',
      'wa.b3': 'Uno por monitor o uno solo estirado en todos',
      'wa.b4': 'Al apagarlo, vuelve el fondo original: el fondo del sistema nunca se modifica',
      'wa.tabs': 'Fondo de pantalla', 'wa.t1': 'En el escritorio', 'wa.t2': 'En la app',
      'so.kicker': 'Soundpad', 'so.title': 'Un sonido por tecla, junto con tu voz',
      'so.lead': 'Agrega sonidos (MP3, WAV, OGG, M4A, FLAC, WMA), asigna a cada uno una tecla global y elige el micrófono de PhantomOverlay en Discord o en el juego.',
      'so.b1': 'Volumen por sonido y volúmenes separados para tu voz, para los demás y para tus auriculares',
      'so.b2': 'En Linux, la app crea el micrófono virtual sola, sin driver',
      'so.b3': 'En Windows, usa un cable de audio virtual (instalado aparte), con el paso a paso en pantalla',
      'so.b4': 'Tu voz solo pasa por la memoria del PC: no se graba ni se envía',
      'more.kicker': 'Y además', 'more.title': 'Las herramientas que descargarías una por una',
      'more.1': 'S.M.A.R.T. completo de SATA, NVMe y USB: salud, temperatura, horas de uso y alerta.',
      'more.2': 'Lectura y escritura secuencial y aleatoria, con cola real y sin la caché del sistema.',
      'more.3t': 'Uso del espacio', 'more.3': 'Mapa de lo que ocupa el disco, con zoom por carpeta y los archivos más grandes.',
      'more.4t': 'Biblioteca de juegos', 'more.4': 'Steam, Epic, GOG y Ubisoft en un solo lugar, con perfil de rendimiento por juego.',
      'more.5t': 'FPS estimados', 'more.5': 'Cuánto deberían rendir los juegos más jugados en tu PC, por resolución y calidad.',
      'more.6t': 'Red', 'more.6': 'Latencia, jitter, pérdida, velocidad y bufferbloat.',
      'more.7t': 'Optimización e inicio', 'more.7': 'Programas que abren con el sistema, ajustes para juegos e instalar apps esenciales.',
      'more.8t': 'RGB y drivers', 'more.8': 'Integración de iluminación, drivers y puertos COM para Arduino y ESP32 (Windows).',
      'cmp.kicker': 'Gratis vs. pago', 'cmp.title': 'La cuenta que no vas a tener que pagar',
      'cmp.caption': 'Lo que PhantomOverlay ofrece gratis y cómo suele ser en otras apps',
      'cmp.h1': 'Función', 'cmp.h3': 'En otras apps',
      'cmp.r1': 'Fondo de pantalla animado (video, GIF, shader)', 'cmp.r2': 'Upscaling FSR 1 / NIS y generación de cuadros en cualquier juego',
      'cmp.r3': 'Soundpad con teclas globales', 'cmp.r4': 'Compartir pantalla en 1080p 60 FPS con sonido',
      'cmp.r5': 'Benchmark de CPU, GPU y ray tracing con historial', 'cmp.r6': 'Monitor de hardware, overlay y prueba de discos',
      'cmp.r7': 'Sin publicidad y sin crear cuenta', 'cmp.r8': 'Código abierto',
      'cmp.free': 'Gratis', 'cmp.paid': 'App de pago', 'cmp.sub': 'Suscripción', 'cmp.pro': 'Versión completa de pago', 'cmp.one': 'En una sola app',
      'cmp.many': '3 o 4 apps separadas', 'cmp.yes': 'Sí', 'cmp.some': 'No siempre', 'cmp.rare': 'Rara vez',
      'cmp.note': 'Comparación con lo que es común en apps similares; algunas tienen versión gratuita con límites, y los precios y planes cambian.',
      'pv.kicker': 'Privacidad y código abierto', 'pv.title': 'Tu PC, tus datos',
      'pv.1t': 'Sin cuenta, sin recolección', 'pv.1': 'No hay registro, publicidad ni telemetría. La app solo se conecta a internet para buscar actualizaciones en GitHub y en las funciones que usas, como la prueba de red.',
      'pv.2t': 'Cifrado de extremo a extremo', 'pv.2': 'Al compartir pantalla, el video y el sonido van directo entre los PC, cifrados con la clave de la sala. Los relays solo ayudan a acordar la conexión y nunca ven el contenido. La clave nunca entra en el registro.',
      'pv.3t': 'Código abierto, de verdad', 'pv.3': 'Todo el código está en GitHub (licencia MIT). Cada versión se compila con GitHub Actions y trae el SHA-256 de los archivos para verificar la descarga.',
      'dl.title': 'Descargar PhantomOverlay', 'dl.latest': 'Versión más reciente:',
      'dl.win.req': 'Windows 10 u 11, 64 bits. Se instala en Archivos de programa, crea accesos directos y se actualiza solo.',
      'dl.linux.req': 'x64, X11 o XWayland. Se instala en ~/.local/share sin root: dale permiso de ejecución (chmod +x) y ábrelo.',
      'dl.installer': 'Instalador', 'dl.portable': 'Versión portátil', 'dl.exp': 'experimental',
      'dl.notes': 'Novedades de esta versión', 'dl.code': 'Código fuente', 'dl.issue': 'Reportar un problema',
      'dl.official': 'Descarga oficial solo en GitHub. La app se ejecuta como administrador en Windows: no uses copias de otros sitios.',
      'sk.kicker': 'También del mismo autor',
      'sk.tagline': 'Abres el juego y el mouse pasa al perfil de juego. Lo cierras y vuelve al del día a día. Solo.',
      'sk.b1': 'Perfil por juego: por ejemplo, 1000 Hz y DPI de puntería en el juego, 500 Hz el resto del tiempo para ahorrar batería',
      'sk.b2': 'Mouses V8 y X6, directo por el receptor USB, sin el software oficial abierto',
      'sk.b3': 'DPI, polling, iluminación, botones, macros y batería del X6',
      'sk.b4': 'Windows y Linux, en seis idiomas, y se actualiza solo',
      'sk.disclaimer': 'Proyecto independiente, sin relación con la marca Attack Shark.',
      'size.exe': 'instalador .exe',
      'faq.title': 'Dudas comunes',
      'faq.q1': '¿De verdad es gratis? ¿Cuál es la trampa?', 'faq.a1': 'No hay trampa: es gratis, sin publicidad, sin cuenta y sin versión "pro". El código es abierto (licencia MIT) y cualquiera puede revisar lo que hace la app.',
      'faq.q2': 'Windows mostró "Windows protegió su PC". ¿Es seguro?', 'faq.a2': 'Aparece porque el instalador todavía no tiene una firma digital de pago. Haz clic en "Más información" y "Ejecutar de todas formas". Cada versión trae el SHA-256 de los archivos para verificar la descarga.',
      'faq.q3': '¿Funciona en Linux?', 'faq.a3': 'Sí, todavía como experimental: sensores sin root, overlay en X11 y XWayland, FPS con MangoHud en un clic, upscaling, compartir pantalla, fondo de pantalla (X11) y soundpad con micrófono virtual. Algunas pantallas dependen de Windows, como los drivers y el ray tracing.',
      'faq.q4': '¿El overlay toca el juego? ¿Y el anti-cheat?', 'faq.a4': 'El overlay es una ventana sobre el juego. En Windows, los FPS vienen de eventos del propio sistema (ETW), sin inyectar nada en el juego. En Linux, los FPS vienen de MangoHud, una capa Vulkan que se ejecuta junto con el juego. Cada juego tiene sus reglas: ante la duda, revísalas.',
      'faq.q5': '¿Cómo funciona compartir pantalla sin servidor?', 'faq.a5': 'En la misma red, los PC se encuentran solos. Por internet, el enlace de invitación usa relays públicos (Nostr) solo para acordar la conexión, ya cifrada, y el video va directo entre los PC; el router abre el puerto solo cuando puede. Si no se puede conectar directo, otro espectador lo retransmite, aún cifrado de extremo a extremo.',
      'faq.q6': '¿Por qué la app pide administrador en Windows?', 'faq.a6': 'Para leer los sensores de la CPU, la salud de los discos y los FPS de los juegos. Para la temperatura y el consumo de la CPU, la app ofrece instalar el driver PawnIO con un clic.',
      'faq.q7': '¿Cómo actualizo?', 'faq.a7': 'La app busca versiones nuevas en GitHub al abrirse y cada 12 horas. Te avisa o, si prefieres, descarga, verifica el SHA-256 y se actualiza sola, manteniendo tu configuración.',
      'faq.q8': 'Encontré un problema o tengo una idea', 'faq.a8': 'Abre un issue en GitHub: hay formularios listos para problemas, ideas y dudas.',
      'final.title': '¿Listo para cambiar siete apps por una?', 'final.gh': 'Ver en GitHub', 'final.gh.s': 'código abierto · MIT',
      'foot.made': 'Hecho por', 'foot.license': 'Código abierto, licencia MIT.',
      'foot.credits': 'PhantomOverlay está basado en ResetExplode; Attack Shark Profile Switcher está basado en el proyecto de alexandrewillame.',
      'foot.links': 'Enlaces', 'foot.releases': 'Todas las versiones', 'foot.lic': 'Licencia', 'foot.sec': 'Seguridad',
      'alt.heroGame': 'Overlay de PhantomOverlay sobre un juego: 144 FPS, frametime, 1% low, gráfico de frametime y sensores de GPU, VRAM, CPU y RAM',
      'alt.dash': 'Ventana de PhantomOverlay en el Resumen: temperatura de la CPU, gráfico de los últimos minutos y tabla con procesador, tarjeta gráfica, memoria y disco',
      'alt.dash.short': 'Resumen de PhantomOverlay', 'alt.sensors': 'Pantalla Sensores con todos los sensores en tiempo real', 'alt.gpu': 'Pantalla Tarjeta gráfica con ficha completa y sensores en vivo', 'alt.bottleneck': 'Detector de cuello de botella con lecturas en vivo',
      'alt.overlay': 'Pantalla Overlay de PhantomOverlay: encender y apagar, cuándo aparece, vista previa en vivo a 144 FPS y perfiles por juego',
      'alt.bench': 'PHANTOM BENCH renderizando la escena de prueba en la CPU, con progreso y lecturas durante la prueba',
      'alt.upscale': 'Pantalla Escalado: motor, mediciones en vivo, elección del juego y filtros FSR 1, NIS y lineal',
      'alt.share': 'Beto mirando la Sala de Ana en 1280×720, con los sensores de su PC sobre el video', 'alt.shareHost': 'Ana transmitiendo: vista previa en vivo, 1280×720 a 60 FPS, codificador NVIDIA NVENC y dos espectadores',
      'alt.desktop': 'El ejemplo Aurora como fondo de pantalla animado en todo el escritorio', 'alt.wallpaper': 'Pantalla Fondo de pantalla con los ejemplos Aurora, Degradado vivo y Montañas en la biblioteca',
      'alt.soundpad': 'Pantalla Soundpad con seis sonidos, cada uno con su tecla del teclado numérico y su volumen',
      'dl.latestShort': 'última versión', 'lb.hint': 'Toca la imagen para ampliarla', 'lb.close': 'Cerrar', 'lb.label': 'Imagen ampliada',
      'alt.shark2': 'Aviso de cambio de perfil al abrir un juego', 'alt.shark1': 'Menú del icono en la bandeja con los perfiles',
    },
  };

  // Português é o texto que já está na página (e os alt/aria-label originais).
  const pt = {
    'cta.copied': 'Link copiado', 'size.exe': 'instalador .exe', 'dl.latestShort': 'última versão',
    'alt.sensors': 'Tela Sensores com todos os sensores em tempo real', 'alt.gpu': 'Tela Placa de vídeo com a ficha completa e sensores ao vivo', 'alt.bottleneck': 'Detector de gargalo com leituras ao vivo',
    'alt.shareHost': 'Ana transmitindo: prévia ao vivo, 1280×720 a 60 FPS, codificador NVIDIA NVENC e dois espectadores',
    'alt.wallpaper': 'Tela Papel de parede com os exemplos Aurora, Gradiente vivo e Montanhas na biblioteca',
  };
  document.querySelectorAll('[data-i18n]').forEach(el => { pt[el.dataset.i18n] = el.textContent; });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => { pt[el.dataset.i18nAlt] ??= el.alt; });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { pt[el.dataset.i18nAria] ??= el.getAttribute('aria-label'); });
  T.pt = pt;

  const htmlLang = { pt: 'pt-BR', en: 'en', es: 'es' };
  const t = k => T[lang][k] ?? T.pt[k] ?? '';
  let lang = new URLSearchParams(location.search).get('lang'); // ?lang=en para mandar o link já no idioma
  if (!T[lang]) try { lang = localStorage.getItem('lang'); } catch { /* modo privado */ }
  if (!T[lang]) {
    const nav = (navigator.language || 'pt').slice(0, 2).toLowerCase();
    lang = T[nav] ? nav : 'en';
  }

  // Telas: img/<idioma>/<nome>.webp; "desktop" (papel de parede) não depende do idioma.
  const altOf = { dash: 'alt.dash.short', sensors: 'alt.sensors', gpu: 'alt.gpu', bottleneck: 'alt.bottleneck', 'share-watch': 'alt.share',
                  'share-host': 'alt.shareHost', desktop: 'alt.desktop', wallpaper: 'alt.wallpaper' };
  const shotSrc = name => name === 'desktop' ? 'img/desktop-aurora-anim.webp' : `img/${lang}/${name}.webp`;
  function setShot(img, name) {
    const src = shotSrc(name);
    if (img.getAttribute('src') !== src) img.setAttribute('src', src);
    img.dataset.shot = name;
    // A fonte parada (movimento reduzido) só vale para a animação do papel de parede.
    const source = img.parentElement.tagName === 'PICTURE' ? img.parentElement.querySelector('source') : null;
    if (source) source.srcset = name === 'desktop' ? 'img/desktop-aurora.webp' : src;
    const w = name === 'desktop' ? [1280, 720] : ['dash', 'sensors', 'gpu', 'bottleneck'].includes(name) ? [1320, 840] : name === 'share-host' ? [645, 660] : [1050, 840];
    img.width = w[0]; img.height = w[1];
  }

  function apply(l) {
    lang = l;
    try { localStorage.setItem('lang', l); } catch { /* sem armazenamento */ }
    document.documentElement.lang = htmlLang[l];
    document.querySelectorAll('[data-i18n]').forEach(el => { const v = t(el.dataset.i18n); if (v) el.textContent = v; });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => { const v = t(el.dataset.i18nAlt); if (v) el.alt = v; });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => { const v = t(el.dataset.i18nAria); if (v) el.setAttribute('aria-label', v); });
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    document.querySelectorAll('img[data-shot]').forEach(img => {
      setShot(img, img.dataset.shot);
      if (altOf[img.dataset.shot] && img.closest('[data-gallery]')) img.alt = t(altOf[img.dataset.shot]);
    });
    renderReleases();
    applyOs();
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => apply(b.dataset.lang)));

  // Galerias com abas (setas do teclado trocam de aba)
  document.querySelectorAll('[data-gallery]').forEach(g => {
    const tabs = [...g.querySelectorAll('[role="tab"]')];
    const img = g.querySelector('img[data-shot]');
    const select = (tab, focus) => {
      tabs.forEach(x => { const on = x === tab; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; });
      setShot(img, tab.dataset.shotTab);
      img.alt = t(altOf[tab.dataset.shotTab] || 'alt.dash.short') || tab.textContent;
      if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
      tab.tabIndex = i === 0 ? 0 : -1;
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', e => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length], true); }
      });
    });
  });

  // Sistema: Linux vira o botão principal; no celular, mostra o aviso para mandar o link ao PC.
  const ua = navigator.userAgent || '';
  const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
  const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || (navigator.userAgentData && navigator.userAgentData.mobile);
  const sys = ua + ' ' + platform;
  const os = mobile ? 'mobile' : /Windows|Win32|Win64/i.test(sys) ? 'win' : /Linux|X11|CrOS/i.test(sys) ? 'linux' : /Mac/i.test(sys) ? 'mac' : 'win';
  document.documentElement.dataset.os = os;
  const REL = 'https://github.com/Vitordotpy/PhantomOverlay/releases/latest/download/';
  const files = {
    win: { href: REL + 'PhantomOverlay-Setup-win-x64.exe', icon: '#i-win', label: () => t('dl.win') },
    linux: { href: REL + 'PhantomOverlay-Setup-linux-x64', icon: '#i-linux', label: () => (lang === 'pt' ? 'Baixar para Linux' : lang === 'es' ? 'Descargar para Linux' : 'Download for Linux') },
  };
  function applyOs() {
    const main = os === 'linux' ? 'linux' : 'win', alt = main === 'win' ? 'linux' : 'win';
    document.querySelectorAll('[data-dl]').forEach(box => {
      const a = box.querySelector('.dl-main'), b = box.querySelector('.dl-alt');
      if (!a) return;
      a.href = files[main].href;
      a.querySelector('.os-ic use').setAttribute('href', files[main].icon);
      a.querySelector('.dl-main-label').textContent = files[main].label();
      const meta = a.querySelector('.po-size-win, .po-size-linux');
      if (meta) meta.className = main === 'win' ? 'po-size-win' : 'po-size-linux';
      if (b) {
        b.href = files[alt].href;
        b.querySelector('.os-ic use').setAttribute('href', files[alt].icon);
        b.querySelector('.dl-alt-label').textContent = alt === 'win' ? 'Windows' : 'Linux';
        const s = b.querySelector('.dl-alt-meta');
        s.textContent = alt === 'win' ? 'Windows 10/11 · x64' : t('dl.linux.s');
      }
    });
    renderReleases();
  }
  const note = document.querySelector('.mobile-note');
  if (os === 'mobile' && note) {
    note.hidden = false;
    note.querySelector('.share-btn').addEventListener('click', async () => {
      const url = 'https://vitordotpy.github.io/';
      try {
        if (navigator.share) await navigator.share({ title: 'PhantomOverlay', url });
        else { await navigator.clipboard.writeText(url); note.querySelector('.share-btn span').textContent = t('cta.copied'); }
      } catch { /* cancelado */ }
    });
  }

  // Versão mais recente (API pública do GitHub; se falhar, os links continuam apontando para a última versão)
  const releases = {}, failed = new Set();
  function fmtDate(iso) {
    try { return new Date(iso).toLocaleDateString(htmlLang[lang], { day: 'numeric', month: 'short', year: 'numeric' }); }
    catch { return ''; }
  }
  const mb = bytes => (bytes / 1048576).toLocaleString(htmlLang[lang], { maximumFractionDigits: 0 }) + ' MB';
  function renderReleases() {
    failed.forEach(key => document.querySelectorAll(`.${key}-ver`).forEach(e => { e.textContent = t('dl.latestShort'); }));
    for (const [key, r] of Object.entries(releases)) {
      document.querySelectorAll(`.${key}-ver`).forEach(e => { e.textContent = r.tag_name; });
      document.querySelectorAll(`.${key}-date`).forEach(e => { e.textContent = '· ' + fmtDate(r.published_at); });
      const size = (re, cls) => {
        const a = (r.assets || []).find(x => re.test(x.name));
        if (a) document.querySelectorAll(`.${key}-${cls}`).forEach(e => { e.textContent = mb(a.size); });
      };
      if (key === 'po') {
        size(/Setup-win-x64\.exe$/i, 'size-win'); size(/portable-win-x64\.zip$/i, 'size-winzip');
        size(/Setup-linux-x64$/i, 'size-linux'); size(/portable-linux-x64\.tar\.gz$/i, 'size-linuxtar');
      } else {
        const exe = (r.assets || []).find(a => /\.exe$/i.test(a.name));
        if (exe) document.querySelectorAll('.sh-size-win').forEach(e => { e.textContent = `${t('size.exe')} · ${mb(exe.size)}`; });
      }
    }
  }
  [['po', 'Vitordotpy/PhantomOverlay'], ['sh', 'Vitordotpy/Attack-Shark-Profile-Switcher']].forEach(([key, repo]) => {
    fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } })
      .then(r => r.ok ? r.json() : Promise.reject(r.status))
      .then(j => { releases[key] = j; renderReleases(); })
      .catch(() => { failed.add(key); renderReleases(); });
  });

  // Ampliar capturas (celular: toque para ver no tamanho real e arrastar)
  const lb = document.querySelector('.lightbox');
  if (lb && lb.showModal) {
    const big = lb.querySelector('img');
    document.querySelectorAll('.shot img, .hero-visual img').forEach(img => {
      img.tabIndex = 0;
      const open = () => { big.src = img.currentSrc || img.src; big.alt = img.alt; lb.classList.remove('zoomed'); lb.showModal(); };
      img.addEventListener('click', open);
      img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
    big.addEventListener('click', () => lb.classList.toggle('zoomed'));
    lb.querySelector('.lb-close').addEventListener('click', () => lb.close());
    lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-scroll')) lb.close(); });
  }

  apply(lang);
})();
