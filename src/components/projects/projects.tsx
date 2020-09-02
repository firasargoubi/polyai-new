import { motion } from 'framer-motion';
import React, { FunctionComponent } from 'react';
import { Col, Container, Jumbotron, Row } from 'reactstrap';
import Project from '../../interfaces/project';
import ProjectCard from './project-card/project-card';
import './projects.scss';

const PROJECTS: Project[] = [
    {
        title: "Exosquelette contrôlé par électromyographie",
        description: 
            `L’objectif du projet de Métis est de concevoir et de développer un exosquelette permettant d’assister les patients 
            atteints de dystrophie musculaire dans leur quotidien. Leur système cherche à être transparent pour l’usager en répliquant 
            le plus fidèlement et naturellement possible les mouvements des membres supérieurs et à s’adapter aux différences entre les patients. 
            À cet effet, les intentions de mouvements du patient sont déterminées par apprentissage machine à partir de signaux électromyographiques 
            captés par des électrodes sèches externes. Notre rôle est de les aider en travaillant de paire avec eux à l'élaboration de leur 
            modèle et délivrer des résultats.`,
        members: [
            "Manuel Pellerin",
        ],
        mentors: [
            "Fabrice Simo Defo",
        ],
    },
]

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
                <Row xs={1} md={2}>
                    {
                        PROJECTS.map( (project: Project, index: number) =>  
                            <Col key={index}>
                                <ProjectCard key={index} project={project} />
                            </Col>,
                        )  
                    }
                </Row>

            </Container>
        </motion.div>
    );
};

export default ProjectsPage;
