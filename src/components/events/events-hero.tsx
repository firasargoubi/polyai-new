import React, { FunctionComponent } from 'react';
// import backgroundImage from './../../images/team-conf-pinto.jpg';
import './events-hero.scss';

interface EventsHeroProps {
    title: string;
    function: () => void;
}

const EventsHero: FunctionComponent<EventsHeroProps> = (props) => {
    return (
            <div className='img-container'>
                <h2 className='centered'>{props.title}</h2>
                <div className='bottom-right'>Conférence Jeremy Pinto 2019</div>
            </div>


    );
};

export default EventsHero;