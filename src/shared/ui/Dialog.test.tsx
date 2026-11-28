import { fireEvent, render, screen } from '@testing-library/react';
import { Dialog } from './Dialog';

const renderDialog = (open = true, onClose = vi.fn()) => {
  const view = render(
    <Dialog open={open} onClose={onClose} labelledBy="dialog-title">
      <h2 id="dialog-title">Custom Color Studio</h2>
    </Dialog>,
  );
  return { ...view, onClose };
};

describe('Dialog', () => {
  it('renders an accessible modal and focuses it', () => {
    renderDialog();
    const dialog = screen.getByRole('dialog', { name: 'Custom Color Studio' });

    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveFocus();
    expect(document.body.style.overflow).toBe('hidden');
  });

  it('closes on Escape and backdrop click', () => {
    const { onClose } = renderDialog();

    fireEvent.keyDown(document, { key: 'Escape' });
    fireEvent.click(screen.getByRole('dialog').previousElementSibling!);

    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('restores scrolling when closed', () => {
    const { rerender, onClose } = renderDialog();

    rerender(
      <Dialog open={false} onClose={onClose} labelledBy="dialog-title">
        <h2 id="dialog-title">Custom Color Studio</h2>
      </Dialog>,
    );

    expect(document.body.style.overflow).toBe('');
  });

  it('renders nothing while closed', () => {
    renderDialog(false);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
