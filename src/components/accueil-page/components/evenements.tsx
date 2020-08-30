import React, { FunctionComponent } from 'react';
import '../styles/evenements.scss';
import EVENT_2_IMG from './../../../images/server.jpeg';
import EVENT_1_IMG from './../../../images/temp_event_picture.jpg';

enum EVENT_INDEXES {
    EVENT_1 = 0,
    EVENT_2,
    EVENT_3,
}
const IMG_ALT_TXT = 'error loading image';
interface AccueilEvenementsProps {
    eventTitles: string[];
    eventDescriptions: string[];
}

const AccueilEvenements: FunctionComponent<AccueilEvenementsProps> = (
    props,
) => {
    return (
        <div className="section-events">
            <h3 className="heading">événements</h3>
            <div className="home-events-wrapper">
                <div>
                    <img
                        className="home-events-image"
                        src={EVENT_1_IMG}
                        alt={IMG_ALT_TXT}
                    />
                    <p>{props.eventTitles[EVENT_INDEXES.EVENT_1]}</p>
                    <br />
                    <p>{props.eventDescriptions[EVENT_INDEXES.EVENT_1]}</p>
                </div>

                <div>
                    <img
                        className="home-events-image"
                        src={EVENT_2_IMG}
                        alt={IMG_ALT_TXT}
                    />
                    <p>{props.eventTitles[EVENT_INDEXES.EVENT_2]}</p>
                    <br />
                    <p>{props.eventDescriptions[EVENT_INDEXES.EVENT_2]}</p>
                </div>

                <div>
                    <img
                        className="home-events-image"
                        src={EVENT_1_IMG}
                        alt={IMG_ALT_TXT}
                    />
                    <p>{props.eventTitles[EVENT_INDEXES.EVENT_3]}</p>
                    <br />
                    <p>{props.eventDescriptions[EVENT_INDEXES.EVENT_3]}</p>
                </div>
            </div>
        </div>
    );
};

export default AccueilEvenements;
