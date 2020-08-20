import React from "react";
import "mutationobserver-shim";
import { render, fireEvent, queryByTestId } from "@testing-library/react";
import MissionDiv from "./missionDiv";
import "@testing-library/jest-dom/extend-expect";

test("DownPage renders correctly", () => {
  const { queryByTestId } = render(<MissionDiv name='opportunite' />);

  expect(queryByTestId('missiondiv-test')).toBeTruthy();
});
