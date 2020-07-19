import React, { FunctionComponent } from 'react';

interface EventsFeaturedProps {
    title: string;
    function: () => void;
}

const EventsFeatured: FunctionComponent<EventsFeaturedProps> = (props) => {
    return (
        <div className='events-featured'>
            <p>{props.title}</p>
        </div>
        
    );
};

export default EventsFeatured;