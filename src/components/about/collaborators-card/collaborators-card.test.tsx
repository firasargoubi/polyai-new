import React from "react";
import { render, fireEvent, queryByTestId } from "@testing-library/react";
import CollaboratorsCard from "./collaboratorsCard";
import "../about/collaborators/node_modules/@testing-library/jest-dom/extend-expect";

test("CollaboratorsCard renders correctly", () => {
  const { queryByTestId } = render(<CollaboratorsCard 
    name= 'nom'
    image='collabtest'
    poste= 'poste'
    texte= 'texte'/>);

  expect(queryByTestId("collaboratorsCard-test")).toBeTruthy();
});
