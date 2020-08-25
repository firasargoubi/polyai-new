import '@testing-library/jest-dom/extend-expect';
import { fireEvent, queryByTestId, render } from '@testing-library/react';
import React from 'react';
import Collaborators from './collaborators';

test('Collaborators renders correctly', () => {

    const {queryByTestId} = render(<Collaborators/>);

    expect(queryByTestId('collaborators-test')).toBeTruthy();
});
