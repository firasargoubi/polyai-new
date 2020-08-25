import '@testing-library/jest-dom/extend-expect';
import { render } from '@testing-library/react';
// import 'mutationobserver-shim';
import React from 'react';
import TeamCard from './team-card';

test('TeamCard renders correctly', () => {
  const { queryByTestId } = render(<TeamCard name="nom" image="teamcardtest" poste="poste" texte="texte" />);

  expect(queryByTestId('teamcard-test')).toBeTruthy();
});
