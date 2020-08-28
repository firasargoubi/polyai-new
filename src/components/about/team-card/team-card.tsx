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
            <h3>{name}</h3>
            <h4>{poste}</h4>
          </div>
          <div className="card-text">
            <h3>{name}</h3>
            <h4>{poste}</h4>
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