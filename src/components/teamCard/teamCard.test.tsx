import React from 'react';
import 'mutationobserver-shim';
import { render, fireEvent, queryByTestId } from '@testing-library/react';
import TeamCard from './teamCard';
import '@testing-library/jest-dom/extend-expect';

test('TeamCard renders correctly', () => {
  const { queryByTestId } = render(<TeamCard name='nom' image='teamcardtest' poste='poste' texte='texte' />);

  expect(queryByTestId('teamcard-test')).toBeTruthy();
});
