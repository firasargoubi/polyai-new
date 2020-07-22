import React, { FunctionComponent } from 'react';
import './events-featured.scss';
import { Container, Row, Col } from 'react-bootstrap';
import eventsData from './events-data-v2';






interface EventsFeaturedProps {
    title: string;
    function: () => void;
}

const EventsFeatured: FunctionComponent<EventsFeaturedProps> = (props) => {
    return (
        <section className="section-featured">

            <Container>
                <Row className="section-featured-heading">
                    <Col>
                        <h2>{eventsData[0].title}</h2>
                        <p>Pendant la semaine de l'IA, du 22 au 29 septembre 2020</p>
                    </Col>
                </Row>
                <Row>
                    <Col lg={6} md={12} className="section-featured-box">
                        <div className="image-stack-container">
                            <div className="image-stack">
                                <div className="__item image-stack__item--top">
                                    <div className="image-top-wrapper">
                                        <img className="image-top" src={require('../../images' + eventsData[0].image)} alt="" />
                                    </div>
                                </div>
                                <div className="image-stack__item image-stack__item--bottom">
                                    <img className="image-bottom" src={require('../../images' + eventsData[0].image)} alt="Team Work" />
                                </div>
                            </div>
                        </div>
                    </Col>
                    <Col lg={6} md={12} className="section-featured-box">
                        <p className="section-featured-text">
                            {eventsData[0].description}
                            <br /><br />
                            {eventsData[0].description2}
                        </p>
                        <a href="#" className="link">Voir le Site Web</a>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default EventsFeatured;