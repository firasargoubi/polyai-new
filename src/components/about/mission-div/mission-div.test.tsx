import '@testing-library/jest-dom/extend-expect';
import { render } from '@testing-library/react';
// import 'mutationobserver-shim';
import React from 'react';
import MissionDiv from './mission-div';

test('DownPage renders correctly', () => {
  const { queryByTestId } = render(<MissionDiv name="opportunite" />);

  expect(queryByTestId('missiondiv-test')).toBeTruthy();
});
