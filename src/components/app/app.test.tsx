import React from 'react'
import "mutationobserver-shim";
import { render, fireEvent, queryByTestId } from '@testing-library/react'
import App from './app';
import '@testing-library/jest-dom/extend-expect';



test('App renders correctly', () => {

    const { queryByTestId } = render(<App/>);

    expect(queryByTestId('app-test')).toBeTruthy();
});
