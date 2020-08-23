import React from 'react';
import '../about/downPage/node_modules/mutationobserver-shim';
import { render, fireEvent, queryByTestId } from '@testing-library/react';
import Team from './team';
import '../about/collaborators/node_modules/@testing-library/jest-dom/extend-expect';

test('Team renders correctly', () => {
  const { queryByTestId } = render(<Team />);

  expect(queryByTestId('team-test')).toBeTruthy();
});
