import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { FunctionComponent } from 'react';
import { Col, Container, Row } from 'reactstrap';
import './person-card.scss';

interface PersonCardProps{
    name: string;
    image: string;
    poste: string;
    texte: string;
    linkedin: string;
    backBackgroundColor: string;
    folder: string;
}

const PersonCard: FunctionComponent<PersonCardProps> = ({name,image,poste,texte,linkedin,backBackgroundColor, folder}) => {
    return (
      <Container data-testid="teamcard-test" fluid={true}>
        <div className="div-card">
          <div className="card-presentation">
              <img
                height={120}
                alt={poste}
                src={require('../../../images/' + folder + '/' + image + '.jpg')}
              />
            <h3>{name}</h3>
            <h4>{poste}</h4>
          </div>
          <div className="card-text" style={ {background: backBackgroundColor} }>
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

export default PersonCard;