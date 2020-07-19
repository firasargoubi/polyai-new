import React, { FunctionComponent } from 'react';
// import backgroundImage from './../../images/team-conf-pinto.jpg';
import './events-hero.scss';

interface EventsHeroProps {
    title: string;
    function: () => void;
}

const EventsHero: FunctionComponent<EventsHeroProps> = (props) => {
    return (
        <div className='events-hero'>
            <div className='img-container'>
                <div className='opaciter'/>
                <div className='centered'>{props.title}</div>
                <div className='bottom-right'>Conférence Jeremy Pinto 2019</div>
            </div>
            
        </div>
        
    );
};

export default EventsHero;