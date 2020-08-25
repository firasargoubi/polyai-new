import '@testing-library/jest-dom/extend-expect';
import { render } from '@testing-library/react';
import 'mutationobserver-shim';
import React from 'react';
import FormPropos from './form-propos';

describe.only('Form', () => {
  
  test('FormPropos renders correctly', () => {
    const { queryByTestId } = render(< FormPropos />);

    expect(queryByTestId('formpropos-test')).toBeTruthy();
  });

});

