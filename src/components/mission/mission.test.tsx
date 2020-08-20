import React from 'react';
import 'mutationobserver-shim';
import { render, fireEvent, queryByTestId } from '@testing-library/react';
import Mission from "./mission";
import '@testing-library/jest-dom/extend-expect';

test('DownPage renders correctly', () => {
  const { queryByTestId } = render(<Mission />);

  expect(queryByTestId('mission-test')).toBeTruthy();
});
