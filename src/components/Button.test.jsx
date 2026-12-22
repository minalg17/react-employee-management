import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Button from "./Button";

describe("Button Component", () => {
  it("should display the button text", () => {
    render(<Button text="Click Me" onClick={() => {}} />);

    const button = screen.getByRole("button", {
      name: "Click Me",
    });

    expect(button).toBeInTheDocument();
  });

  it("should call onClick when clicked", async () => {
    const handleClick = vi.fn();

    const user = userEvent.setup();

    render(<Button text="Click Me" onClick={handleClick} />);

    await user.click(screen.getByRole("button", { name: "Click Me" }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("should be disabled when disabled prop is true", () => {
    render(<Button text="Submit" onClick={() => {}} disabled={true} />);

    const button = screen.getByRole("button", {
      name: "Submit",
    });

    expect(button).toBeDisabled();
  });
});
