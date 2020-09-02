import React, { FunctionComponent } from 'react';
import { Container } from 'reactstrap';
import Project from '../../../interfaces/project';
import './project-card.scss';

interface ProjectCardProps {
    project: Project;
}

const ProjectCard: FunctionComponent<ProjectCardProps> = ({project}) => {
    return (
        <Container className="card-wrapper">
            <h2>{project.title}</h2>
            <img src={project.image} alt="Photo montrant le projet" className="card-hero"/>
            <p>{project.description}</p>
            {project.mentors && 
                <div>
                    <h4>Superviseurs</h4>
                    <ul>
                        {project.mentors.map( (name: string, index: number) => 
                            <li key={index}>{name}</li>,
                        )}
                    </ul>
                </div>
            }
            {project.members && 
                <div>
                    <h4>Membres</h4>
                    <ul>
                        {project.members.map( (name: string, index: number) => 
                            <li key={index}>{name}</li>,
                        )}
                    </ul>
                </div>
            }
        </Container>
        
    );
};

export default ProjectCard;