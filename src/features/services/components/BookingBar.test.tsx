import { screen } from '@testing-library/react';
import { Route, Routes, useParams } from 'react-router-dom';
import { renderWithProviders } from '@/test/utils';
import { BookingBar } from './BookingBar';

const DetailProbe = () => <p>Detail: {useParams().slug}</p>;

const renderBookingBar = (locale?: 'en' | 'id') =>
  renderWithProviders(
    <Routes>
      <Route path="/" element={<BookingBar />} />
      <Route path="/services/:slug" element={<DetailProbe />} />
    </Routes>,
    { locale },
  );

describe('BookingBar', () => {
  it('navigates to the default service on search', async () => {
    const { user } = renderBookingBar();

    await user.type(screen.getByPlaceholderText(/Kelapa Gading/), 'Jakarta');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(screen.getByText('Detail: ride')).toBeInTheDocument();
  });

  it('navigates to the chosen service', async () => {
    const { user } = renderBookingBar();

    await user.click(screen.getByRole('button', { name: /^Service:/ }));
    await user.click(screen.getByRole('option', { name: /Parcel/ }));
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(screen.getByText('Detail: parcel')).toBeInTheDocument();
  });

  it('renders as a labelled search form in Indonesian', () => {
    renderBookingBar('id');
    expect(screen.getByRole('search')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Search' })).not.toBeInTheDocument();
  });
});
