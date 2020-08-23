import React from "react";
import "../about/downPage/node_modules/mutationobserver-shim";
import { render, fireEvent, queryByTestId } from "@testing-library/react";
import Presentation from "./presentation";
import "../about/collaborators/node_modules/@testing-library/jest-dom/extend-expect";

test("DownPage renders correctly", () => {
  const { queryByTestId } = render(<Presentation/>);

  expect(queryByTestId('presentation-test')).toBeTruthy();
});
