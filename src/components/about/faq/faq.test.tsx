import React from "react";
import "../about/downPage/node_modules/mutationobserver-shim";
import { render, fireEvent, queryByTestId } from "@testing-library/react";
import Faq from "./faq";
import "../about/collaborators/node_modules/@testing-library/jest-dom/extend-expect";

test('Faq renders correctly', () => {
  const { queryByTestId } = render(<Faq />);

  expect(queryByTestId('faq-test')).toBeTruthy();
});
