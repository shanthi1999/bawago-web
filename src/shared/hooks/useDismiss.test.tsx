import { fireEvent, render, screen } from '@testing-library/react';
import { useDismiss } from './useDismiss';

const Harness = ({ open, onDismiss }: { open: boolean; onDismiss: () => void }) => {
  const ref = useDismiss<HTMLDivElement>(open, onDismiss);
  return (
    <>
      <div ref={ref}>
        <button type="button">Inside</button>
      </div>
      <button type="button">Outside</button>
    </>
  );
};

describe('useDismiss', () => {
  it('dismisses on outside pointer down and Escape', () => {
    const onDismiss = vi.fn();
    render(<Harness open onDismiss={onDismiss} />);

    fireEvent.pointerDown(screen.getByText('Inside'));
    expect(onDismiss).not.toHaveBeenCalled();

    fireEvent.pointerDown(screen.getByText('Outside'));
    expect(onDismiss).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onDismiss).toHaveBeenCalledTimes(2);
  });

  it('does nothing while closed', () => {
    const onDismiss = vi.fn();
    render(<Harness open={false} onDismiss={onDismiss} />);

    fireEvent.pointerDown(screen.getByText('Outside'));
    fireEvent.keyDown(document, { key: 'Escape' });

    expect(onDismiss).not.toHaveBeenCalled();
  });
});
