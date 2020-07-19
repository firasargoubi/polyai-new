import React, { FunctionComponent } from 'react';
import EventsHero from './events-hero';
// import './app.scss';

const EventsPage: FunctionComponent = () => {
  return (
    <div className='events-page'>
      <header className='app-header'>
        <a>'There would be a navbar at the top'</a>
        <EventsHero title='Bienvenue à la page des événements!' imagePath='path/to/image.png' 
            function={() => {console.log('event page');}} />
      </header>
    </div>
  );
};

export default EventsPage;
