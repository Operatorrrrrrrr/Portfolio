/*
 * COMPÉTENCES DE LA PAGE « MES RÉALISATIONS » (reprises du profil LinkedIn)
 *
 * Ajouter une compétence : écrire son nom dans la liste du bon domaine.
 * Ajouter un domaine : copier un bloc { ... } et changer les textes.
 *
 * origine : où la compétence a été acquise. Ligne facultative.
 */
export const competences = [
    {
        domaine: "Systèmes et virtualisation",
        origine: "IPSSI",
        liste: ["Windows Server", "Active Directory", "Services de déploiement Windows", "Linux", "Serveur Linux", "Virtualisation", "VMware", "VMware ESXi", "Proxmox"],
    },
    {
        domaine: "Réseaux et sécurité",
        origine: "IPSSI",
        liste: ["Réseaux Cisco", "SSH", "Cryptographie"],
    },
    {
        domaine: "Programmation et données",
        origine: "IPSSI",
        liste: ["Python", "PHP", "SQL", "Unity", "Git"],
    },
    {
        domaine: "Développement front-end",
        origine: "Développeur front-end chez Orbya Agency",
        liste: ["Développement d'applications web", "Conception front-end", "Codage front-end"],
    },
    {
        domaine: "Langages web",
        liste: ["HTML", "CSS", "JavaScript"],
    },
    {
        domaine: "Secourisme",
        origine: "Stagiaire chez les sapeurs-pompiers, SDIS 77",
        liste: ["Secours"],
    },
];
