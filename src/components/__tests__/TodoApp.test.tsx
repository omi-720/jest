import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TodoApp from "../TodoApp";

describe("TodoApp Component", () => {
  test("renders input and add button", () => {
    render(<TodoApp />);

    // Check for heading
    const heading = screen.getByRole("heading", { name: /todo app/i });
    expect(heading).toBeInTheDocument();

    // Check for input and button
    const input = screen.getByTestId("todo-input");
    const addButton = screen.getByTestId("add-button");

    expect(input).toBeInTheDocument();
    expect(addButton).toBeInTheDocument();
    expect(input).toHaveAttribute("placeholder", "Enter a todo...");
  });

  test("shows no todos message initially", () => {
    render(<TodoApp />);

    const noTodosMessage = screen.getByTestId("no-todos-message");
    expect(noTodosMessage).toBeInTheDocument();
    expect(noTodosMessage).toHaveTextContent("No todos yet. Add one above!");
  });

  test("adding a todo updates the list", async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const input = screen.getByTestId("todo-input");
    const addButton = screen.getByTestId("add-button");

    // Add a todo
    await user.type(input, "Buy groceries");
    await user.click(addButton);

    // Check todo was added
    expect(screen.getByText("Buy groceries")).toBeInTheDocument();
    expect(screen.queryByTestId("no-todos-message")).not.toBeInTheDocument();

    // Check input was cleared
    expect(input).toHaveValue("");

    // Check todo count
    expect(screen.getByText("Total todos: 1")).toBeInTheDocument();
  });

  test("adding multiple todos updates the list correctly", async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const input = screen.getByTestId("todo-input");
    const addButton = screen.getByTestId("add-button");

    // Add first todo
    await user.type(input, "First todo");
    await user.click(addButton);

    // Add second todo
    await user.type(input, "Second todo");
    await user.click(addButton);

    // Check both todos are present
    expect(screen.getByText("First todo")).toBeInTheDocument();
    expect(screen.getByText("Second todo")).toBeInTheDocument();
    expect(screen.getByText("Total todos: 2")).toBeInTheDocument();
  });

  test("adding a todo with Enter key works", async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const input = screen.getByTestId("todo-input");

    // Type and press Enter
    await user.type(input, "Learn React Testing{enter}");

    // Check todo was added
    expect(screen.getByText("Learn React Testing")).toBeInTheDocument();
    expect(input).toHaveValue("");
  });

  test("empty or whitespace-only todos are not added", async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const input = screen.getByTestId("todo-input");
    const addButton = screen.getByTestId("add-button");

    // Try to add empty todo
    await user.click(addButton);
    expect(screen.getByTestId("no-todos-message")).toBeInTheDocument();

    // Try to add whitespace-only todo
    await user.type(input, "   ");
    await user.click(addButton);
    expect(screen.getByTestId("no-todos-message")).toBeInTheDocument();
    expect(screen.getByText("Total todos: 0")).toBeInTheDocument();
  });

  test("deleting a todo removes it from the list", async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const input = screen.getByTestId("todo-input");
    const addButton = screen.getByTestId("add-button");

    // Add a todo
    await user.type(input, "Todo to delete");
    await user.click(addButton);

    // Verify todo was added
    expect(screen.getByText("Todo to delete")).toBeInTheDocument();
    expect(screen.getByText("Total todos: 1")).toBeInTheDocument();

    // Find and click delete button
    const deleteButton = screen.getByRole("button", { name: /delete/i });
    await user.click(deleteButton);

    // Verify todo was deleted
    expect(screen.queryByText("Todo to delete")).not.toBeInTheDocument();
    expect(screen.getByTestId("no-todos-message")).toBeInTheDocument();
    expect(screen.getByText("Total todos: 0")).toBeInTheDocument();
  });

  test("deleting one todo from multiple todos works correctly", async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const input = screen.getByTestId("todo-input");
    const addButton = screen.getByTestId("add-button");

    // Add multiple todos
    await user.type(input, "Keep this todo");
    await user.click(addButton);

    await user.type(input, "Delete this todo");
    await user.click(addButton);

    await user.type(input, "Keep this one too");
    await user.click(addButton);

    // Verify all todos are present
    expect(screen.getByText("Keep this todo")).toBeInTheDocument();
    expect(screen.getByText("Delete this todo")).toBeInTheDocument();
    expect(screen.getByText("Keep this one too")).toBeInTheDocument();
    expect(screen.getByText("Total todos: 3")).toBeInTheDocument();

    // Find and click the delete button for the middle todo
    const deleteButtons = screen.getAllByRole("button", { name: /delete/i });
    await user.click(deleteButtons[1]); // Delete the second todo

    // Verify correct todo was deleted
    expect(screen.getByText("Keep this todo")).toBeInTheDocument();
    expect(screen.queryByText("Delete this todo")).not.toBeInTheDocument();
    expect(screen.getByText("Keep this one too")).toBeInTheDocument();
    expect(screen.getByText("Total todos: 2")).toBeInTheDocument();
  });
});
