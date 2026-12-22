import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import EmployeeList from "./EmployeeList";
import { server } from "../mocks/server";
import { http, HttpResponse } from "msw";

describe("EmployeeList Integration Test", () => {
  it("should fetch and display employees from API", async () => {
    render(<EmployeeList />);

    expect(screen.getByText("Loading employees...")).toBeInTheDocument();

    expect(await screen.findByText("Rahul")).toBeInTheDocument();

    expect(screen.getByText("Priya")).toBeInTheDocument();
  });

  it("should display an error when API returns 500", async () => {
    server.use(
      http.get("https://jsonplaceholder.typicode.com/users", () => {
        return new HttpResponse(null, {
          status: 500,
        });
      }),
    );

    render(<EmployeeList />);

    expect(
      await screen.findByText("Failed to fetch employees"),
    ).toBeInTheDocument();
  });
});
