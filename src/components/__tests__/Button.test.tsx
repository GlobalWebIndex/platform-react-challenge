import { render, screen } from '@testing-library/react';
import Button from '@components/Button';

describe('Button', () => {
  it('renders the Button component', () => {
    render(<Button text="Test" />);

    expect(screen.getByText(`Test`)).toBeInTheDocument();
  });
});
