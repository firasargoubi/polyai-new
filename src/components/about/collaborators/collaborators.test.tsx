import React from 'react'
import { render, fireEvent, queryByTestId } from '@testing-library/react'
import Collaborators from './collaborators';
import '@testing-library/jest-dom/extend-expect';

test('Collaborators renders correctly', () => {

    const {queryByTestId} = render(<Collaborators/>);

    expect(queryByTestId('collaborators-test')).toBeTruthy();
});

