import React, { FunctionComponent } from 'react';
import { Col, Container, Row } from 'reactstrap';
import { Event } from '../resources/events-data';
import '../styles/events-featured.scss';
import '../styles/events-page.scss';

interface EventsFeaturedProps {
  featuredEvent: Event;
  date: string;
}

const EventsFeatured: FunctionComponent<EventsFeaturedProps> = (props) => {
  return (
    <section className="section-featured">
      <Container>

            <h2 className="section-featured-heading">{props.featuredEvent.title}</h2>
            <p className="section-featured-date">{props.date}</p>
    
        <Row>
          <Col lg={6} md={12} className="section-featured-box">
            <div className="image-stack-container">
              <div className="image-stack">
                <div className="image-stack__item--top">
                  <div className="image-top-wrapper">
                    <img
                      className="image-top"
                      src={props.featuredEvent.image}
                      alt="Team Work"
                    />
                  </div>
                </div>
                <div className="image-stack__item--bottom">
                  <img
                    className="image-bottom"
                    src={props.featuredEvent.image}
                    alt=""
                  />
                </div>
              </div>
            </div>
          </Col>
          <Col lg={6} md={12} className="section-featured-box">
            <p className="section-featured-text">
              {props.featuredEvent.description}
              <br />
              <br />
              {props.featuredEvent.description2}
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
