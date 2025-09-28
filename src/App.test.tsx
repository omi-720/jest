import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders main heading", () => {
  render(<App />);
  const headingElement = screen.getByText(
    /React Testing Library \(RTL\) Demo/i
  );
  expect(headingElement).toBeInTheDocument();
});

test("renders all three component headings", () => {
  render(<App />);

  expect(screen.getByText(/Counter App/i)).toBeInTheDocument();
  expect(screen.getByText(/Login Form App/i)).toBeInTheDocument();
  expect(screen.getByText(/Todo App/i)).toBeInTheDocument();
});

test("renders footer text", () => {
  render(<App />);
  const footerText = screen.getByText(
    /Built with React and tested with React Testing Library/i
  );
  expect(footerText).toBeInTheDocument();
});
