import React, { FunctionComponent } from 'react';
import EventsCalendar from './events-calendar';
import EventsFeatured from './events-featured';
import EventsHero from './events-hero';
import './events.scss';

const EventsPage: FunctionComponent = () => {
  return (
    <div className='events-page'>
        <p>There would be a navbar at the top</p>
        <EventsHero title='Événements' function={() => {console.log('event page');}} />
        <EventsFeatured title='Featured Event' function={() => {console.log('event featured');}}/>
        <EventsCalendar title='Calendrier de la session' function={() => {console.log('event calendar');}}/>

    </div>
  );
};

export default EventsPage;
