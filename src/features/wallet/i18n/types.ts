export interface TextItem {
  title: string;
  text: string;
}

export interface WalletMessages {
  dateLocale: string;
  highlight: {
    eyebrow: string;
    title: string;
    description: string;
    points: TextItem[];
    open: string;
    viewBalance: string;
    paymentSuccess: string;
  };
  activity: string;
  seeAll: string;
  filtersLabel: string;
  filters: { all: string; credit: string; debit: string };
  empty: string;
  balance: {
    total: string;
    show: string;
    hide: string;
    moneyIn: string;
    moneyOut: string;
    points: string;
  };
  actions: { topUp: string; pay: string; transfer: string; scan: string };
  page: {
    seoDescription: string;
    home: string;
    crumb: string;
    titleLead: string;
    titleAccent: string;
    description: string;
    rewardsTitle: string;
    rewardsText: string;
    howEyebrow: string;
    howTitle: string;
    steps: TextItem[];
    assurances: TextItem[];
  };
}
