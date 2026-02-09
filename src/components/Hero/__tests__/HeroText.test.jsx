import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import HeroText from "../HeroText";

describe("HeroText Component", () => {
  const mockProps = {
    heading: "The POT Manifesto",
    headingLevel: "3",
    listItems: ["Product over Process", "Value over Bugs"],
    poemLines: ["Test before you build", "Quality is a mindset"],
    textBody: ["This is the definitive guide to the role."],
    colorClass: "lite-blue-r",
    dataTestId: "manifesto-section"
  };

  it("renders the correct heading tag and text", () => {
    render(<HeroText {...mockProps} />);
    
    // Check Case: Verify dynamic heading level (h3) is rendered
    const heading = screen.getByRole("heading", { level: 3 });
    expect(heading.textContent).toBe(mockProps.heading);
  });

  it("renders list items as an unordered list by default", () => {
    render(<HeroText {...mockProps} listAs="ul" />);
    
    // Check Case: Verify standard list rendering for structured data
    const list = screen.getByRole("list");
    const items = screen.getAllByRole("listitem");
    
    expect(list).toBeDefined();
    expect(items).toHaveLength(2);
    expect(items[0].textContent).toBe("Product over Process");
  });

  it("renders list items as manifesto-point divs when listAs is 'p'", () => {
    const { container } = render(<HeroText {...mockProps} listAs="p" />);
    
    // Check Case: Verify 'p' style for better visual breathing room in manifestos
    const points = container.querySelectorAll(".manifesto-point");
    expect(points).toHaveLength(2);
    expect(screen.queryByRole("list")).toBeNull();
  });

  it("renders poem lines with the correct CSS class", () => {
    const { container } = render(<HeroText {...mockProps} />);
    
    // Check Case: Verify decorative 'poem' lines for slogans
    const poemContainer = container.querySelector(".manifesto-poem");
    const lines = container.querySelectorAll(".poem-line");
    
    expect(poemContainer).toBeDefined();
    expect(lines).toHaveLength(2);
    expect(lines[0].textContent).toBe("Test before you build");
  });

  it("renders paragraphs in the text body", () => {
    render(<HeroText {...mockProps} />);
    
    // Check Case: Verify generic text body content
    expect(screen.getByText("This is the definitive guide to the role.")).toBeDefined();
  });

  it("applies the provided colorClass to the section", () => {
    render(<HeroText {...mockProps} />);
    const section = screen.getByTestId("manifesto-section");
    
    // Check Case: Verify visual theme application
    expect(section.className).toContain("lite-blue-r");
  });
});