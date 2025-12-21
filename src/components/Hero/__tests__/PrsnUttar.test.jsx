import { render } from '@testing-library/react';
import { beforeEach, describe, it, vi } from 'vitest';
import PrsnUttar from '../PrsnUttar.jsx';

describe('PrsnUttar DOM safety', () => {
  beforeEach(() => {
    // suppress expected console warnings in tests if any
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('renders answers containing lists without DOM nesting errors', () => {
    const qaPairs = [
      {
        question: 'List question',
        answer: (
          <div>
            <p>Intro</p>
            <ul>
              <li>one</li>
              <li>two</li>
            </ul>
          </div>
        ),
      },
    ];

    const { container } = render(<PrsnUttar qaPairs={qaPairs} dataTestId="qa-test" />);

    // should render the list items
    expect(container.querySelectorAll('li').length).toBe(2);
  });
});
