import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { FunctionComponent } from 'react';
import { Col, Container, Row } from 'reactstrap';
import './team-card.scss';

interface TeamProps{
    name:string;
    image:string;
    poste:string;
    texte:string;
    linkedin:string;
}

const TeamCard: FunctionComponent<TeamProps> = ({name,image,poste,texte,linkedin}) => {
    return (
      <Container data-testid="teamcard-test" fluid={true}>
        <div className="div-card">
          <div className="card-presentation">
            <img
              alt={poste}
              src={require('../../../images/members/' + image + '.jpg')}
            />
            <h2>{name}</h2>
            <h3>{poste}</h3>
          </div>
          <div className="card-text">
            <h2>{name}</h2>
            <h3>{poste}</h3>
            <p>{texte}</p>
            <ul>
              <li>
                <a href={linkedin}>
                  <FontAwesomeIcon icon={['fab', 'linkedin']} />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>
    );
};

export default TeamCard;