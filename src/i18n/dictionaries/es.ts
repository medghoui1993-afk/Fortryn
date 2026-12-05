import type { Dictionary } from "./en";

const es: Dictionary = {
  meta: {
    title: "Fortryn — Firewall y privacidad para Android, sin root",
    description:
      "Elige qué apps pueden acceder a internet, entiende tus conexiones y revisa indicadores de seguridad claros. Un firewall local para Android, sin root.",
  },
  nav: {
    features: "Funciones",
    honesty: "Cómo funciona",
    security: "Seguridad",
    plans: "Planes",
    faq: "Preguntas",
    language: "Idioma",
  },
  hero: {
    badge: "Android · Sin root",
    title: "Tus apps. Tu red. Tu control.",
    subtitle:
      "Fortryn es un firewall local para Android. Elige qué apps pueden acceder a internet, ve qué está bloqueado y qué no, y revisa indicadores de seguridad en lenguaje sencillo.",
    primary: "Próximamente en Google Play",
    waitlistCta: "Únete a la lista de espera",
    secondary: "Descubre Fortryn",
    trust: ["Sin root", "Sin cuenta", "Tus datos se quedan en tu teléfono"],
  },
  mock: {
    status: "Firewall activo",
    statusDetail: "VPN local · sin servidor remoto",
    appsTitle: "Apps",
    wifi: "Wi-Fi",
    mobile: "Móvil",
    apps: ["Social", "Juego", "Compras", "Navegador", "Mapas"],
    summary: "3 apps bloqueadas",
  },
  pillars: {
    eyebrow: "Funciones",
    title: "Cuatro cosas, bien hechas",
    items: [
      {
        title: "Control de red",
        body: "Permite o bloquea internet por app, por separado en Wi-Fi y datos móviles. Aplica una regla a muchas apps a la vez.",
      },
      {
        title: "Visibilidad de privacidad",
        body: "Mira qué apps se conectan, cuándo y qué regla se aplicó — con detalles técnicos solo cuando los pidas.",
      },
      {
        title: "Evaluación de seguridad",
        body: "Revisa permisos sensibles, servicios de accesibilidad, administradores del dispositivo e indicadores de stalkerware conocido.",
      },
      {
        title: "Automatización inteligente",
        body: "Perfiles como Trabajo, Dormir o Juegos, para no cambiar decenas de apps a mano cada vez.",
      },
    ],
  },
  honesty: {
    eyebrow: "Cómo funciona",
    title: "Honesto por diseño",
    subtitle:
      "Fortryn usa el servicio VPN integrado de Android para filtrar el tráfico en tu dispositivo. Esto es exactamente lo que significa.",
    doesTitle: "Lo que hace Fortryn",
    does: [
      "Filtra el tráfico de las apps localmente — nada se envía a un servidor remoto",
      "Muestra un estado claro: activo, en pausa, requiere atención o conflicto de VPN",
      "Te avisa cuando una regla no se pudo aplicar, y por qué",
      "Guarda por defecto las reglas, registros y resultados en tu dispositivo",
    ],
    doesntTitle: "Lo que Fortryn no promete",
    doesnt: [
      "No puede funcionar a la vez que otra VPN — Android permite una sola VPN activa",
      "No descifra HTTPS ni lee el contenido de tus mensajes",
      "No es un antivirus completo, y nunca dirá que tu teléfono es «100 % seguro»",
      "No necesita root ni control de accesibilidad sobre otras apps",
    ],
  },
  security: {
    eyebrow: "Evaluación de seguridad",
    title: "Indicadores, no veredictos",
    subtitle:
      "Cada resultado explica por qué importa, qué se revisó y qué no se pudo revisar. Nada se elimina ni se revoca automáticamente.",
    checks: [
      { title: "Stalkerware conocido", body: "Paquete y firma comparados con una lista fiable y actualizada con frecuencia." },
      { title: "Permisos sensibles", body: "Ubicación, cámara, micrófono, SMS, contactos — y qué apps los tienen." },
      { title: "Servicios de accesibilidad", body: "Servicios activados y lo que pueden hacer, sin suponer malas intenciones." },
      { title: "Administrador del dispositivo", body: "Apps con permisos de administrador o propietario, y lo que pueden controlar." },
      { title: "Accesos especiales", body: "Acceso a notificaciones, superposición y uso de apps, en contexto." },
      { title: "Origen de instalación", body: "Apps instaladas fuera de la tienda u ocultas que merecen una segunda mirada." },
    ],
    note: "Una coincidencia es una señal para revisar. Que no haya coincidencias no significa que tu teléfono esté limpio.",
  },
  plans: {
    eyebrow: "Planes",
    title: "La protección esencial sigue siendo gratis",
    subtitle: "Pro añade control avanzado y elimina los anuncios. Los precios se anunciarán en el lanzamiento.",
    feature: "Función",
    free: "Gratis",
    pro: "Pro",
    rows: [
      { feature: "Firewall por app", free: "Incluido", pro: "Incluido" },
      { feature: "Reglas Wi-Fi / móvil", free: "Incluido", pro: "Incluido" },
      { feature: "Diagnóstico", free: "Incluido", pro: "Incluido" },
      { feature: "Reglas en bloque y filtros", free: "Básico", pro: "Avanzado" },
      { feature: "Perfiles y horarios", free: "Limitado", pro: "Completo" },
      { feature: "Registro de tráfico", free: "Resumen", pro: "Historial completo" },
      { feature: "Evaluación de seguridad", free: "Comprobaciones básicas", pro: "Informes avanzados" },
      { feature: "Anuncios", free: "Pocos, nunca intrusivos", pro: "Ninguno" },
    ],
    adsNote:
      "Nunca verás anuncios al bloquear una app, activar el firewall o leer una alerta de seguridad. Tu lista de apps y tu tráfico nunca se comparten con anunciantes.",
  },
  waitlist: {
    eyebrow: "Acceso anticipado",
    title: "Sé de los primeros en probar Fortryn",
    subtitle: "Deja tu correo y te avisaremos cuando abra la beta. Un solo correo en el lanzamiento — sin spam.",
    label: "Correo electrónico",
    placeholder: "tu@ejemplo.com",
    button: "Unirme",
    sending: "Enviando…",
    success: "Ya estás en la lista. Te escribiremos cuando Fortryn esté listo.",
    invalid: "Introduce un correo electrónico válido.",
    error: "Algo salió mal. Inténtalo de nuevo en un momento.",
    note: "Solo usamos tu correo para informarte sobre Fortryn. Puedes pedirnos que lo eliminemos en cualquier momento. Consulta nuestra política de privacidad.",
  },
  faq: {
    eyebrow: "Preguntas",
    title: "Respuestas claras",
    items: [
      {
        q: "¿Por qué Fortryn usa una VPN?",
        a: "El servicio VPN de Android es la única forma de filtrar el tráfico de las apps sin root. La VPN de Fortryn es local: el tráfico se filtra en tu teléfono y no se envía a ningún servidor de Fortryn.",
      },
      {
        q: "¿Puedo usar Fortryn con mi otra VPN?",
        a: "No. Android solo permite una VPN activa a la vez. Fortryn lo comprueba antes de iniciarse y te avisa con claridad, en lugar de reemplazar tu VPN sin decírtelo.",
      },
      {
        q: "¿Gastará mi batería?",
        a: "El bloqueo básico es ligero. El registro detallado consume más, por eso es opcional y tú decides cuánto tiempo se guarda.",
      },
      {
        q: "¿Por qué se detuvo el firewall en mi teléfono?",
        a: "Algunos fabricantes limitan los servicios en segundo plano. Fortryn detecta cuándo se detiene la protección, explica la causa probable y muestra los pasos para tu dispositivo.",
      },
      {
        q: "¿Fortryn necesita una cuenta?",
        a: "No. Las funciones principales funcionan sin cuenta y tus datos se quedan en tu dispositivo.",
      },
    ],
  },
  footer: {
    privacy: "Política de privacidad",
    tagline: "Tus apps. Tu red. Tu control.",
    principles: "Local primero · Sin cuenta · Sin inspección del contenido del tráfico",
    rights: "© 2026 Fortryn. Todos los derechos reservados.",
  },
};

export default es;
