import React, { FunctionComponent } from 'react';
import { Col,Container,Row } from 'reactstrap';
import MissionDiv from '../mission-div/mission-div';
import './mission.scss';

const Mission: FunctionComponent = () => (
  <Container data-testid="mission-test" className="container-mission">
    <Row className="header-mission">
      <h1> Notre Mission</h1>
      <h2>
        Nous sommes très motivés à rendre l'intelligence artificielle plus
        accessible en ...
      </h2>
    </Row>

    <Row className="row-communaute" xs={1} lg={2}>
      <Col xs={{ order: 2 }} lg={{ size: 5, order: 1 }} xl={{ size: 6 }}>
        <MissionDiv name="communaute" />
      </Col>
      <Col xs={{ order: 1 }} lg={{ size: 5, order: 2, offset: 1 }}>
        <div className="communaute-text">
          <h2>Créant une communauté</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
            vestibulum gravida erat, sed pellentesque velit imperdiet tempus.
            Vivamus luctus nisi quam, vel tincidunt nulla auctor sit amet. In
            tincidunt condimentum bibendum. Mauris semper dapibus leo nec
            ultrices. Proin sed mauris.
          </p>
        </div>
      </Col>
    </Row>

    <Row className="row-etudiants" xs={1} lg={2}>
      <Col xs={{ order: 1 }} lg={{ size: 5, order: 1 }}>
        <div className="etudiants-text">
          <h2>Encourageant et aidant les étudiants</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
            vestibulum gravida erat, sed pellentesque velit imperdiet tempus.
            Vivamus luctus nisi quam, vel tincidunt nulla auctor sit amet. In
            tincidunt condimentum bibendum. Mauris semper dapibus leo nec
            ultrices. Proin sed mauris.
          </p>
        </div>
      </Col>
      <Col
        xs={{ order: 2 }}
        lg={{ size: 5, order: 2, offset: 1 }}
        xl={{ size: 6 }}
      >
        <MissionDiv name="etudiants" />
      </Col>
    </Row>

    <Row className="row-opportunite" xs={1} lg={2}>
      <Col xs={{ order: 2 }} lg={{ size: 5, order: 1 }} xl={{ size: 6 }}>
        <MissionDiv name="opportunite" />
      </Col>
      <Col xs={{ order: 1 }} lg={{ size: 5, order: 2, offset: 1 }}>
        <div className="opportunite-text">
          <h2>Créant des opportunités professionnelles</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
            vestibulum gravida erat, sed pellentesque velit imperdiet tempus.
            Vivamus luctus nisi quam, vel tincidunt nulla auctor sit amet. In
            tincidunt condimentum bibendum. Mauris semper dapibus leo nec
            ultrices. Proin sed mauris.
          </p>
        </div>
      </Col>
    </Row>

  </Container>
);

export default Mission;
