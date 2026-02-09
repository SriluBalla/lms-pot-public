import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import HeroFull from "../HeroFull";

describe("HeroFull Component", () => {
  const mockProps = {
    title: "Product Owner in Test™",
    subtitle: "Taking Product Responsibility",
    imageSrc: "images/hero/QAvsPOT.jpg",
    imageAlt: "POT Comparison Image",
    dataTestId: "hero-full-component"
  };

  it("renders the title and subtitle correctly", () => {
    render(<HeroFull {...mockProps} />);
    
    // Check Case: Verify the primary heading is present
    expect(screen.getByText(mockProps.title)).toBeDefined();
    
    // Check Case: Verify the subtitle is rendered
    expect(screen.getByText(mockProps.subtitle)).toBeDefined();
  });

  it("applies the background image style correctly", () => {
    const { container } = render(<HeroFull {...mockProps} />);
    const slideDiv = container.firstChild;

    // Verify the background image URL construction
    // Note: Vitest/JSDOM may resolve the base URL differently, so we check for the substring
    expect(slideDiv.style.backgroundImage).toContain(mockProps.imageSrc);
  });

  it("renders children elements in the actions slot", () => {
    render(
      <HeroFull {...mockProps}>
        <button data-testid="test-button">Explore</button>
      </HeroFull>
    );

    // Check Case: Verify that the children slot (hfb-actions) is functional
    expect(screen.getByTestId("test-button")).toBeDefined();
    expect(screen.getByText("Explore")).toBeDefined();
  });

  it("assigns the data-testid for automation", () => {
    render(<HeroFull {...mockProps} />);
    
    // Check Case: Verification for SDET/Automation needs
    expect(screen.getByTestId(mockProps.dataTestId)).toBeDefined();
  });
});