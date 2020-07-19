import React, { FunctionComponent } from 'react';

interface EventsHeroProps {
    title: string;
    imagePath: string;
    function: () => void;
}

const EventsHero: FunctionComponent<EventsHeroProps> = (props) => {
    return (
        <div className='events-hero'>
            <p>{props.title}</p>
            <a>{'This should show an image' + props.imagePath}</a>
        </div>
        
    );
};

export default EventsHero;