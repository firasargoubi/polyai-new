import React from 'react';
import '../about/downPage/node_modules/mutationobserver-shim';
import { render, fireEvent, queryByTestId } from '@testing-library/react';
import Mission from "./mission";
import '../about/collaborators/node_modules/@testing-library/jest-dom/extend-expect';

test('DownPage renders correctly', () => {
  const { queryByTestId } = render(<Mission />);

  expect(queryByTestId('mission-test')).toBeTruthy();
});
