
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { http, HttpResponse } from "msw";
import { server } from "../mocks/server";
import DeleteEmployee from "./DeleteEmployee";

describe("DeleteEmployee Integration Test", () => {
    it("should delete employee successfully", async () => {
        server.use(
            http.delete(
                "https://jsonplaceholder.typicode.com/users/:id",
                () => {
                    return new HttpResponse(null, {
                        status: 200,
                    });
                }
            )
        );

        const user = userEvent.setup();

        render(<DeleteEmployee />);

        await user.click(
            screen.getByRole("button", {
                name: "Delete Employee",
            })
        );

        expect(
            await screen.findByText("Employee deleted successfully!")
        ).toBeInTheDocument();
    });
});
