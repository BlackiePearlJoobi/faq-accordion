import { render, screen, fireEvent } from "@testing-library/react";
import Accordion from "../components/Accordion";

xdescribe("Accordion component", () => {
  const question = "What is Frontend Mentor?";
  const answer = "Frontend Mentor helps you improve your coding skills.";
  const onToggle = jest.fn();

  const renderAccordion = (isOpen = false) => {
    return render(
      <Accordion
        question={question}
        answer={answer}
        isOpen={isOpen}
        onToggle={onToggle}
      />,
    );
  };

  it("renders the question text", () => {
    renderAccordion();
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      question,
    );
  });

  it("renders the answer text", () => {
    renderAccordion();
    expect(screen.getByText(answer)).toBeInTheDocument();
  });

  it("sets aria-expanded correctly when closed", () => {
    renderAccordion(false);
    const button = screen.getByRole("button", { name: question });
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("calls onToggle when the button is clicked", () => {
    renderAccordion();
    const button = screen.getByRole("button", { name: question });
    fireEvent.click(button);
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it("applies the 'open' class when isOpen is true", () => {
    const { container } = renderAccordion(true);
    expect(container.querySelector("article")).toHaveClass("open");
  });

  it("links aria-controls and aria-labelledby correctly", () => {
    renderAccordion();
    const button = screen.getByRole("button", { name: question });
    const region = screen.getByRole("region");

    expect(button).toHaveAttribute("aria-controls", `panel-${question}`);
    expect(region).toHaveAttribute("aria-labelledby", `accordion-${question}`);
  });
});
