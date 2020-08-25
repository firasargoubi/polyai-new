import React from "react";
import "mutationobserver-shim";
import { render, fireEvent, queryByTestId } from "@testing-library/react";
import DownPage from "./down-page";
import "../about/collaborators/node_modules/@testing-library/jest-dom/extend-expect";

test('DownPage renders correctly', () => {
  const { queryByTestId } = render(< DownPage/>);

  expect(queryByTestId('downpage-test')).toBeTruthy();
});
