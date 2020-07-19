import React, { FunctionComponent } from 'react';

interface EventsCalendarProps {
    title: string;
    function: () => void;
}

const EventsCalendar: FunctionComponent<EventsCalendarProps> = (props) => {
    return (
        <div className='events-featured'>
            <p>{props.title}</p>
        </div>
        
    );
};

export default EventsCalendar;