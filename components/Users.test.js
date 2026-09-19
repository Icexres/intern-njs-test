import { render, screen } from "@testing-library/react";
import Users from "./Users";

describe("Users component", () => {
  test("shows loading message initially", () => {
    global.fetch = jest.fn(() => new Promise(() => {}));

    render(<Users />);

    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  test("displays users after API request", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve([
            { id: 1, name: "John Doe" },
            { id: 2, name: "Jane Doe" },
          ]),
      })
    );

    render(<Users />);

    expect(
      await screen.findByText("John Doe")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Jane Doe")
    ).toBeInTheDocument();
  });

  test("shows error when API request fails", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
      })
    );

    render(<Users />);

    expect(
      await screen.findByText("Failed to load users")
    ).toBeInTheDocument();
  });
});
