import '../../about/collaborators/node_modules/@testing-library/jest-dom/extend-expect';
import { render } from '@testing-library/react';
import 'intersection-observer';
import React from 'react';
import codeML from '../../../images/codeML.jpeg';
import EventsFeatured from '../components/events-featured';
import { Event } from '../resources/events-data';

describe('EventsFeatured', () => {
    const event: Event = {
        id: 0,
        date: new Date(),
        title: 'testing heading',
        place: '',
        description: 'testing description 1',
        description2: 'testing description 2',
        image: codeML,
    };

    test('renders EventsFeatured heading', () => {
        const { getByTestId } = render(
            <EventsFeatured date="testing date" featuredEvent={event} />,
        );
        expect(getByTestId('heading')).toHaveTextContent('testing heading');
    });
    test('renders EventsFeatured date', () => {
        const { getByTestId } = render(
            <EventsFeatured date="testing date" featuredEvent={event} />,
        );
        expect(getByTestId('date')).toHaveTextContent('testing date');
    });

    test('renders EventsFeatured description1', () => {
        const { getByTestId } = render(
            <EventsFeatured date="testing date" featuredEvent={event} />,
        );
        expect(getByTestId('description1')).toHaveTextContent(
            'testing description 1',
        );
    });

    test('renders EventsFeatured description2', () => {
        const { getByTestId } = render(
            <EventsFeatured date="testing date" featuredEvent={event} />,
        );
        expect(getByTestId('description2')).toHaveTextContent(
            'testing description 2',
        );
    });

    test('renders EventsFeatured image', () => {
        const { getByTestId } = render(
            <EventsFeatured date="testing date" featuredEvent={event} />,
        );
        expect(getByTestId('image')).toHaveAttribute('src', codeML);
    });
});
