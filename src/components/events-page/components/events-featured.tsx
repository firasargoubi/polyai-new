import React, { FunctionComponent } from "react";
import { Container, Row, Col } from "reactstrap";
import eventsData from "../resources/events-data-v2";
import "../styles/events-featured.scss";
import "../styles/events-page.scss";

interface EventsFeaturedProps {
  title: string;
}

const EventsFeatured: FunctionComponent<EventsFeaturedProps> = (props) => {
  return (
    <section className="section-featured">
      <Container>

            <h2 className="section-featured-heading">{eventsData[0].title}</h2>
            <p className="section-featured-date">Pendant la semaine de l'IA, du 22 au 29 septembre 2020</p>
    
        <Row>
          <Col lg={6} md={12} className="section-featured-box">
            <div className="image-stack-container">
              <div className="image-stack">
                <div className="image-stack__item--top">
                  <div className="image-top-wrapper">
                    <img
                      className="image-top"
                      src={eventsData[0].image}
                      alt=""
                    />
                  </div>
                </div>
                <div className="image-stack__item--bottom">
                  <img
                    className="image-bottom"
                    src={eventsData[0].image}
                    alt="Team Work"
                  />
                </div>
              </div>
            </div>
          </Col>
          <Col lg={6} md={12} className="section-featured-box">
            <p className="section-featured-text">
              {eventsData[0].description}
              <br />
              <br />
              {eventsData[0].description2}
            </p>
            <a href="#" className="link">
              Voir le Site Web
            </a>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default EventsFeatured;
