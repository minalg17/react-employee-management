import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import LoginForm from "./LoginForm";

describe("LoginForm Component", () => {
  it("should call onLogin when the form is submitted", async () => {
    const handleLogin = vi.fn();
    const user = userEvent.setup();

    render(<LoginForm onLogin={handleLogin} />);

    const emailInput = screen.getByPlaceholderText("Enter email");
    const loginButton = screen.getByRole("button", {
      name: "Login",
    });

    await user.type(emailInput, "test@example.com");
    await user.click(loginButton);

    expect(handleLogin).toHaveBeenCalledTimes(1);
  });

  it("should not submit when email is empty", async () => {
    const handleLogin = vi.fn();
    const user = userEvent.setup();

    render(<LoginForm onLogin={handleLogin} />);

    const loginButton = screen.getByRole("button", {
      name: "Login",
    });

    await user.click(loginButton);

    expect(handleLogin).not.toHaveBeenCalled();
  });
});
