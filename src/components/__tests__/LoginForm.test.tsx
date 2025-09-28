import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoginForm from "../LoginForm";

describe("LoginForm Component", () => {
  test("renders the form correctly", () => {
    render(<LoginForm />);

    // Check for heading
    const heading = screen.getByRole("heading", { name: /login form app/i });
    expect(heading).toBeInTheDocument();

    // Check for form elements
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /login/i })).toBeInTheDocument();
  });

  test("typing works in email input", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    const emailInput = screen.getByTestId("email-input");

    await user.type(emailInput, "test@example.com");

    expect(emailInput).toHaveValue("test@example.com");
  });

  test("typing works in password input", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    const passwordInput = screen.getByTestId("password-input");

    await user.type(passwordInput, "password123");

    expect(passwordInput).toHaveValue("password123");
  });

  test("submitting the form shows welcome message", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    const emailInput = screen.getByTestId("email-input");
    const passwordInput = screen.getByTestId("password-input");
    const loginButton = screen.getByTestId("login-button");

    // Fill out the form
    await user.type(emailInput, "john@example.com");
    await user.type(passwordInput, "mypassword");

    // Submit the form
    await user.click(loginButton);

    // Check welcome message appears
    const welcomeMessage = screen.getByTestId("welcome-message");
    expect(welcomeMessage).toBeInTheDocument();
    expect(welcomeMessage).toHaveTextContent("Welcome, john@example.com!");

    // Check form is no longer visible
    expect(screen.queryByTestId("login-form")).not.toBeInTheDocument();
  });

  test("form does not submit with empty fields", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    const loginButton = screen.getByTestId("login-button");

    // Try to submit with empty fields
    await user.click(loginButton);

    // Welcome message should not appear
    expect(screen.queryByTestId("welcome-message")).not.toBeInTheDocument();

    // Form should still be visible
    expect(screen.getByTestId("login-form")).toBeInTheDocument();
  });

  test("logout functionality works", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    const emailInput = screen.getByTestId("email-input");
    const passwordInput = screen.getByTestId("password-input");
    const loginButton = screen.getByTestId("login-button");

    // Login first
    await user.type(emailInput, "test@example.com");
    await user.type(passwordInput, "password");
    await user.click(loginButton);

    // Verify logged in
    expect(screen.getByTestId("welcome-message")).toBeInTheDocument();

    // Logout
    const logoutButton = screen.getByTestId("logout-button");
    await user.click(logoutButton);

    // Check we're back to the login form
    expect(screen.queryByTestId("welcome-message")).not.toBeInTheDocument();
    expect(screen.getByTestId("login-form")).toBeInTheDocument();

    // Check inputs are cleared
    expect(screen.getByTestId("email-input")).toHaveValue("");
    expect(screen.getByTestId("password-input")).toHaveValue("");
  });
});
