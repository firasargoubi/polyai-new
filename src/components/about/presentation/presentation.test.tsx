import '@testing-library/jest-dom/extend-expect';
import { render } from '@testing-library/react';
// import 'mutationobserver-shim';
import React from 'react';
import Presentation from './presentation';

test('DownPage renders correctly', () => {
  const { queryByTestId } = render(<Presentation/>);

  expect(queryByTestId('presentation-test')).toBeTruthy();
});
