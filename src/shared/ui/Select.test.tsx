import { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { Select, type SelectOption } from './Select';

const options: SelectOption[] = [
  { value: 'ride', label: 'Ride' },
  { value: 'parcel', label: 'Parcel' },
  { value: 'cargo', label: 'Cargo' },
];

const Harness = () => {
  const [value, setValue] = useState('ride');
  return (
    <Select
      value={value}
      options={options}
      onChange={setValue}
      ariaLabel="Service"
      renderTrigger={(selected) => <span>{selected?.label}</span>}
    />
  );
};

describe('Select', () => {
  it('opens on click and selects an option', () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: /Service/ }));
    fireEvent.click(screen.getByRole('option', { name: /Cargo/ }));
    expect(screen.getByRole('button', { name: 'Service: Cargo' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  it('supports keyboard navigation', () => {
    render(<Harness />);
    const trigger = screen.getByRole('button', { name: /Service/ });
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    fireEvent.keyDown(trigger, { key: 'Enter' });
    expect(screen.getByRole('button', { name: 'Service: Parcel' })).toBeInTheDocument();
  });

  it('closes on Escape', () => {
    render(<Harness />);
    const trigger = screen.getByRole('button', { name: /Service/ });
    fireEvent.click(trigger);
    fireEvent.keyDown(trigger, { key: 'Escape' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});
