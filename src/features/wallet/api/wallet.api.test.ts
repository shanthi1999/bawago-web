import { mockSummary, mockTransactions } from '../mocks/wallet.mock';
import { walletApi } from './wallet.api';

describe('walletApi (mock mode)', () => {
  it('returns the wallet summary', async () => {
    await expect(walletApi.getSummary()).resolves.toEqual(mockSummary);
  });

  it('returns transactions', async () => {
    await expect(walletApi.getTransactions()).resolves.toEqual(mockTransactions);
  });
});
