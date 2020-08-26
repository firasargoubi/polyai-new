import {motion} from 'framer-motion';
import React, { FunctionComponent } from 'react';
import eventsData, { autumnEvents } from './../resources/events-data';
import EventsCalendar from './events-calendar';
import EventsFeatured from './events-featured';
import EventsHero from './events-hero';

const EventsPage: FunctionComponent = () => {
    return (
        <motion.div
        initial={{opacity: 0}}
        exit={{opacity: 0}}
        animate={{opacity: 1}}
        className="events-page"
        >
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
        </motion.div>
    );
};

export default EventsPage;
