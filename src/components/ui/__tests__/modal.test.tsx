import { render, screen, within } from '../../../testing/test-utils';
import { Modal } from '../modal';

describe('Modal', () => {
  test('renders when open', () => {
    render(
      <Modal isOpen={true} onClose={vi.fn()} title="Test Modal">
        <div>Modal Content</div>
      </Modal>,
    );

    const modal = screen.getByRole('dialog');
    expect(modal).toBeInTheDocument();
    expect(within(modal).getByText('Test Modal')).toBeInTheDocument();
    expect(within(modal).getByText('Modal Content')).toBeInTheDocument();
  });
});
