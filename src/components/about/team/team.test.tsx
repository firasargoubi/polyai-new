import '@testing-library/jest-dom/extend-expect';
import { render } from '@testing-library/react';
// import 'mutationobserver-shim';
import React from 'react';
import Team from './team';

test('Team renders correctly', () => {
  const { queryByTestId } = render(<Team />);

  expect(queryByTestId('team-test')).toBeTruthy();
});
