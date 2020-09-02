import '@testing-library/jest-dom/extend-expect';
import { render } from '@testing-library/react';
// import 'mutationobserver-shim';
import React from 'react';
import Mission from './mission';

test('DownPage renders correctly', () => {
  const { queryByTestId } = render(<Mission />);

  expect(queryByTestId('mission-test')).toBeTruthy();
});
