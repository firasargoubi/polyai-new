import React, { FunctionComponent } from 'react';
import {Jumbotron} from 'reactstrap';
import './presentation.scss';

const Presentation: FunctionComponent = () => (
  <div data-testid="presentation-test" className="haut-de-page">
    <Jumbotron className="background-a-propos" fluid={true}>
      <div className="about-heading">à propos</div>
    </Jumbotron>
  </div>
);

export default Presentation;