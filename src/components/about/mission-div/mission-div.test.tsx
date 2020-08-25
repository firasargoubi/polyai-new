import React from "react";
import "../about/downPage/node_modules/mutationobserver-shim";
import { render, fireEvent, queryByTestId } from "@testing-library/react";
import MissionDiv from "./mission-div";
import "../about/collaborators/node_modules/@testing-library/jest-dom/extend-expect";

test("DownPage renders correctly", () => {
  const { queryByTestId } = render(<MissionDiv name='opportunite' />);

  expect(queryByTestId('missiondiv-test')).toBeTruthy();
});
