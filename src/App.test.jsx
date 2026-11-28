import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App.jsx';

const renderAt = (path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );

beforeEach(() => localStorage.clear());

describe('App structure and accessibility landmarks', () => {
  test('renders header, nav, main and footer landmarks', () => {
    renderAt();
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /main navigation/i })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  test('homepage shows hero, specials, testimonials and about sections', () => {
    renderAt();
    expect(screen.getByRole('heading', { level: 1, name: 'Little Lemon' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /this week's specials/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /testimonials/i })).toBeInTheDocument();
    expect(screen.getAllByRole('img', { name: /rated \d out of 5/i }).length).toBeGreaterThan(0);
  });

  test('all images have alt text', () => {
    const { container } = renderAt();
    container.querySelectorAll('img').forEach((img) => expect(img).toHaveAttribute('alt'));
  });

  test('unknown routes show a not-found message', () => {
    renderAt('/does-not-exist');
    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
  });
});

describe('Booking flow', () => {
  test('hero button navigates to the booking page', async () => {
    renderAt();
    await userEvent.click(screen.getAllByRole('link', { name: /reserve a table/i })[0]);
    expect(screen.getByRole('heading', { name: /reserve a table/i })).toBeInTheDocument();
  });

  test('a valid booking leads to the confirmation page', async () => {
    const user = userEvent.setup();
    renderAt('/booking');
    const timeSelect = screen.getByLabelText(/choose time/i);
    const firstTime = screen.getAllByRole('option').find((o) => /^\d+:\d\d$/.test(o.textContent));
    await user.selectOptions(timeSelect, firstTime.textContent);
    await user.click(screen.getByRole('button', { name: /make your reservation/i }));
    expect(await screen.findByRole('heading', { name: /booking confirmed/i })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(firstTime.textContent);
  });
});
