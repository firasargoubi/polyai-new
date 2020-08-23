import React, { FunctionComponent } from 'react';
import FormPropos from '../formPropos/formPropos';
import AddInfo from '../addInfo/addInfo';
import './downPage.scss';
import { Col, Container, Row } from 'reactstrap';


const DownPage: FunctionComponent = () => {
    return (
      <Container data-testid='downpage-test'>
        <Row xs={1} md={2}>
          <Col md={{ size: 5 }} className="col-formulaire">
            <h1>Nous rejoindre</h1>
            <FormPropos />
          </Col>
          <Col md={{ size: 5, offset: 1 }} className="col-addInfo">
            <AddInfo />
          </Col>
        </Row>
      </Container>
    );
};

export default DownPage;