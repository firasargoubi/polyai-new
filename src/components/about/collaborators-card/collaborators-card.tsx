import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { FunctionComponent } from 'react';
import { Col, Container, Row } from 'reactstrap';
import './collaborators-card.scss';

interface CollaboratorsProps {
    name: string;
    image: string;
    poste: string;
    texte: string;
}

const CollaboratorsCard: FunctionComponent<CollaboratorsProps> = ({name,image,poste,texte}:CollaboratorsProps) => (

    <Container data-testid="collaboratorsCard-test" fluid={true}>
        <div className="div-cardCollab">
            <div className="card-presentationCollab">
                <img alt={poste} src={require('../../../images/collaborators/' + image + '.jpg')} />
                <h2>{name}</h2>
                <h3>{poste}</h3>
            </div>
            <div className="card-textCollab">
                <h2>{name}</h2>
                <h3>{poste}</h3>
                <p>{texte}</p>
                <ul>
                    <li>
                        <FontAwesomeIcon icon={['fab', 'linkedin']} />
                    </li>
                </ul>
            </div>
        </div>
    </Container>

);

export default CollaboratorsCard;