import React, { FunctionComponent } from 'react';
import eventsData, { autumnEvents } from './../resources/events-data';
import EventsCalendar from './events-calendar';
import EventsFeatured from './events-featured';
import EventsHero from './events-hero';

const EventsPage: FunctionComponent = () => {
    return (
        <div className="events-page">
            <h2>There would be a navbar at the top</h2>
            <EventsHero
                heroHeading="Événements"
                heroDescription="Conférence Jeremy Pinto 2019"
            />
            <EventsFeatured
                date="Pendant la semaine de l'IA, du 22 au 29 septembre 2020"
                featuredEvent={eventsData[0]}
            />
            <EventsCalendar
                calendarHeading="Calendrier de la session"
                color="#ef4852"
                events= {autumnEvents}
            />
        </div>
    );
};

export default EventsPage;
