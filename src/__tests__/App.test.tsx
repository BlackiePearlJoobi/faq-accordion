import { render, screen, fireEvent } from "@testing-library/react";
import App from "../App";

describe("Accordion behavior in App", () => {
  it("opens one accordion at a time", () => {
    render(<App />);

    const buttons = screen.getAllByRole("button");

    const first = buttons[0];
    const second = buttons[1];

    // Initially all closed
    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(second).toHaveAttribute("aria-expanded", "false");

    // Open the first accordion
    fireEvent.click(first);
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(second).toHaveAttribute("aria-expanded", "false");

    // Open the second accordion
    fireEvent.click(second);
    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(second).toHaveAttribute("aria-expanded", "true");
  });

  it("closes an accordion when clicking it again", () => {
    render(<App />);

    const buttons = screen.getAllByRole("button");
    const first = buttons[0];

    // Open
    fireEvent.click(first);
    expect(first).toHaveAttribute("aria-expanded", "true");

    // Close
    fireEvent.click(first);
    expect(first).toHaveAttribute("aria-expanded", "false");
  });
});
