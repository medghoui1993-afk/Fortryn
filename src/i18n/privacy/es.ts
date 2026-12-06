import { CONTACT_EMAIL, type PrivacyPolicy } from "./en";

const es: PrivacyPolicy = {
  metaTitle: "Política de privacidad — Fortryn",
  metaDescription:
    "Cómo trata Fortryn tus datos: local primero, sin cuenta, sin inspección del contenido del tráfico y sin compartir tu lista de apps con anunciantes.",
  title: "Política de privacidad",
  updated: "Última actualización: 6 de diciembre de 2026",
  status:
    "Fortryn aún no se ha lanzado. Esta política describe cómo están diseñados la app y este sitio web para tratar los datos, y se actualizará antes de publicar la app.",
  summaryTitle: "En resumen",
  summary: [
    "Tus reglas de firewall, tu lista de apps, tu registro de tráfico y tus resultados de análisis se quedan en tu teléfono.",
    "La VPN de Fortryn es local. Tu tráfico no pasa por nuestros servidores.",
    "No desciframos HTTPS y nunca leemos el contenido de tus mensajes.",
    "No necesitas una cuenta para las funciones principales.",
    "Nunca vendemos tus datos ni compartimos tu lista de apps o tu tráfico con anunciantes.",
  ],
  tocTitle: "Contenido",
  sections: [
    {
      id: "scope",
      heading: "1. Quiénes somos y qué cubre esta política",
      paragraphs: [
        "Fortryn («nosotros») desarrolla la app Fortryn para Android y gestiona el sitio web fortryn.com. Esta política cubre ambos.",
        "Si una sección se aplica solo a la app o solo al sitio web, lo indica.",
      ],
    },
    {
      id: "on-device",
      heading: "2. Datos que se quedan en tu dispositivo",
      paragraphs: [
        "Para funcionar, la app procesa los siguientes datos. Por defecto se guardan solo en tu teléfono y nunca se nos envían:",
      ],
      bullets: [
        "Las reglas de firewall y perfiles que crees.",
        "La lista de apps instaladas en tu teléfono, para mostrártelas y aplicar tus reglas.",
        "Las entradas del registro de tráfico, si lo activas: hora, app, decisión de la regla y dirección o dominio de destino cuando Android lo proporciona.",
        "Los resultados de la evaluación de seguridad: permisos, accesos especiales, apps de administrador, origen de instalación y coincidencias con listas de stalkerware conocido.",
        "Tus ajustes, como el idioma y el tiempo de conservación del registro.",
      ],
    },
    {
      id: "vpn",
      heading: "3. Cómo funciona la VPN local",
      paragraphs: [
        "Sin root, Android solo permite a las apps filtrar el tráfico de red mediante su servicio VPN. Fortryn usa este servicio de forma local: el tráfico se compara con tus reglas en tu teléfono y luego se deja pasar normalmente o se bloquea.",
        "Fortryn no envía tu tráfico a un servidor VPN remoto, no descifra HTTPS y no lee ni guarda el contenido de lo que navegas, envías o recibes.",
        "Android muestra una notificación permanente mientras la VPN está activa, y puedes detenerla en cualquier momento desde la app o desde los ajustes de Android.",
      ],
    },
    {
      id: "app-list",
      heading: "4. Tu lista de apps instaladas",
      paragraphs: [
        "Mostrar y controlar todas las apps es la función principal de Fortryn, por eso la app solicita permiso para ver todas las apps instaladas (QUERY_ALL_PACKAGES).",
        "Usamos esta lista solo para ofrecer el firewall y la evaluación de seguridad en tu dispositivo. No la vendemos ni la compartimos con servicios de publicidad, analítica ni ningún otro tercero.",
      ],
    },
    {
      id: "your-apps",
      heading: "5. Fortryn y las apps que usas",
      paragraphs: [
        "Fortryn es independiente y no tiene relación con las apps cuyos nombres o logotipos aparecen en nuestro sitio. Solo las mencionamos como ejemplos, porque son las apps que usa la mayoría de la gente.",
        "Fortryn no cambia nada dentro de tus apps, no lee sus mensajes ni sus notificaciones y nunca toca tus cuentas en ellas. Lo único que hace es cortar la conexión a internet de la app que eliges, en las horas que fijas, mediante el permiso de VPN que ofrece Android. Cuando vuelves a activar la app, funciona exactamente como antes.",
        "Así que no necesitas borrar una app ni cerrar sesión en tu cuenta. La conservas entera y decides tú cuándo se conecta.",
      ],
    },
    {
      id: "third-parties",
      heading: "6. Servicios de terceros",
      paragraphs: ["Algunas funciones dependen de servicios de terceros que tratan datos limitados según sus propias políticas de privacidad:"],
      bullets: [
        "Google Play: las descargas, actualizaciones y compras de Pro se realizan a través de Google Play. Google procesa tus datos de pago; nosotros solo recibimos la confirmación del estado de tu compra.",
        "Sin publicidad: Fortryn no incluye ningún SDK de publicidad. Si eso cambiara, actualizaríamos esta política primero, y tu lista de apps y tu tráfico seguirían sin compartirse nunca con anunciantes.",
        "Google Play Integrity (si se activa en una versión futura): puede usarse para comprobar que la app y el dispositivo no han sido manipulados. Google genera las señales y nuestro servidor las verifica; no incluyen tu lista de apps ni tu tráfico.",
      ],
    },
    {
      id: "never",
      heading: "7. Lo que nunca hacemos",
      bullets: [
        "Vender tus datos personales.",
        "Pasar tu lista de apps, registro de tráfico o resultados de análisis a anunciantes o proveedores de analítica.",
        "Inspeccionar el contenido de tu tráfico.",
        "Eliminar apps o revocar permisos automáticamente.",
        "Exigir una cuenta para las funciones principales.",
      ],
    },
    {
      id: "website",
      heading: "8. Este sitio web",
      paragraphs: [
        "fortryn.com está alojado en Vercel. Como la mayoría de los proveedores de alojamiento, Vercel procesa datos técnicos como tu dirección IP, el tipo de navegador y las páginas solicitadas, para servir el sitio y protegerlo contra abusos.",
        "Actualmente el sitio no usa publicidad, analítica ni cookies de seguimiento. Tu idioma se detecta a partir de la configuración de idioma de tu navegador y no se guarda.",
        "Si te unes a la lista de espera, guardamos tu correo electrónico, el idioma del sitio que usaste y la fecha de registro, en una base de datos alojada por Supabase en la Unión Europea (Fráncfort). Solo lo usamos para informarte sobre la beta y el lanzamiento de Fortryn, nunca lo compartimos ni lo vendemos, y lo eliminamos cuando nos lo pidas.",
      ],
    },
    {
      id: "retention",
      heading: "9. Conservación y eliminación",
      bullets: [
        "Tú eliges cuánto tiempo se conserva el registro de tráfico y puedes borrarlo en cualquier momento.",
        "Desinstalar Fortryn elimina todos sus datos de tu teléfono.",
        "Las exportaciones de reglas son archivos que tú creas y controlas. Contienen tus reglas, no tu registro de tráfico.",
      ],
    },
    {
      id: "rights",
      heading: "10. Tus derechos",
      paragraphs: [
        "Según dónde vivas (por ejemplo, conforme al RGPD en Europa, la CCPA en California o las leyes de protección de datos de Arabia Saudí y los Emiratos), puedes tener derecho a acceder, corregir, eliminar u oponerte al tratamiento de tus datos personales.",
        "Como la app guarda tus datos en tu dispositivo, puedes ver y eliminar la mayoría directamente en la app. Para cualquier otra solicitud, contáctanos y responderemos en el plazo que exija la ley.",
      ],
    },
    {
      id: "children",
      heading: "11. Menores",
      paragraphs: [
        "Fortryn no está dirigido a menores de 13 años, y no recopilamos a sabiendas datos personales de ellos.",
      ],
    },
    {
      id: "security",
      heading: "12. Seguridad",
      paragraphs: [
        "Guardar los datos en tu dispositivo por defecto es nuestra principal protección. Cuando algún dato sale de tu dispositivo, se envía mediante conexiones cifradas. Ningún sistema es perfectamente seguro, pero diseñamos Fortryn para recopilar lo mínimo posible.",
      ],
    },
    {
      id: "changes",
      heading: "13. Cambios en esta política",
      paragraphs: [
        "Actualizaremos esta página cuando cambien nuestras prácticas y modificaremos la fecha de arriba. Los cambios importantes también se anunciarán en la app.",
      ],
    },
    {
      id: "contact",
      heading: "14. Contacto",
      paragraphs: [`Para cualquier pregunta o solicitud sobre privacidad, escribe a ${CONTACT_EMAIL}.`],
    },
  ],
};

export default es;
