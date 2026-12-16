import { PROFIL } from "./profil";

export type Projet = {
  id: "authentification" | "post-traitement" | "small-url" | "balise";
  titre: string;
  cadre: string;
  contexte: string;
  probleme: string;
  choix: string;
  contribution: string;
  technos: string[];
  code?: string;
};

export const PROJETS: Projet[] = [
  {
    id: "authentification",
    titre: "Refonte du service d'authentification",
    cadre: "Sygalin SAS, entre 2023 et 2025",
    contexte:
      "L'équipe faisait passer des applications PHP vers une architecture où le front-end et le back-end sont séparés.",
    probleme:
      "Le service de connexion avait besoin d'écrans plus ergonomiques, utilisables aussi sur mobile, et détachés du serveur.",
    choix: "Des interfaces en Vue.js 3 qui dialoguent avec le serveur par une API.",
    contribution:
      "Refonte complète des interfaces et de leur liaison avec l'API, et travail sur l'authentification centralisée avec SSO. Chez Sygalin, j'ai aussi travaillé sur un ERP TV-SAT, une marketplace et la partie serveur d'un service de paiement en ligne avec Laravel.",
    technos: ["Vue.js 3", "Next.js", "PHP", "Laravel", "API REST", "SSO"],
  },
  {
    id: "post-traitement",
    titre: "Outil de post-traitement de données",
    cadre: "Stage chez SAÏNA Engineering, 2026",
    contexte: "Un outil interne développé pendant le stage.",
    probleme: "Exploiter des données et les restituer aux personnes qui les utilisent.",
    choix: "Python, avec une architecture logicielle et une gestion des versions posées dès le départ.",
    contribution:
      "Développement de l'outil et définition de son architecture. Les détails techniques restent confidentiels.",
    technos: ["Python", "Git", "Gitea"],
  },
  {
    id: "small-url",
    titre: "small_url, un raccourcisseur d'adresses",
    cadre: "Projet personnel, code public",
    contexte:
      "Un service volontairement simple pour travailler toute la chaîne, du code jusqu'à la supervision.",
    probleme:
      "Compter les clics sans en perdre quand les requêtes arrivent en même temps, et repérer les failles avant de publier.",
    choix:
      "Compteur mis à jour par la base en une seule opération, redirection 302 pour que chaque clic passe par le serveur, contrôles automatiques à chaque envoi.",
    contribution:
      "API FastAPI, migrations, tests avec au moins 90 % de couverture, image Docker, pipeline GitHub Actions. L'infrastructure Terraform et Ansible est validée par la CI mais pas encore appliquée à un serveur réel.",
    technos: ["FastAPI", "PostgreSQL", "pytest", "Docker", "GitHub Actions", "Prometheus", "Grafana"],
    code: `${PROFIL.github}/small_url`,
  },
  {
    id: "balise",
    titre: "Balise Mobilis",
    cadre: "Prototype de trois jours, octobre 2025",
    contexte: "Un petit objet connecté qui réagit à l'état du trafic à Bordeaux.",
    probleme: "Rendre une donnée publique en direct perceptible sans écran.",
    choix:
      "Une carte ESP32 en MicroPython qui interroge l'API de Bordeaux Métropole, puis traduit la réponse en mouvement et en son.",
    contribution: "Programmation de la carte et communication avec l'API.",
    technos: ["ESP32", "MicroPython", "API REST"],
    code: `${PROFIL.github}/projet-hackaton`,
  },
];

export const AUTRES_PROJETS = [
  {
    nom: "EasySave",
    texte: "Logiciel de sauvegarde en C# / .NET, projet d'équipe au CESI.",
    lien: `${PROFIL.github}/EasySave`,
  },
  {
    nom: "Looking for Internship",
    texte: "Interface en Next.js pour déposer, chercher et consulter des CV.",
    lien: `${PROFIL.github}/looking-for-intership`,
  },
];
