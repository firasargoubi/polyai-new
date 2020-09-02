import '@testing-library/jest-dom/extend-expect';
import { render } from '@testing-library/react';
import 'mutationobserver-shim';
import React from 'react';
import DownPage from './down-page';

test('DownPage renders correctly', () => {
  const { queryByTestId } = render(< DownPage/>);

  expect(queryByTestId('downpage-test')).toBeTruthy();
});
