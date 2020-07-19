import React, { FunctionComponent } from 'react';
import EventsHero from './events-hero';
import EventsFeatured from './events-featured';
import EventsCalendar from './events-calendar';
// import './app.scss';

const EventsPage: FunctionComponent = () => {
  return (
    <div className='events-page'>
      <header className='events-header'>
        <p>There would be a navbar at the top</p>
        <EventsHero title='Bienvenue à la page des événements!' imagePath='path/to/image.png' 
            function={() => {console.log('event page');}} />
        <EventsFeatured title='Featured Event' function={() => {console.log('event featured');}}/>
        <EventsCalendar title='Calendar of events' function={() => {console.log('event calendar');}}/>
      </header>
    </div>
  );
};

export default EventsPage;
