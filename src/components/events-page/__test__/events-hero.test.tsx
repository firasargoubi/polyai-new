import '../../about/collaborators/node_modules/@testing-library/jest-dom/extend-expect';
import { render } from '@testing-library/react';
import 'intersection-observer';
import React from 'react';
import EventsHero from '../components/events-hero';

describe('EventsHero', () => {
    test('renders EventsHero heading', () => {
        const { getByTestId } = render(
            <EventsHero
                heroHeading="testing heading"
                heroDescription="testing description"
            />,
        );
        expect(getByTestId('heading')).toHaveTextContent('testing heading');
    });
    test('renders EventsHero description', () => {
        const { getByTestId } = render(
            <EventsHero
                heroHeading="testing heading"
                heroDescription="testing description"
            />,
        );
        expect(getByTestId('description')).toHaveTextContent(
            'testing description',
        );
    });
});
