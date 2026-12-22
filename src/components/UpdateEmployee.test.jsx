
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { http, HttpResponse } from "msw";
import { server } from "../mocks/server";
import UpdateEmployee from "./UpdateEmployee";

describe("UpdateEmployee Integration Test", () => {
    it("should update employee successfully", async () => {
        server.use(
            http.put(
                "https://jsonplaceholder.typicode.com/users/:id",
                async ({ request }) => {
                    const employee = await request.json();

                    return HttpResponse.json({
                        id: 1,
                        ...employee,
                    });
                }
            )
        );

        const user = userEvent.setup();

        render(<UpdateEmployee />);

        await user.click(
            screen.getByRole("button", {
                name: "Update Employee",
            })
        );

        expect(
            await screen.findByText("Employee updated successfully!")
        ).toBeInTheDocument();
    });
});
