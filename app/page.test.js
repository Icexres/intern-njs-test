import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Home from "./page";

describe("Home Page", () => {
  test("renders the welcome heading", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        name: "Welcome to my Next.js App",
      })
    ).toBeInTheDocument();
  });

  test("displays a message when Get Started is clicked", async () => {
    const user = userEvent.setup();

    render(<Home />);

    const button = screen.getByRole("button", {
      name: "Get Started",
    });

    await user.click(button);

    expect(
      screen.getByText("Welcome! You clicked the button.")
    ).toBeInTheDocument();
  });
});
