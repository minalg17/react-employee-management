
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { useState } from "react";
import Input from "./Input";

function TestComponent() {
    const [name, setName] = useState("");

    return (
        <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
        />
    );
}

describe("Input Component", () => {
    it("should allow users to type their name", async () => {
        const user = userEvent.setup();

        render(<TestComponent />);

        const input = screen.getByPlaceholderText("Enter your name");

        await user.type(input, "Meenal");

        expect(input).toHaveValue("Meenal");
    });
});
