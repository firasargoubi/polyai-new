import React from 'react';
import '../about/downPage/node_modules/mutationobserver-shim';
import { render, fireEvent, queryByTestId } from '@testing-library/react';
import TeamCard from './team-card';
import '../about/collaborators/node_modules/@testing-library/jest-dom/extend-expect';

test('TeamCard renders correctly', () => {
  const { queryByTestId } = render(<TeamCard name='nom' image='teamcardtest' poste='poste' texte='texte' />);

  expect(queryByTestId('teamcard-test')).toBeTruthy();
});
