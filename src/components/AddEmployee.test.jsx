import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { http, HttpResponse } from "msw";
import { server } from "../mocks/server";
import AddEmployee from "./AddEmployee";

describe("AddEmployee Integration Test", () => {
  it("should add an employee successfully", async () => {
    const user = userEvent.setup();

    render(<AddEmployee />);

    await user.type(screen.getByPlaceholderText("Employee name"), "Anita");

    await user.click(screen.getByRole("button", { name: "Add Employee" }));

    expect(
      await screen.findByText("Employee added successfully!"),
    ).toBeInTheDocument();
  });

  it("should send the correct employee name to API", async () => {
    let receivedEmployee = null;

    server.use(
      http.post(
        "https://jsonplaceholder.typicode.com/users",
        async ({ request }) => {
          receivedEmployee = await request.json();

          return HttpResponse.json(
            { id: 4, ...receivedEmployee },
            { status: 201 },
          );
        },
      ),
    );

    const user = userEvent.setup();

    render(<AddEmployee />);

    await user.type(screen.getByPlaceholderText("Employee name"), "Anita");

    await user.click(screen.getByRole("button", { name: "Add Employee" }));

    await screen.findByText("Employee added successfully!");

    expect(receivedEmployee).toEqual({
      name: "Anita",
    });
  });
});
