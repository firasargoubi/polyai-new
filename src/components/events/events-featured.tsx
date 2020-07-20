import React, { FunctionComponent } from 'react';
import './events-featured.scss';
import { Container, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import events from './events-data.json';
import Button from 'react-bootstrap/Button';





interface EventsFeaturedProps {
    title: string;
    function: () => void;
}

const EventsFeatured: FunctionComponent<EventsFeaturedProps> = (props) => {
    return (
        <div className="background-container">
            <Container className="margin-y">
                <Row className="margin-bottom">
                    <Col>
                        <h1>{events[0].title}</h1>
                    </Col>

                </Row>
                <Row>
                    <Col xs={12} lg={6} className="overflow-auto">
                        <div className="parent">
                            <div className="square"></div>
                            <img className="image" src={require('../../images/codeML.jpeg')} alt="evenement" />
                        </div>
                    </Col>
                    <Col xs={12} lg={6}>
                        <div className="textbox">
                            <p>{events[0].description}</p>
                        </div>
                    </Col>
                </Row>

                <Row className="margin-bottom">
                    <Col>
                        <Button variant="danger" size="lg" className="button">Voir Site Web</Button>
                    </Col>
                </Row>

            </Container>
        </div>
    );
};

export default EventsFeatured;