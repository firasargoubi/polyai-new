import '@testing-library/jest-dom/extend-expect';
import { fireEvent, queryByTestId, render } from '@testing-library/react';
// import 'mutationobserver-shim';
import React from 'react';
import Faq from './faq';

test('Faq renders correctly', () => {
  const { queryByTestId } = render(<Faq />);

  expect(queryByTestId('faq-test')).toBeTruthy();
});
