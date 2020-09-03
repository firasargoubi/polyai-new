import '@testing-library/jest-dom/extend-expect';
import { render } from '@testing-library/react';
// import 'mutationobserver-shim';
import React from 'react';
import PersonCard from './person-card';

test('PersonCard renders correctly', () => {
  const { queryByTestId } = render(<PersonCard name="nom" 
  image="teamcardtest" poste="poste" texte="texte" backBackgroundColor="#ffffff" linkedin="" folder="members"/>);

  expect(queryByTestId('teamcard-test')).toBeTruthy();
});
