import '@testing-library/jest-dom/extend-expect';
import { render } from '@testing-library/react';
import 'intersection-observer';
import React from 'react';
import { initReactI18next } from 'react-i18next';
import i18n from '../../../i18n';
import EventsCalendar from '../components/events-calendar';
import eventsData, {
    Event,
    formatDate,
    generator,
    MonthBlock,
} from '../resources/events-data';

describe('EventsCalendar', () => {
    beforeEach(() => {
        i18n.init();});
    
    const SEPTEMBER = 8;
    const OCTOBER = 9;

    const testingEvents: MonthBlock[] = [
        {
            monthI18nKey: 'Septembre',
            events: (): Event[] => {
                const septemberEvents = generator(eventsData, SEPTEMBER);
                return septemberEvents();
            },
        },

        {
            monthI18nKey: 'Octobre',
            events: (): Event[] => {
                const octoberEvents = generator(eventsData, OCTOBER);
                return octoberEvents();
            },
        },
    ];

    test('renders EventsCalendar heading', () => {
        const { getByTestId } = render(
            <EventsCalendar
                calendarHeading="testing heading"
                color="testing color"
                events={testingEvents}
            />,
        );
        expect(getByTestId('heading')).toHaveTextContent('testing heading');
    });

    // test('renders EventsCalendar vertical-timeline-element', () => {
    //     const { getAllByTestId } = render(
    //         <EventsCalendar
    //             calendarHeading="testing heading"
    //             color="testing color"
    //             events={testingEvents}
    //         />,
    //     );
    //     let index = 0;
    //     testingEvents.forEach((month: MonthBlock) => {
    //         const events: Event[] = month.events();
    //         events.forEach((event: Event) => {
    //             expect(getAllByTestId('title')[index]).toHaveTextContent(event.title);
    //             expect(getAllByTestId('place')[index]).toHaveTextContent(event.place);
    //             expect(getAllByTestId('date')[index]).toHaveTextContent(
    //                 formatDate(event.date),
    //             );
    //             expect(getAllByTestId('description')[index]).toHaveTextContent(
    //                 event.description,
    //             );
    //             index++;
    //         });
    //     });
    // });
});
