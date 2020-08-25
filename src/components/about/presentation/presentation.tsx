import React, { FunctionComponent } from 'react';
import {Jumbotron} from 'reactstrap';
import './presentation.scss';

const Presentation: FunctionComponent = () => (
  <div data-testid="presentation-test" className="haut-de-page">
    <Jumbotron className="background-a-propos" fluid={true}>
      <h1>À Propos de nous</h1>
      <h3>Petit texte décrivant qui nous sommes...</h3>
    </Jumbotron>
  </div>
);

export default Presentation;