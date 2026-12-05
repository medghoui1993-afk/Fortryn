import type { Dictionary } from "./en";

const fr: Dictionary = {
  meta: {
    title: "Fortryn — Pare-feu et confidentialité Android, sans root",
    description:
      "Choisissez quelles applications accèdent à Internet, comprenez vos connexions et consultez des indicateurs de sécurité clairs. Un pare-feu local pour Android, sans root.",
  },
  nav: {
    features: "Fonctionnalités",
    honesty: "Fonctionnement",
    security: "Sécurité",
    plans: "Offres",
    faq: "FAQ",
    language: "Langue",
  },
  hero: {
    badge: "Android · Sans root",
    title: "Vos applis. Votre réseau. Votre contrôle.",
    subtitle:
      "Fortryn est un pare-feu local pour Android. Choisissez quelles applis accèdent à Internet, voyez ce qui est bloqué et ce qui ne l'est pas, et consultez des indicateurs de sécurité en langage clair.",
    primary: "Bientôt sur Google Play",
    waitlistCta: "Rejoindre la liste d'attente",
    secondary: "Découvrir Fortryn",
    trust: ["Sans root", "Sans compte", "Vos données restent sur votre téléphone"],
  },
  mock: {
    status: "Pare-feu actif",
    statusDetail: "VPN local · aucun serveur distant",
    appsTitle: "Applis",
    wifi: "Wi-Fi",
    mobile: "Mobile",
    apps: ["Social", "Jeu", "Shopping", "Navigateur", "Cartes"],
    summary: "3 applis bloquées",
  },
  pillars: {
    eyebrow: "Fonctionnalités",
    title: "Quatre choses, bien faites",
    items: [
      {
        title: "Contrôle réseau",
        body: "Autorisez ou bloquez Internet par appli, séparément en Wi-Fi et en données mobiles. Appliquez une règle à plusieurs applis d'un coup.",
      },
      {
        title: "Visibilité sur la vie privée",
        body: "Voyez quelles applis se connectent, quand, et quelle règle s'applique — avec les détails techniques seulement si vous le souhaitez.",
      },
      {
        title: "Évaluation de sécurité",
        body: "Examinez les autorisations sensibles, les services d'accessibilité, les administrateurs de l'appareil et les indicateurs de logiciels espions connus.",
      },
      {
        title: "Automatisation intelligente",
        body: "Des profils comme Travail, Sommeil ou Jeu, pour ne pas modifier des dizaines d'applis à la main à chaque fois.",
      },
    ],
  },
  honesty: {
    eyebrow: "Fonctionnement",
    title: "Honnête par conception",
    subtitle:
      "Fortryn utilise le service VPN intégré d'Android pour filtrer le trafic sur votre appareil. Voici précisément ce que cela implique.",
    doesTitle: "Ce que fait Fortryn",
    does: [
      "Filtre le trafic des applis localement — rien n'est envoyé vers un serveur distant",
      "Affiche un état clair : actif, en pause, attention requise ou conflit VPN",
      "Vous indique quand une règle n'a pas pu être appliquée, et pourquoi",
      "Conserve par défaut les règles, journaux et résultats d'analyse sur votre appareil",
    ],
    doesntTitle: "Ce que Fortryn ne prétend pas",
    doesnt: [
      "Il ne peut pas fonctionner en même temps qu'un autre VPN — Android n'en autorise qu'un seul actif",
      "Il ne déchiffre pas le HTTPS et ne lit pas le contenu de vos messages",
      "Ce n'est pas un antivirus complet, et il ne dira jamais que votre téléphone est « sûr à 100 % »",
      "Il n'a besoin ni de root ni de contrôle d'accessibilité sur d'autres applis",
    ],
  },
  security: {
    eyebrow: "Évaluation de sécurité",
    title: "Des indicateurs, pas des verdicts",
    subtitle:
      "Chaque résultat explique pourquoi il compte, ce qui a été vérifié et ce qui n'a pas pu l'être. Rien n'est supprimé ni révoqué automatiquement.",
    checks: [
      { title: "Logiciels espions connus", body: "Paquet et signature comparés à une liste fiable et régulièrement mise à jour." },
      { title: "Autorisations sensibles", body: "Position, caméra, micro, SMS, contacts — et les applis qui les détiennent." },
      { title: "Services d'accessibilité", body: "Services activés et ce qu'ils peuvent faire, sans présumer de mauvaises intentions." },
      { title: "Administrateur de l'appareil", body: "Applis avec droits d'administration ou de propriétaire, et ce qu'elles peuvent contrôler." },
      { title: "Accès spéciaux", body: "Accès aux notifications, superposition et statistiques d'utilisation, remis en contexte." },
      { title: "Source d'installation", body: "Applis installées hors store ou masquées qui méritent un second regard." },
    ],
    note: "Une correspondance est un signal à examiner. L'absence de correspondance ne garantit pas que votre téléphone est sain.",
  },
  plans: {
    eyebrow: "Offres",
    title: "La protection essentielle reste gratuite",
    subtitle: "Pro ajoute un contrôle avancé et supprime les publicités. Les tarifs seront annoncés au lancement.",
    feature: "Fonctionnalité",
    free: "Gratuit",
    pro: "Pro",
    rows: [
      { feature: "Pare-feu par appli", free: "Inclus", pro: "Inclus" },
      { feature: "Règles Wi-Fi / mobile", free: "Inclus", pro: "Inclus" },
      { feature: "Diagnostics", free: "Inclus", pro: "Inclus" },
      { feature: "Règles groupées et filtres", free: "Essentiel", pro: "Avancé" },
      { feature: "Profils et planification", free: "Limité", pro: "Complet" },
      { feature: "Journal du trafic", free: "Résumé", pro: "Historique complet" },
      { feature: "Évaluation de sécurité", free: "Vérifications de base", pro: "Rapports avancés" },
      { feature: "Publicités", free: "Rares, jamais intrusives", pro: "Aucune" },
    ],
    adsNote:
      "Aucune publicité quand vous bloquez une appli, activez le pare-feu ou lisez une alerte de sécurité. Votre liste d'applis et votre trafic ne sont jamais partagés avec des annonceurs.",
  },
  waitlist: {
    eyebrow: "Accès anticipé",
    title: "Soyez parmi les premiers à essayer Fortryn",
    subtitle: "Laissez votre e-mail et nous vous préviendrons à l'ouverture de la bêta. Un seul e-mail au lancement — pas de spam.",
    label: "Adresse e-mail",
    placeholder: "vous@exemple.com",
    button: "Rejoindre",
    sending: "Envoi…",
    success: "Vous êtes inscrit. Nous vous écrirons quand Fortryn sera prêt.",
    invalid: "Veuillez saisir une adresse e-mail valide.",
    error: "Une erreur s'est produite. Veuillez réessayer dans un instant.",
    note: "Nous utilisons votre e-mail uniquement pour vous parler de Fortryn. Vous pouvez demander sa suppression à tout moment. Voir notre politique de confidentialité.",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Des réponses claires",
    items: [
      {
        q: "Pourquoi Fortryn utilise-t-il un VPN ?",
        a: "Le service VPN d'Android est le seul moyen de filtrer le trafic des applis sans root. Le VPN de Fortryn est local : le trafic est filtré sur votre téléphone et n'est envoyé à aucun serveur Fortryn.",
      },
      {
        q: "Puis-je utiliser Fortryn avec mon autre VPN ?",
        a: "Non. Android n'autorise qu'un seul VPN actif à la fois. Fortryn le vérifie avant de démarrer et vous prévient clairement, au lieu de remplacer votre VPN en silence.",
      },
      {
        q: "Va-t-il vider ma batterie ?",
        a: "Le blocage de base est léger. La journalisation détaillée consomme davantage : elle est donc facultative et vous choisissez sa durée de conservation.",
      },
      {
        q: "Pourquoi le pare-feu s'est-il arrêté sur mon téléphone ?",
        a: "Certains fabricants limitent les services en arrière-plan. Fortryn détecte l'arrêt de la protection, explique la cause probable et indique les étapes adaptées à votre appareil.",
      },
      {
        q: "Faut-il un compte ?",
        a: "Non. Les fonctions essentielles fonctionnent sans compte, et vos données restent sur votre appareil.",
      },
    ],
  },
  footer: {
    privacy: "Politique de confidentialité",
    tagline: "Vos applis. Votre réseau. Votre contrôle.",
    principles: "Local d'abord · Sans compte · Aucune inspection du contenu du trafic",
    rights: "© 2026 Fortryn. Tous droits réservés.",
  },
};

export default fr;
