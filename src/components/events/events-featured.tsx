import React, { FunctionComponent } from 'react';
import './events-featured.scss';
import { Container, Row, Col } from 'react-bootstrap';
import events from './events-data.json';
// import Button from 'react-bootstrap/Button';





interface EventsFeaturedProps {
    title: string;
    function: () => void;
}

const EventsFeatured: FunctionComponent<EventsFeaturedProps> = (props) => {
    return (
        <section className="section-featured">
            <Row className="section-featured-heading">
                <Col>
                    <h2>{events[0].title}</h2>
                    <p>Pendant la semaine de l'IA, du 22 au 29 septembre 2020</p>
                </Col>
            </Row>
            <Container>
                <Row>
                    <Col lg={6} md={12} className="section-featured-box">
                        xs=12 md=8
                    </Col>
                    <Col lg={6} md={12} className="section-featured-box">
                        <p className="section-features-text">
                            {events[0].description}
                        </p>
                    </Col>
                </Row>
            </Container>
        </section>

        // <div className="background-container">
        //     <Container className="margin-y">
        //         <Row className="margin-bottom">
        //             <Col>
        //                 <h1>{events[0].title}</h1>
        //             </Col>

        //         </Row>
        //         <Row>
        //             <Col xs={12} lg={6} className="overflow-auto">
        //                 <div className="parent">
        //                     <div className="square"></div>
        //                     <img className="image" src={require('../../images/codeML.jpeg')} alt="evenement" />
        //                 </div>
        //             </Col>
        //             <Col xs={12} lg={6}>
        //                 <div className="textbox">
        //                     <p>{events[0].description}</p>
        //                 </div>
        //             </Col>
        //         </Row>

        //         <Row className="margin-bottom">
        //             <Col>
        //                 <Button variant="danger" size="lg" className="button">Voir Site Web</Button>
        //             </Col>
        //         </Row>

        //     </Container>
        // </div>
    );
};

export default EventsFeatured;