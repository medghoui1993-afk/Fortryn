import { CONTACT_EMAIL, type PrivacyPolicy } from "./en";

const fr: PrivacyPolicy = {
  metaTitle: "Politique de confidentialité — Fortryn",
  metaDescription:
    "Comment Fortryn traite vos données : local d'abord, sans compte, sans inspection du contenu du trafic, et sans partage de votre liste d'applis avec des annonceurs.",
  title: "Politique de confidentialité",
  updated: "Dernière mise à jour : 6 décembre 2026",
  status:
    "Fortryn n'est pas encore lancé. Cette politique décrit comment l'application et ce site sont conçus pour traiter les données. Elle sera mise à jour avant la sortie de l'application.",
  summaryTitle: "En bref",
  summary: [
    "Vos règles de pare-feu, votre liste d'applis, votre journal de trafic et vos résultats d'analyse restent sur votre téléphone.",
    "Le VPN de Fortryn est local. Votre trafic ne passe pas par nos serveurs.",
    "Nous ne déchiffrons pas le HTTPS et ne lisons jamais le contenu de vos messages.",
    "Aucun compte n'est nécessaire pour les fonctions essentielles.",
    "Nous ne vendons jamais vos données et ne partageons jamais votre liste d'applis ou votre trafic avec des annonceurs.",
  ],
  tocTitle: "Sommaire",
  sections: [
    {
      id: "scope",
      heading: "1. Qui nous sommes et ce que couvre cette politique",
      paragraphs: [
        "Fortryn (« nous ») édite l'application Fortryn pour Android et gère le site fortryn.com. Cette politique couvre les deux.",
        "Lorsqu'une section ne concerne que l'application ou que le site, elle le précise.",
      ],
    },
    {
      id: "on-device",
      heading: "2. Les données qui restent sur votre appareil",
      paragraphs: [
        "Pour fonctionner, l'application traite les données suivantes. Par défaut, elles sont stockées uniquement sur votre téléphone et ne nous sont jamais envoyées :",
      ],
      bullets: [
        "Les règles de pare-feu et profils que vous créez.",
        "La liste des applis installées sur votre téléphone, pour vous les afficher et appliquer vos règles.",
        "Les entrées du journal de trafic, si vous l'activez : heure, appli, décision de la règle, et adresse ou domaine de destination lorsque Android le fournit.",
        "Les résultats de l'évaluation de sécurité : autorisations, accès spéciaux, applis administrateur, source d'installation et correspondances avec des listes de logiciels espions connus.",
        "Vos réglages, comme la langue et la durée de conservation du journal.",
      ],
    },
    {
      id: "vpn",
      heading: "3. Fonctionnement du VPN local",
      paragraphs: [
        "Sans root, Android ne permet aux applis de filtrer le trafic réseau que via son service VPN. Fortryn utilise ce service localement : le trafic est comparé à vos règles sur votre téléphone, puis autorisé normalement ou bloqué.",
        "Fortryn n'envoie pas votre trafic vers un serveur VPN distant, ne déchiffre pas le HTTPS et ne lit ni ne stocke le contenu de ce que vous consultez, envoyez ou recevez.",
        "Android affiche une notification permanente tant que le VPN est actif, et vous pouvez l'arrêter à tout moment depuis l'appli ou les paramètres Android.",
      ],
    },
    {
      id: "app-list",
      heading: "4. Votre liste d'applis installées",
      paragraphs: [
        "Afficher et contrôler toutes les applis est la fonction principale de Fortryn. L'application demande donc l'autorisation de voir toutes les applis installées (QUERY_ALL_PACKAGES).",
        "Nous utilisons cette liste uniquement pour fournir le pare-feu et l'évaluation de sécurité sur votre appareil. Nous ne la vendons pas et ne la partageons avec aucun service de publicité, d'analyse ou autre tiers.",
      ],
    },
    {
      id: "your-apps",
      heading: "5. Fortryn et les applis que vous utilisez",
      paragraphs: [
        "Fortryn est indépendant et n'a aucun lien avec les applis dont les noms ou logos apparaissent sur notre site. Nous les citons seulement comme exemples, parce que ce sont les applis que la plupart des gens utilisent.",
        "Fortryn ne modifie rien dans vos applis, ne lit ni leurs messages ni leurs notifications, et ne touche jamais à vos comptes. Il coupe seulement la connexion internet de l'appli que vous choisissez, aux heures que vous fixez, grâce à l'autorisation VPN fournie par Android. Quand vous réactivez l'appli, elle fonctionne exactement comme avant.",
        "Vous n'avez donc pas besoin de supprimer une appli ni de vous déconnecter de votre compte. Vous la gardez entière, et c'est vous qui décidez quand elle se connecte.",
      ],
    },
    {
      id: "third-parties",
      heading: "6. Services fournis par des tiers",
      paragraphs: ["Certaines fonctions s'appuient sur des services tiers qui traitent des données limitées selon leurs propres politiques :"],
      bullets: [
        "Google Play : téléchargements, mises à jour et achats Pro passent par Google Play. Google traite vos données de paiement ; nous recevons seulement la confirmation du statut de votre achat.",
        "Aucune publicité : Fortryn ne contient aucun SDK publicitaire. Si cela devait changer, nous mettrions d'abord cette politique à jour, et votre liste d'applis et votre trafic ne seraient toujours jamais partagés avec des annonceurs.",
        "Google Play Integrity (si activé dans une version future) : peut servir à vérifier que l'appli et l'appareil n'ont pas été modifiés. Les signaux sont produits par Google et vérifiés par notre serveur ; ils n'incluent ni votre liste d'applis ni votre trafic.",
      ],
    },
    {
      id: "never",
      heading: "7. Ce que nous ne faisons jamais",
      bullets: [
        "Vendre vos données personnelles.",
        "Transmettre votre liste d'applis, votre journal de trafic ou vos résultats d'analyse à des annonceurs ou des services d'analyse.",
        "Inspecter le contenu de votre trafic.",
        "Supprimer des applis ou révoquer des autorisations automatiquement.",
        "Exiger un compte pour les fonctions essentielles.",
      ],
    },
    {
      id: "website",
      heading: "8. Ce site web",
      paragraphs: [
        "fortryn.com est hébergé par Vercel. Comme la plupart des hébergeurs, Vercel traite des données techniques telles que votre adresse IP, le type de navigateur et les pages demandées, afin de diffuser le site et de le protéger contre les abus.",
        "Le site n'utilise actuellement ni publicité, ni outil d'analyse, ni cookie de suivi. Votre langue est détectée à partir du réglage de langue de votre navigateur et n'est pas enregistrée.",
        "Si vous rejoignez la liste d'attente, nous enregistrons votre adresse e-mail, la langue du site utilisée et la date d'inscription, dans une base de données hébergée par Supabase dans l'Union européenne (Francfort). Nous l'utilisons uniquement pour vous informer de la bêta et du lancement de Fortryn, ne la partageons ni ne la vendons jamais, et la supprimons sur simple demande.",
      ],
    },
    {
      id: "retention",
      heading: "9. Conservation et suppression",
      bullets: [
        "Vous choisissez la durée de conservation du journal de trafic, et pouvez l'effacer à tout moment.",
        "La désinstallation de Fortryn supprime toutes ses données de votre téléphone.",
        "Les exports de règles sont des fichiers que vous créez et contrôlez. Ils contiennent vos règles, pas votre journal de trafic.",
      ],
    },
    {
      id: "rights",
      heading: "10. Vos droits",
      paragraphs: [
        "Selon votre lieu de résidence (par exemple au titre du RGPD en Europe, du CCPA en Californie, ou des lois sur la protection des données en Arabie saoudite et aux Émirats), vous pouvez avoir le droit d'accéder à vos données personnelles, de les rectifier, de les supprimer ou de vous opposer à leur traitement.",
        "Comme l'application conserve vos données sur votre appareil, vous pouvez consulter et supprimer la plupart d'entre elles directement dans l'appli. Pour toute autre demande, contactez-nous : nous répondrons dans les délais prévus par la loi.",
      ],
    },
    {
      id: "children",
      heading: "11. Enfants",
      paragraphs: [
        "Fortryn ne s'adresse pas aux enfants de moins de 13 ans, et nous ne collectons pas sciemment de données personnelles les concernant.",
      ],
    },
    {
      id: "security",
      heading: "12. Sécurité",
      paragraphs: [
        "Conserver les données sur votre appareil par défaut est notre principale protection. Lorsque des données quittent votre appareil, elles transitent par des connexions chiffrées. Aucun système n'est parfaitement sûr, mais nous concevons Fortryn pour collecter le moins possible.",
      ],
    },
    {
      id: "changes",
      heading: "13. Modifications de cette politique",
      paragraphs: [
        "Nous mettrons cette page à jour lorsque nos pratiques changeront, et modifierons la date en haut de page. Les changements importants seront aussi annoncés dans l'appli.",
      ],
    },
    {
      id: "contact",
      heading: "14. Contact",
      paragraphs: [`Pour toute question ou demande relative à la confidentialité, écrivez à ${CONTACT_EMAIL}.`],
    },
  ],
};

export default fr;
