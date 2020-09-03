import DATACENTER from '../images/server.jpeg';
import Project from '../interfaces/project';

const DEV_PROJECTS: Project[] = [
    {
        title: 'Centre de données pour entraînement de modèles avec le STEP',
        description: 
            `L'objectif de ce projet est d'offrir des ressources d'entraînements facilement accessible à tous les étudiants de Polytechnique.
            Nous avons l'ambition de recréer un mini "Cloud Amazon" à l'interne pour les étudiants. Au final, cela leur reviendra moins cher
            d'utiliser notre plateforme que d'aller payer les géants du cloud.`,
        image: DATACENTER,
    },
];

export default DEV_PROJECTS;