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
          Nous aimerions offrir des outils pour aider à l'épanouissement 
          de la communauté d’IA à Polytechnique. Nous voulons encourager les transferts de 
          connaissances entre les novices, les adeptes et les chercheurs dans le domaine. 
          Nous voulons encourager la passion d’apprendre et l'élaboration de nouveaux projets ensemble,
          en communauté, et que ces projets bénéficient à tous. 
          </p>
        </div>
      </Col>
    </Row>

    <Row className="row-etudiants" xs={1} lg={2}>
      <Col xs={{ order: 1 }} lg={{ size: 5, order: 1 }}>
        <div className="etudiants-text">
          <h2>Encourageant et aidant les étudiants</h2>
          <p>
          Beaucoup d’étudiants aimeraient lancer leur premier projet, 
          mais ils ne savent pas par où commencer ou même où trouver de l’aide. 
          Nous voulons mettre à leur disposition des ressources matérielles et en 
          ligne pour aider à leur développement tel que des cours, workshops, ainsi 
          que l’accès à des experts et à une communauté solidaire qui peut les conseiller.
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
          L’industrie est toujours en quête de nouveaux talents. 
          Néanmoins, il peut s'avérer difficile pour une entreprise 
          de decouvrir des étudiants initiés au domaine de l’IA. Les 
          événements que l’on organise visent à combler ce manque d’interaction.
          </p>
        </div>
      </Col>
    </Row>

  </Container>
);

export default Mission;
