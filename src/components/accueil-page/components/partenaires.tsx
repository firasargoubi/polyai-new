import React, { FunctionComponent } from 'react';
import { Col, Container, Row } from 'reactstrap';
import '../styles/partenaires.scss';
import IVADO_LOGO from './../../../images/ivado_logo.png';
import POLYMTL_LOGO from './../../../images/Polytechnique_logo.png';
import SPONSORS_AD from './../../../images/sponsors.png';
import LOGO_TEMPLATE from './../../../images/your_logo_here.png';

const IMG_ALT_TXT = 'Could not load image';

interface AccueilPartenairesProps {
    property: string;
}

const AccueilPartenaires: FunctionComponent<AccueilPartenairesProps> = (
    props,
) => {
    return (
        <div className="section-partenaires">
            <h3 className="heading">NOS PARTENAIRES</h3>
            <hr className="some-bullshit" />

            <div className="home-partners-wrapper">

                    <img
                        className="home-partners-image"
                        src={POLYMTL_LOGO}
                        alt={IMG_ALT_TXT}
                    />

                    <img
                        className="home-partners-image"
                        src={IVADO_LOGO}
                        alt={IMG_ALT_TXT}
                    />

                    <img
                        className="home-partners-image"
                        src={LOGO_TEMPLATE}
                        alt={IMG_ALT_TXT}
                    />
            </div>

            <Container>
                <Row>
                    <Col lg={2} />
                    <Col lg={4} xs={12} className="box">
                        <div className="image-stack-container">
                            <div className="image-stack">
                                <div className="image-stack__item--top">
                                    <div className="image-top-wrapper">
                                        <img
                                            className="image-top"
                                            src={SPONSORS_AD}
                                            alt="Sponsor ad"
                                        />
                                    </div>
                                </div>
                                <div className="image-stack__item--bottom">
                                    <img
                                        data-testid="image"
                                        className="image-bottom"
                                        src={SPONSORS_AD}
                                        alt=""
                                    />
                                </div>
                            </div>
                        </div>
                    </Col>
                    <Col lg={5} xs={12} className="box">
                        <p data-testid="description1" className="text">
                            Contrary to popular belief, Lorem Ipsum is not
                            simply random text. It has roots in a piece of
                            classical Latin literature from 45 BC, making it
                            over 2000 years old. Richard McClintock.
                        </p>
                        <p data-testid="description2" className="text">
                            Contrary to popular belief, Lorem Ipsum is not
                            simply random text. It has roots in a piece of
                            classical Latin literature from 45 BC, making it
                            over 2000 years old. Richard McClintock, a Latin
                            professor at Hampden-Sydney College in Virginia,
                        </p>
                        {/* TODO: Temporary fix. An empty href prevents 
        the CI/CD from completing. Set the appropriate link 
        based of the event data. */}
                        <a href="http://www.google.com" className="link">
                            Devenir un partenaire
                        </a>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default AccueilPartenaires;
