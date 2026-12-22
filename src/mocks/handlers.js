import { http, HttpResponse } from "msw";

export const handlers = [
  http.get("https://jsonplaceholder.typicode.com/users", () => {
    return HttpResponse.json([
      {
        id: 1,
        name: "Rahul",
        email: "rahul@example.com",
      },
      {
        id: 2,
        name: "Priya",
        email: "priya@example.com",
      },
    ]);
  }),

  http.post(
    "https://jsonplaceholder.typicode.com/users",
    async ({ request }) => {
      const employee = await request.json();

      return HttpResponse.json(
        {
          id: 3,
          name: employee.name,
        },
        { status: 201 },
      );
    },
  ),

  http.delete(
    "https://jsonplaceholder.typicode.com/users/:id",
    ({ params }) => {
      return new HttpResponse(null, {
        status: 200,
      });
    },
  ),

  http.put(
    "https://jsonplaceholder.typicode.com/users/:id",
    async ({ request }) => {
      const employee = await request.json();

      return HttpResponse.json({
        id: 1,
        ...employee,
      });
    },
  ),
];
