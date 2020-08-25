import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { FunctionComponent } from 'react';
import { Col, Container, Row } from 'reactstrap';
import './add-info.scss';

const AddInfo: FunctionComponent = () => (
  <Container className="container-addinfo" fluid={true}>
    <Row xs={1}>
      <Col>
        <h1>PolyAI</h1>
      </Col>
      <Col>
        <ul className="first-list">
          <li>bonjour@polyai.com</li>
          <li id="last-li-element">514-345-0000</li>
        </ul>
      </Col>
    </Row>

    <Row xs={1}>
      <Col>
        <h1>Suivez-nous</h1>
      </Col>
      <Col>
        <ul className="second-list">
          <li id="first-li-element">
            <a href="https://www.facebook.com/branchPolyAi/">
              <FontAwesomeIcon icon={['fab', 'facebook']} />
            </a>
          </li>
          <li>
            <a href="https://discord.gg/">
              <FontAwesomeIcon icon={['fab', 'discord']} />
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/company/poly-ai/">
              <FontAwesomeIcon icon={['fab', 'linkedin']} />
            </a>
          </li>
          <li>
            <a href="https://github.com/orgs/PolyHx/teams/polyai">
              <FontAwesomeIcon icon={['fab', 'github']} />
            </a>
          </li>
          <li>
            <a href="">
              <FontAwesomeIcon icon={['fab', 'kaggle']} />
            </a>
          </li>
          <li>
            <a href="">
              <FontAwesomeIcon icon={['fab', 'stack-overflow']} />
            </a>
          </li>
        </ul>
      </Col>
    </Row>

    <Row xs={1}>
      <Col>
        <h1>Rejoignez notre communauté</h1>
      </Col>

      <Col>
        <a href="https://discord.gg/">
          <button> Rejoindre le discord de PolyAI </button>
        </a>
      </Col>
    </Row>
  </Container>
);

export default AddInfo;