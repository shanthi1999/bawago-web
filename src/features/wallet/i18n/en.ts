import type { WalletMessages } from './types';

export const en: WalletMessages = {
  dateLocale: 'en-GB',
  highlight: {
    eyebrow: 'BawaGo Wallet · Your digital wallet',
    title: 'Integrated payment interface across BawaGo services',
    description:
      'View balances, add funds, pay for services, receive payouts, transfer value and pay by QR via licensed financial partners.',
    points: [
      { title: 'Licensed & secure', text: 'Processed via approved local financial partners.' },
      { title: 'Instant transactions', text: 'Pay, transfer and receive payouts in seconds.' },
      {
        title: 'Multiple payment options',
        text: 'Wallet balance, bank transfer and QR payments.',
      },
    ],
    open: 'Open BawaGo Wallet',
    viewBalance: 'View my balance',
    paymentSuccess: 'Payment successful',
  },
  activity: 'Recent activity',
  seeAll: 'See all',
  filtersLabel: 'Filter transactions',
  filters: { all: 'All', credit: 'Money in', debit: 'Money out' },
  empty: 'No transactions yet.',
  balance: {
    total: 'Total balance',
    show: 'Show balance',
    hide: 'Hide balance',
    moneyIn: 'Money in',
    moneyOut: 'Money out',
    points: 'Points',
  },
  actions: { topUp: 'Top up', pay: 'Pay', transfer: 'Transfer', scan: 'Scan QR' },
  page: {
    seoDescription:
      'BawaGo Wallet: view balances, add funds, pay for services, receive payouts and pay by QR via licensed partners.',
    home: 'Home',
    crumb: 'Wallet',
    titleLead: 'Your money, across',
    titleAccent: 'every journey.',
    description:
      'A payment interface across participating BawaGo services, through approved local partners.',
    rewardsTitle: 'Earn points on every ride',
    rewardsText: 'Redeem for discounts across BawaGo services.',
    howEyebrow: 'How it works',
    howTitle: 'Simple, secure and built for everyone',
    steps: [
      {
        title: 'Top up',
        text: 'Add funds via bank transfer, virtual account or partner outlets.',
      },
      {
        title: 'Pay anywhere',
        text: 'Use your balance across every BawaGo service or scan a QR.',
      },
      {
        title: 'Get paid',
        text: 'Providers receive payouts straight to their wallet after each job.',
      },
    ],
    assurances: [
      {
        title: 'Licensed partners',
        text: 'Funds held and processed by approved local financial institutions.',
      },
      {
        title: 'PIN & biometrics',
        text: 'Every payment protected with PIN or device biometrics.',
      },
      { title: 'QR payments', text: 'Scan and pay at participating merchants and providers.' },
      { title: 'One app', text: 'Pay for rides, parcels, food and stays from one balance.' },
    ],
  },
};
