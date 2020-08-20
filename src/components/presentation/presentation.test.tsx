import React from "react";
import "mutationobserver-shim";
import { render, fireEvent, queryByTestId } from "@testing-library/react";
import Presentation from "./presentation";
import "@testing-library/jest-dom/extend-expect";

test("DownPage renders correctly", () => {
  const { queryByTestId } = render(<Presentation/>);

  expect(queryByTestId('presentation-test')).toBeTruthy();
});
