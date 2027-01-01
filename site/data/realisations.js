/*
 * TOUT LE CONTENU DE LA PAGE « MES RÉALISATIONS »
 *
 * La page suit l'ordre de ce fichier : un domaine = une section, avec ses
 * compétences puis les réalisations qui les montrent. Le menu se crée tout seul.
 *
 * Ajouter une compétence   : écrire son nom dans la bonne « liste ».
 * Ajouter une réalisation  : copier un bloc { titre: ... } dans « realisations ».
 * Ajouter un domaine       : copier un bloc { id: ... } entier. L'id sert d'adresse
 *                            (projet.html#reseaux) : minuscules, sans accent ni espace.
 *
 * Tout ce qui est écrit ici est public. Le texte est affiché tel quel :
 * les balises HTML ne sont pas interprétées.
 *
 * origine : où la compétence a été acquise, ou le nom du groupe (facultatif)
 * texte   : une phrase sous l'origine, pour un stage par exemple (facultatif)
 * image   : fichier rangé dans site/images/ (1024 x 775, format WebP conseillé)
 * liens   : adresses en https:// uniquement, les autres sont ignorées
 */
export const domaines = [
    {
        id: "reseaux",
        titre: "Réseaux et sécurité",
        competences: [
            { origine: "Réseaux, IPSSI", liste: ["Réseaux Cisco", "CCNA 1", "Cisco Packet Tracer", "VLAN"] },
            { origine: "Outils et protocoles", liste: ["SSH", "DNS", "Wireshark", "Metasploit"] },
            {
                origine: "Contrôle d'intégrité",
                texte: "J'ai codé un outil de contrôle d'intégrité (FIM) en Bash, basé sur des empreintes SHA-256.",
                liste: ["SHA-256", "Bash"],
            },
            { origine: "Certifications", liste: ["Protection des données (CNIL)", "Bases de la cybersécurité (ANSSI)", "Introduction à la cybersécurité (Cisco)"] },
        ],
        realisations: [
            {
                titre: "Simulation Réseau Cisco",
                resume: "Configuration de protocoles (ARP, VLAN, Routage) sous Packet Tracer.",
                technologies: ["CCNA", "Cisco"],
                image: "projet-reseau-cisco.webp",
                imageAlt: "Illustration : routeur Cisco relié à des commutateurs, des ordinateurs et des téléphones",
                details: "J'ai conçu et simulé des architectures réseau sous Cisco Packet Tracer, en configurant des protocoles de couche 2 et 3 tels que VLAN, STP, RIP et OSPF. L'objectif était de reproduire des scénarios réels d'entreprise tout en assurant une segmentation efficace et une bonne tolérance aux pannes. Ces exercices m'ont permis de mieux comprendre le routage dynamique et la communication inter-réseaux.",
                liens: [
                    { texte: "Qu'est-ce qu'un réseau informatique ?", url: "https://fr.wikipedia.org/wiki/R%C3%A9seau_informatique" },
                    { texte: "Qu'est-ce que Cisco Packet Tracer ?", url: "https://fr.wikipedia.org/wiki/Packet_Tracer" },
                ],
            },
        ],
    },
    {
        id: "systemes",
        titre: "Systèmes et virtualisation",
        competences: [
            { origine: "Systèmes, IPSSI", liste: ["Windows Server", "Active Directory", "Services de déploiement Windows", "Linux", "Serveur Linux", "Red Hat"] },
            { origine: "Virtualisation, IPSSI", liste: ["Virtualisation", "VMware", "VMware ESXi", "Proxmox"] },
        ],
        realisations: [
            {
                titre: "Virtualisation de Serveurs",
                resume: "Mise en place d'environnements virtualisés pour optimiser les ressources matérielles.",
                technologies: ["VMware", "Proxmox"],
                image: "projet-virtualisation.webp",
                imageAlt: "Illustration : serveurs virtuels empilés sur un serveur physique",
                details: "J'ai mis en place plusieurs infrastructures virtuelles complètes avec des hyperviseurs comme VMware et Proxmox, incluant la création de serveurs Linux et Windows Server. J'ai configuré les réseaux virtuels, la gestion du stockage et des snapshots afin d'assurer la haute disponibilité et la continuité de service. Des tests sur différents clients légers ont permis de valider la robustesse et la performance de l'environnement.",
                liens: [
                    { texte: "Pourquoi virtualiser ?", url: "https://fr.wikipedia.org/wiki/Virtualisation" },
                    { texte: "Qu'est-ce qu'un hyperviseur ?", url: "https://fr.wikipedia.org/wiki/Hyperviseur" },
                ],
            },
            {
                titre: "Interopérabilité Systèmes",
                resume: "Communication entre environnements hétérogènes (Windows / Linux).",
                technologies: ["Windows", "Linux", "Active Directory"],
                image: "projet-interoperabilite.webp",
                imageAlt: "Illustration : passerelle entre un système Windows et un système Linux",
                details: "J'ai déployé un environnement mixte Windows/Linux avec mise en place d'Active Directory pour la gestion centralisée des utilisateurs. Ce projet m'a permis de comprendre les mécanismes d'authentification, de partage de ressources et d'interconnexion entre systèmes hétérogènes, tout en assurant une sécurité renforcée des échanges.",
                liens: [
                    { texte: "Qu'est-ce qu'un Active Directory ?", url: "https://fr.wikipedia.org/wiki/Active_Directory" },
                ],
            },
        ],
    },
    {
        id: "web",
        titre: "Développement web",
        competences: [
            {
                origine: "Stage chez Orbya Agency, mai à juillet 2026",
                texte: "J'ai pu mener 3 projets web front-end. De la recherche jusqu'au développement de prototypes fonctionnels.",
                liste: ["Conception front-end", "Codage front-end", "Développement d'applications web"],
            },
            { origine: "IPSSI et Studi", liste: ["HTML", "CSS", "JavaScript"] },
            { origine: "IPSSI", liste: ["PHP", "Git"] },
        ],
        realisations: [
            {
                titre: "Roue de la Fortune",
                resume: "Stage chez Orbya Agency : un mini-jeu marketing pour une enseigne.",
                technologies: ["HTML", "CSS", "JavaScript"],
                image: "projet-roue-fortune.webp",
                imageAlt: "Illustration : roue de la fortune reliée à une enveloppe d'e-mail",
                details: "Pendant mon stage, j'ai développé une roue de la fortune en HTML, CSS et JavaScript. J'ai aussi automatisé l'envoi des e-mails liés au jeu.",
                liens: [],
            },
            {
                titre: "Site Vitrine Professionnel",
                resume: "Projet personnel : création d'une interface web moderne et responsive.",
                technologies: ["Responsive", "Design"],
                image: "projet-site-vitrine.webp",
                imageAlt: "Illustration : le même site affiché sur un ordinateur et un téléphone",
                details: "J'ai développé un site web moderne et responsive en utilisant HTML5, CSS Grid, Flexbox et JavaScript. L'objectif était de créer une interface fluide et professionnelle, intégrant un design cohérent et des animations légères. J'ai également optimisé les performances et la compatibilité sur différents navigateurs pour offrir une expérience utilisateur homogène.",
                liens: [
                    { texte: "Qu'est-ce que le langage HTML ?", url: "https://fr.wikipedia.org/wiki/Hypertext_Markup_Language" },
                    { texte: "Et le CSS ?", url: "https://fr.wikipedia.org/wiki/Cascading_Style_Sheets" },
                ],
            },
        ],
    },
    {
        id: "programmation",
        titre: "Programmation",
        competences: [
            { origine: "IPSSI", liste: ["Python", "C", "Unity", "Chiffrement de César"] },
        ],
        realisations: [
            {
                titre: "Assistant Conversationnel",
                resume: "Développement d'un Chatbot intelligent capable de répondre aux questions.",
                technologies: ["Python"],
                image: "projet-assistant-conversationnel.webp",
                imageAlt: "Illustration : visage numérique qui dialogue avec une intelligence artificielle",
                details: "J'ai conçu un chatbot intelligent en Python capable de traiter des requêtes simples grâce à des API et à des modèles de traitement du langage. Le bot peut interagir de façon contextuelle avec l'utilisateur, gérer différentes intentions et adapter ses réponses dynamiquement. Ce projet m'a permis d'approfondir mes compétences en IA, en logique conversationnelle et en intégration API.",
                liens: [
                    { texte: "Qu'est-ce qu'un agent conversationnel ?", url: "https://fr.wikipedia.org/wiki/Agent_conversationnel" },
                    { texte: "Traitement du langage naturel", url: "https://fr.wikipedia.org/wiki/Traitement_automatique_du_langage_naturel" },
                ],
            },
            {
                titre: "Programmation Dynamique",
                resume: "Développement d'un mini-jeu interactif en JavaScript pur.",
                technologies: ["JavaScript", "HTML5"],
                image: "projet-snake.webp",
                imageAlt: "Illustration : jeu Snake sur une grille verte",
                details: "J'ai codé un jeu interactif en JavaScript, intégrant une logique de déplacement dynamique, une détection précise des collisions et un système de score évolutif. Ce projet m'a surtout permis de renforcer mes compétences en algorithmique, en gestion des événements clavier et en manipulation du Document Object Model.",
                liens: [
                    { texte: "Qu'est-ce que le langage JavaScript ?", url: "https://fr.wikipedia.org/wiki/JavaScript" },
                    { texte: "Pourquoi en faire un jeu ?", url: "https://fr.wikipedia.org/wiki/Programmation_de_jeux_vid%C3%A9o" },
                ],
            },
        ],
    },
    {
        id: "donnees",
        titre: "Bases de données",
        competences: [
            { origine: "IPSSI", liste: ["SQL", "MySQL"] },
        ],
        realisations: [
            {
                titre: "Gestion de Base de Données",
                resume: "Conception et administration de bases de données relationnelles SQL.",
                technologies: ["MySQL", "SQL"],
                image: "projet-base-de-donnees.webp",
                imageAlt: "Illustration : tables reliées entre elles dans une base de données",
                details: "J'ai réalisé la conception complète d'une base de données relationnelle à partir d'un cahier des charges : modélisation du schéma et rédaction de requêtes préparées SQL pour optimiser la sécurité et la manipulation des données. J'ai aussi mis en œuvre des index et des vues pour améliorer les performances et simplifier l'extraction d'informations pertinentes.",
                liens: [
                    { texte: "Base de données relationnelle", url: "https://fr.wikipedia.org/wiki/Base_de_donn%C3%A9es_relationnelle" },
                    { texte: "Qu'est-ce que le langage SQL ?", url: "https://fr.wikipedia.org/wiki/SQL" },
                ],
            },
        ],
    },
    {
        id: "secourisme",
        titre: "Secourisme",
        competences: [
            { origine: "Stage chez les sapeurs-pompiers, SDIS 77", liste: ["Secours"] },
        ],
        realisations: [
            {
                titre: "Stage en caserne",
                resume: "Service public, sapeurs-pompiers, de 2022 à 2023.",
                technologies: ["Discipline", "Esprit d'équipe", "Anticipation"],
                image: "projet-secourisme.webp",
                imageAlt: "Illustration : casque de pompier et trousse de secours reliés par un tracé de battements de cœur",
                details: "Cette période de stage m'a beaucoup apporté. J'en ai tiré des enseignements et intégré des valeurs qui me tiennent à cœur. Mon expérience en caserne témoigne de mes qualités humaines : discipline, esprit d'équipe et capacité d'anticipation.",
                liens: [],
            },
        ],
    },
];
