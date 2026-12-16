export type Experience = {
  periode: string;
  poste: string;
  entreprise: string;
  lieu?: string;
  points: string[];
  principale?: boolean;
};

export const EXPERIENCES: Experience[] = [
  {
    periode: "Depuis 2026",
    poste: "Employé commercial, job étudiant",
    entreprise: "ALDI",
    points: ["Mise en rayon, caisse et relation client, en parallèle des études."],
  },
  {
    periode: "Janvier à mars 2026",
    poste: "Développeur logiciel, stage",
    entreprise: "SAÏNA Engineering",
    lieu: "Latresne, Gironde",
    principale: true,
    points: [
      "Développement d'un outil de post-traitement de données.",
      "Architecture du logiciel et gestion des versions.",
      "Installation et administration de Gitea sur le réseau interne.",
    ],
  },
  {
    periode: "Avril 2023 à août 2025",
    poste: "Développeur web, stage puis CDI",
    entreprise: "Sygalin SAS",
    lieu: "Ngaoundéré, Cameroun",
    principale: true,
    points: [
      "Passage d'applications PHP à une architecture avec front-end et back-end séparés.",
      "Refonte du service d'authentification avec des interfaces Vue.js 3 connectées par API.",
      "Authentification centralisée avec SSO.",
      "ERP TV-SAT et marketplace.",
      "Partie serveur d'un service de paiement en ligne avec Laravel.",
      "Interfaces Vue.js et Next.js, tests fonctionnels avec les autres équipes avant la mise en production.",
    ],
  },
];

export type Formation = {
  periode: string;
  titre: string;
  ecole: string;
  detail?: string;
  lien?: { href: string; libelle: string };
};

export const FORMATIONS: Formation[] = [
  {
    periode: "2027 à 2030, à venir",
    titre: "Cycle ingénieur informatique en apprentissage",
    ecole: "CESI, campus d'Angoulême",
    detail: "Titre RNCP40612. Rentrée visée en septembre 2027.",
    lien: {
      href: "/CESI_Fiche-Programme_FISA-Informatique.pdf",
      libelle: "Fiche programme (PDF)",
    },
  },
  {
    periode: "2025 à 2026",
    titre: "Première année du cycle ingénieur",
    ecole: "CESI, campus de Bordeaux",
    detail: ".NET, big data, sécurité des systèmes d'information, IA.",
  },
  {
    periode: "Novembre 2024",
    titre: "Attestation de formation Docker et Ansible",
    ecole: "DevOps Dive, Cameroun",
  },
  {
    periode: "2023 à 2024",
    titre: "Licence professionnelle en génie logiciel",
    ecole: "IUT de Ngaoundéré",
  },
  {
    periode: "2021 à 2023",
    titre: "DUT en génie informatique",
    ecole: "IUT de Ngaoundéré",
  },
  {
    periode: "2020",
    titre: "Baccalauréat TI",
    ecole: "Lycée classique et moderne de Ngaoundéré",
  },
];
