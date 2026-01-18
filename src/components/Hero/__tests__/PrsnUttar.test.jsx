// src/components/Hero/__tests__/PrsnUttar.test.jsx
import { render, screen } from '@testing-library/react';
import PrsnUttar from '../PrsnUttar';

describe('PrsnUttar Component', () => {
  const mockData = [
    { question: "What is POT?", answer: "Product Owner in Test" }
  ];

  it('renders the heading and Q&A pairs correctly', () => {
    render(<PrsnUttar heading="Testing" qaPairs={mockData} />);
    
    expect(screen.getByText(/Prsn Uttar — Testing/i)).toBeInTheDocument();
    expect(screen.getByText(/Product Owner in Test/i)).toBeInTheDocument();
  });

  it('uses the correct heading level', () => {
    render(<PrsnUttar heading="Title" headingLevel="1" qaPairs={mockData} />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
  });
});