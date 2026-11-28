import { STORAGE_KEYS } from '@/shared/constants';
import { useWalletUi } from './walletUi.store';

describe('useWalletUi', () => {
  it('toggles balance visibility', () => {
    expect(useWalletUi.getState().balanceHidden).toBe(false);
    useWalletUi.getState().toggleBalance();
    expect(useWalletUi.getState().balanceHidden).toBe(true);
  });

  it('changes the transaction filter', () => {
    useWalletUi.getState().setFilter('credit');
    expect(useWalletUi.getState().filter).toBe('credit');
  });

  it('persists only the balance preference', () => {
    useWalletUi.getState().toggleBalance();
    useWalletUi.getState().setFilter('debit');

    const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.walletUi) ?? '{}');
    expect(stored.state).toEqual({ balanceHidden: true });
  });
});
