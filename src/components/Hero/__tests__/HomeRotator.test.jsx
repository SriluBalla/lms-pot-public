import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import HomeRotator from "../HomeRotator";

const mockSlides = [
  { id: "s1", title: "Slide 1", ctaText: "Btn 1", ctaLink: "/1" },
  { id: "s2", title: "Slide 2", ctaText: "Btn 2", ctaLink: "/2" },
];

describe("HomeRotator Component", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it("renders the first slide by default", () => {
    render(<HomeRotator slides={mockSlides} />);
    const firstSlide = screen.getByText("Slide 1");
    expect(firstSlide).toBeDefined();
  });

  it("navigates to the next slide when the right arrow is clicked", () => {
    render(<HomeRotator slides={mockSlides} />);
    const nextButton = screen.getByLabelText("Next Slide");
    
    fireEvent.click(nextButton);
    
    expect(screen.getByText("Slide 2")).toBeDefined();
  });

  it("pauses the auto-rotation when the mouse enters the wrapper", () => {
    render(<HomeRotator slides={mockSlides} interval={1000} />);
    const wrapper = screen.getByLabelText("Next Slide").parentElement;

    // Simulate hover
    fireEvent.mouseEnter(wrapper);
    
    // Advance time by the interval
    act(() => {
      vi.advanceTimersByTime(1000);
    });

    // Check Case: Slide should still be Slide 1 because it's paused
    expect(screen.getByText("Slide 1")).toBeDefined();
  });

  it("resumes rotation when mouse leaves the wrapper", () => {
    render(<HomeRotator slides={mockSlides} interval={1000} />);
    const wrapper = screen.getByLabelText("Next Slide").parentElement;

    fireEvent.mouseEnter(wrapper);
    fireEvent.mouseLeave(wrapper);

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    // Should have rotated to Slide 2
    expect(screen.getByText("Slide 2")).toBeDefined();
  });

  it("stops auto-playing permanently when a navigation bubble is clicked", () => {
    render(<HomeRotator slides={mockSlides} interval={1000} />);
    const bubble2 = screen.getByLabelText("Go to slide 2");

    fireEvent.click(bubble2);
    
    act(() => {
      vi.advanceTimersByTime(3000);
    });

    // Check Case: User manual intent overrides auto-play
    expect(screen.getByText("Slide 2")).toBeDefined();
  });
});