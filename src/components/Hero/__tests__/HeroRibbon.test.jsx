import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import HeroRibbon from "../HeroRibbon";

describe("HeroRibbon Component", () => {
  const mockHelpers = [
    { text: "SQL Queries", href: "/sql", tooltip: "Database help" },
    { text: "API Snippets", href: "/api", tooltip: "Endpoint help" },
    { text: "Log Analysis", href: "/logs", tooltip: "Debugging help" },
    { text: "Excess Link", href: "/extra" }, // This should be sliced out
  ];

  it("renders the static text correctly", () => {
    render(<HeroRibbon staticText="Quick Helpers:" />);
    
    // Check Case: Verify the ribbon's identifying label
    expect(screen.getByText("Quick Helpers:")).toBeDefined();
  });

  it("renders exactly three helper links even if more are provided", () => {
    render(<HeroRibbon staticText="Test" helpers={mockHelpers} />);
    
    // Check Case: Verify the intentional constraint to prevent UI clutter
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(3);
    expect(screen.queryByText("Excess Link")).toBeNull();
  });

  it("renders tooltips when provided in the helper object", () => {
    const { container } = render(<HeroRibbon staticText="Test" helpers={mockHelpers} />);
    
    // Check Case: Verify the visibility of contextual helper text
    const tooltip = container.querySelector(".ribbon-tooltip");
    expect(tooltip).toBeDefined();
    expect(tooltip.textContent).toBe("Database help");
  });

  it("applies the colorClass to the container", () => {
    const { container } = render(
      <HeroRibbon staticText="Test" colorClass="custom-ribbon-style" />
    );
    
    // Check Case: Verify theme consistency across different site sections
    const ribbon = container.firstChild;
    expect(ribbon.className).toContain("custom-ribbon-style");
  });
});