import '@testing-library/jest-dom/extend-expect';
import { render } from '@testing-library/react';
// import 'mutationobserver-shim';
import React from 'react';
import PersonCard from './person-card';

test('TeamCard renders correctly', () => {
  const { queryByTestId } = render(<PersonCard name="nom" image="teamcardtest" poste="poste" texte="texte" />);

  expect(queryByTestId('teamcard-test')).toBeTruthy();
});
