import React from "react";
import "mutationobserver-shim";
import { render, fireEvent, queryByTestId } from "@testing-library/react";
import FormPropos from "./formPropos";
import "@testing-library/jest-dom/extend-expect";


describe.only('Form', () => {
  
test('FormPropos renders correctly', () => {
  const { queryByTestId } = render(< FormPropos />);

  expect(queryByTestId('formpropos-test')).toBeTruthy();
});

});

