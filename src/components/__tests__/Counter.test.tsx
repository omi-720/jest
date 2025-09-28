import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Counter from "../Counter";

describe("Counter Component", () => {
  test("renders the counter heading", () => {
    render(<Counter />);
    const heading = screen.getByRole("heading", { name: /counter app/i });
    expect(heading).toBeInTheDocument();
  });

  test("renders with initial count of 0", () => {
    render(<Counter />);
    const countValue = screen.getByTestId("count-value");
    expect(countValue).toHaveTextContent("Count: 0");
  });

  test("increments count when increment button is clicked", async () => {
    const user = userEvent.setup();
    render(<Counter />);

    const incrementButton = screen.getByTestId("increment-button");
    const countValue = screen.getByTestId("count-value");

    await user.click(incrementButton);
    expect(countValue).toHaveTextContent("Count: 1");

    await user.click(incrementButton);
    expect(countValue).toHaveTextContent("Count: 2");
  });

  test("decrements count when decrement button is clicked", async () => {
    const user = userEvent.setup();
    render(<Counter />);

    const decrementButton = screen.getByTestId("decrement-button");
    const countValue = screen.getByTestId("count-value");

    await user.click(decrementButton);
    expect(countValue).toHaveTextContent("Count: -1");

    await user.click(decrementButton);
    expect(countValue).toHaveTextContent("Count: -2");
  });

  test("increment and decrement work together", async () => {
    const user = userEvent.setup();
    render(<Counter />);

    const incrementButton = screen.getByTestId("increment-button");
    const decrementButton = screen.getByTestId("decrement-button");
    const countValue = screen.getByTestId("count-value");

    // Increment to 3
    await user.click(incrementButton);
    await user.click(incrementButton);
    await user.click(incrementButton);
    expect(countValue).toHaveTextContent("Count: 3");

    // Decrement to 1
    await user.click(decrementButton);
    await user.click(decrementButton);
    expect(countValue).toHaveTextContent("Count: 1");
  });
});
