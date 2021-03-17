import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { FunctionComponent } from 'react';
import { Col, Container, Row } from 'reactstrap';
import Member from '../../../interfaces/member';
import './person-card.scss';

interface PersonCardProps{
    member: Member;
    backBackgroundColor: string;
    folder: string;
}

const PersonCard: FunctionComponent<PersonCardProps> = ({member, backBackgroundColor, folder}) => {
    return (
      <Container data-testid="teamcard-test" fluid={true}>
        <div className="div-card">
          <div className="card-presentation">
              <img 
                alt={member.poste}
                src={require('../../../images/' + folder + '/' + member.imageName)}
              />
            <h3>{member.name}</h3>
            <h4>{member.poste}</h4>
          </div>
          <div className="card-text" style={ {background: backBackgroundColor} }>
            <h3>{member.name}</h3>
            <h4>{member.poste}</h4>
            <p>{member.texte}</p>
            <ul>
              <li>
                <a href={member.linkedin}>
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