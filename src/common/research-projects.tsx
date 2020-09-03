import METIS from '../images/project_metis.png';
import POLYCORTEX from '../images/project_polycortex.jpeg';
import Project from '../interfaces/project';

const RESEARCH_PROJECTS: Project[] = [
    {
        title: 'Exosquelette contrôlé par électromyographie avec Métis',
        description: 
            `L’objectif du projet de Métis est de concevoir et de développer un exosquelette permettant d’assister les patients 
            atteints de dystrophie musculaire dans leur quotidien. Leur système cherche à être transparent pour l’usager en répliquant 
            le plus fidèlement et naturellement possible les mouvements des membres supérieurs et à s’adapter aux différences entre les patients. 
            À cet effet, les intentions de mouvements du patient sont déterminées par apprentissage machine à partir de signaux électromyographiques 
            captés par des électrodes sèches externes. Notre rôle est de les aider en travaillant de paire avec eux à l'élaboration de leur 
            modèle et délivrer des résultats.`,
        image: METIS,
        members: [
            'Youcef Anis Dilmi', 'Sanmar Simon', 'Michelle Sepkap', 'Jeremy Thai',
        ],
        mentors: [
            'Fabrice Simo Defo', 'André Diler',
        ],
    },
    {
        title: 'Analyse intelligente des cycles du sommeil avec Polycortex',
        description: 
            `L’objectif du projet de Polycortex est d'être capable de classifier les différents types de sommeil de manière automatique grâce à l'intelligence artificielle.
            De plus, avec la classification donnée, être capable de détecter les potentiels maladies du sommeil en fonction de la proportion des différents cycles.
            Notre rôle est de les aider en travaillant de paire avec eux à l'élaboration de leur modèle et délivrer des résultats.`,
        image: POLYCORTEX,
        members: [
            'Manuel Pellerin', 'Michelle Sepkap', 'Ali Ameziane Hassani',
        ],
        mentors: [
            'Fabrice Charbonneau',
        ],
    },
];

export default RESEARCH_PROJECTS;
