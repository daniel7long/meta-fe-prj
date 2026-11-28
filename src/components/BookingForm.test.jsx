import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookingForm from './BookingForm.jsx';

const times = ['17:00', '18:30'];

function setup(props = {}) {
  const dispatch = vi.fn();
  const submitForm = vi.fn();
  render(<BookingForm availableTimes={times} dispatch={dispatch} submitForm={submitForm} {...props} />);
  return { dispatch, submitForm, user: userEvent.setup() };
}

describe('BookingForm - HTML5 validation attributes', () => {
  test('date input is required, of type date and cannot be in the past', () => {
    setup();
    const date = screen.getByLabelText(/choose date/i);
    expect(date).toHaveAttribute('type', 'date');
    expect(date).toBeRequired();
    expect(date).toHaveAttribute('min');
  });

  test('time select is required', () => {
    setup();
    expect(screen.getByLabelText(/choose time/i)).toBeRequired();
  });

  test('guests input is numeric, required, min 1 and max 10', () => {
    setup();
    const guests = screen.getByLabelText(/number of guests/i);
    expect(guests).toHaveAttribute('type', 'number');
    expect(guests).toHaveAttribute('min', '1');
    expect(guests).toHaveAttribute('max', '10');
    expect(guests).toBeRequired();
  });

  test('occasion offers Birthday and Anniversary', () => {
    setup();
    expect(screen.getByRole('option', { name: 'Birthday' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Anniversary' })).toBeInTheDocument();
  });

  test('renders one option per available time', () => {
    setup();
    times.forEach((t) => expect(screen.getByRole('option', { name: t })).toBeInTheDocument());
  });
});

describe('BookingForm - JavaScript validation', () => {
  const submitBtn = () => screen.getByRole('button', { name: /make your reservation/i });

  test('submit is disabled until a time is chosen (invalid state)', () => {
    setup();
    expect(submitBtn()).toBeDisabled();
  });

  test('submit becomes enabled once all fields are valid (valid state)', async () => {
    const { user } = setup();
    await user.selectOptions(screen.getByLabelText(/choose time/i), '18:30');
    expect(submitBtn()).toBeEnabled();
  });

  test('shows an error and disables submit when guests is out of range', async () => {
    const { user } = setup();
    await user.selectOptions(screen.getByLabelText(/choose time/i), '17:00');
    const guests = screen.getByLabelText(/number of guests/i);
    await user.clear(guests);
    await user.type(guests, '11');
    await user.tab(); // blur -> field becomes "touched"
    expect(screen.getByRole('alert')).toHaveTextContent(/at most 10/i);
    expect(guests).toHaveAttribute('aria-invalid', 'true');
    expect(submitBtn()).toBeDisabled();
  });

  test('shows an error for zero guests', async () => {
    const { user } = setup();
    const guests = screen.getByLabelText(/number of guests/i);
    await user.clear(guests);
    await user.type(guests, '0');
    await user.tab();
    expect(screen.getByRole('alert')).toHaveTextContent(/at least 1/i);
  });

  test('submits the entered data when valid', async () => {
    const { user, submitForm } = setup();
    await user.selectOptions(screen.getByLabelText(/choose time/i), '18:30');
    const guests = screen.getByLabelText(/number of guests/i);
    await user.clear(guests);
    await user.type(guests, '4');
    await user.selectOptions(screen.getByLabelText(/occasion/i), 'Anniversary');
    await user.click(submitBtn());
    expect(submitForm).toHaveBeenCalledWith(
      expect.objectContaining({ time: '18:30', guests: 4, occasion: 'Anniversary' })
    );
  });

  test('changing the date asks the reducer for new times', async () => {
    const { user, dispatch } = setup();
    const date = screen.getByLabelText(/choose date/i);
    await user.clear(date);
    await user.type(date, '2031-01-15');
    expect(dispatch).toHaveBeenCalledWith({ type: 'update', date: '2031-01-15' });
  });

  test('tells the user when no times are available', () => {
    setup({ availableTimes: [] });
    expect(screen.getByText(/no tables are available/i)).toBeInTheDocument();
  });
});
