import { motion } from 'framer-motion';
import React, { FunctionComponent } from 'react';
import { Button, Col, Container, Jumbotron, Row } from 'reactstrap';
import METIS from '../../images/project_metis.png';
import POLYCORTEX from '../../images/project_polycortex.jpeg';
import DATACENTER from '../../images/server.jpeg';
import Project from '../../interfaces/project';
import ProjectCard from './project-card/project-card';
import './projects.scss';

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
        title: 'Analyse intelligent des cycles du sommeil avec Polycortex',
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

const DEV_PROJECTS: Project[] = [
    {
        title: 'Centre de données pour entraînement de modèles avec STEP',
        description: 
            `L'objectif de ce projet est d'offrir des ressources d'entraînements facilement accessible à tous les étudiants de Polytechnique.
            Nous avons l'ambition de recréer un mini "Cloud Amazon" à l'interne pour les étudiants. Au final, cela leur reviendra moins cher
            d'utiliser notre plateforme que d'aller payer les géants du cloud.`,
        image: DATACENTER,
    },
];

const URL = 'https://docs.google.com/forms/d/e/1FAIpQLSf6giHap-r7tGXrn7yawK_Lh3DfWfkanLhagaqrJmvWJT8nPA/viewform?usp=pp_url';

const ProjectsPage: FunctionComponent = () => {
    return (
        <motion.div
            className="projects-page-wrapper"
            initial={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            <Jumbotron className="hero" fluid={true}>
                <div className="text-hero">nos projets</div>
            </Jumbotron>

            <Container className="our-projects">
                <Row id="recherche">
                    <h2 className="heading">Projets de recherche</h2>
                </Row>
                <Row xs={1} lg={2}>
                    {
                        RESEARCH_PROJECTS.map( (project: Project, index: number) =>  
                            <Col key={index}>
                                <ProjectCard key={index} project={project} />
                            </Col>,
                        )  
                    }
                </Row>
                <Row>
                    <h5>
                        Aimez-vous ce qu'on fait et aimeriez nous rejoindre comme mentor
                        (quelqu'un ayant déjà l'expérience théorique et pratique en IA) 
                        ou en tant que membre (étudiant en apprentissage), rejoignez-nous!
                    </h5>
                </Row>
                <Row className="center">
                    <Button onClick={ () => window.open(URL, '_blank')}> Rejoindre notre équipe</Button>
                </Row>
            </Container>

            <Container className="our-projects">
                <Row id="dev">
                    <h2 className="heading">Projets de développement</h2>
                </Row>
                <Row>
                    {
                        DEV_PROJECTS.map( (project: Project, index: number) =>  
                            <Col key={index}>
                                <ProjectCard key={index} project={project} />
                            </Col>,
                        )  
                    }
                </Row>
                <Row className="center">
                    <h5>
                        Êtes-vous intéressez à travailler sur ce projet? rejoignez-nous!
                    </h5>
                </Row>
                <Row className="center">
                    <Button onClick={ () => window.open(URL, '_blank')}> Rejoindre notre équipe</Button>
                </Row>
            </Container>

        </motion.div>
    );
};

export default ProjectsPage;
