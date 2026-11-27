/* ══════════════════════════════════════
   PORTFOLIO DATA — Amine Moufaddal
   ══════════════════════════════════════ */

const portfolioData = {

    stack: [
        { name: "React.js",     icon: "bxl-react" },
        { name: "Vue.js",       icon: "bxl-vuejs" },
        { name: "JavaScript",   icon: "bxl-javascript" },
        { name: "PHP",          icon: "bxl-php" },
        { name: "Laravel",      icon: "bxl-php" },
        { name: "HTML5",        icon: "bxl-html5" },
        { name: "CSS3",         icon: "bxl-css3" },
        { name: "Tailwind",     icon: "bxl-tailwind-css" },
        { name: "Node.js",      icon: "bxl-nodejs" },
        { name: "MySQL",        icon: "bxs-data" },
        { name: "MongoDB",      icon: "bxs-data" },
        { name: "Git",          icon: "bxl-git" },
        { name: "Figma",        icon: "bxl-figma" }
    ],

    filters: ["All", "Full-Stack", "Front-End", "Backend"],

    projects: [
        {
            title: "BINAA — Plateforme BTP & Studio 3D",
            category: "Full-Stack",
            image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2070&auto=format&fit=crop",
            tags: ["React.js", "Laravel", "React Three Fiber", "MySQL", "Tailwind CSS"],
            description: "Solution SaaS collaborative dédiée au suivi technique de chantiers et à la coordination d'équipes dans le BTP. Elle fluidifie les échanges entre architectes, chefs de projets et artisans grâce à des outils temps réel et une centralisation complète des documents de construction.",
            features: [
                "Studio 3D interactif avec Three.js / React Three Fiber pour l'inspection de maquettes BIM et l'annotation spatiale en temps réel.",
                "Tableaux de bord d'avancement avec suivi des livrables, alertes d'incidents géolocalisées et journal de bord de chantier.",
                "Architecture API RESTful sous Laravel avec authentification sécurisée Sanctum et modélisation relationnelle MySQL optimisée.",
                "Système de notifications instantanées et partage sécurisé de plans d'exécution et rapports techniques."
            ]
        },
        {
            title: "ERP RH — Système Intégré de Gestion RH",
            category: "Full-Stack",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
            tags: ["React.js", "Laravel", "REST API", "MySQL", "Chart.js"],
            description: "Progiciel de gestion d'entreprise complet développé pour automatiser et digitaliser l'ensemble des processus RH. Le système centralise le cycle de vie des collaborateurs, de l'onboarding au suivi de carrière, en assurant une conformité rigoureuse avec les standards légaux.",
            features: [
                "Module de paie intelligent automatisant le calcul des salaires nets, retenues fiscales (IR) et cotisations sociales (CNSS, mutuelle).",
                "Workflow dématérialisé de validation des demandes de congés et autorisations d'absence avec gestion hiérarchique multi-niveaux.",
                "Gestion des dossiers collaborateurs, historique des promotions, plans de formation continue et bilans de compétences.",
                "Contrôle d'accès strict (RBAC) garantissant le cloisonnement des données entre Super Admin, Responsables RH, Managers et Salariés."
            ]
        },
        {
            title: "TaskFlow — Dashboard Analytique Agile",
            category: "Front-End",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
            tags: ["React.js", "JavaScript ES6+", "Tailwind CSS", "Redux", "Figma"],
            description: "Application web réactive dédiée au pilotage de projets en méthodologie Agile / Scrum. Conçue pour offrir une expérience utilisateur ultra-fluide avec une interface soignée, des transitions animées et une visualisation analytique claire de la vélocité d'équipe.",
            features: [
                "Tableaux Kanban interactifs avec drag & drop haute performance pour l'ordonnancement dynamique des tâches.",
                "Visualisation de métriques clés en temps réel (taux de complétion des sprints, burn-down charts, répartition de charge).",
                "Gestion d'état globale optimisée garantissant un rendu à 60 FPS sans latence lors des manipulations volumineuses.",
                "Design system moderne conforme aux principes UI/UX, entièrement responsive avec modes clair et sombre."
            ]
        },
        {
            title: "DogWalk — Services Canins : Promenades, Dressage & Pension",
            category: "Full-Stack",
            categories: ["Full-Stack", "Backend"],
            image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=2069&auto=format&fit=crop",
            tags: ["React.js", "Laravel", "MySQL", "Leaflet / GPS", "Tailwind CSS"],
            description: "Application complète en cours de développement dédiée aux propriétaires de chiens et professionnels canins. La plateforme centralise et simplifie trois activités clés : l'organisation de promenades, les cours de dressage et l'hébergement en pension.",
            features: [
                "Module Promenades : réservation de balades individuelles ou collectives avec suivi GPS en direct du parcours et compte-rendu avec photos.",
                "Module Dressage : prise de rendez-vous pour bilans comportementaux, plannings de séances d'éducation et carnet de progression du chien.",
                "Module Pension & Hébergement : calendrier dynamique de disponibilité des places, gestion des séjours et suivi des soins spécifiques (vaccins, régimes alimentaires).",
                "Espace propriétaire et soigneur : messagerie intégrée, gestion des réservations, paiements sécurisés et notifications instantanées."
            ]
        }
    ],

    journey: [
        {
            date: "2026 — En cours",
            title: "Licence Génie Logiciel",
            company: "ESTEM — Casablanca",
            description: "Formation en ingénierie logicielle et développement d'applications.",
            image: "assets/estem.png"
        },
        {
            date: "Janv. 2025 — Mars 2025",
            title: "Stage — Développeur Full Stack",
            company: "SPS Technologie — Casablanca",
            description: "Amélioration d'un ERP RH existant. Intégration de nouveaux modules avec React.js et Laravel (API REST). Gestion des rôles (Admin, RH, Employé).",
            image: null
        },
        {
            date: "2024 — 2026",
            title: "Technicien Spécialisé en Développement Full Stack",
            company: "ISGI — Casablanca",
            description: "Formation intensive : développement Full Stack, bases de données, architectures web.",
            image: "assets/isgi.jpg"
        },
        {
            date: "2023 — 2024",
            title: "1ère année — Sciences Physiques et Chimie",
            company: "Faculté des Sciences Aïn Chock — Casablanca",
            description: "Études fondamentales en sciences physiques et chimie.",
            image: "assets/faculte.jpg"
        },
        {
            date: "2022 — 2023",
            title: "Baccalauréat Sciences Physiques — Option Française",
            company: "Lycée Mohammed V — Casablanca",
            description: "Obtention du baccalauréat scientifique.",
            image: "assets/lycee.jpg"
        }
    ]
};
