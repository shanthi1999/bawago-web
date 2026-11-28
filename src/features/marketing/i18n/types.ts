export interface TextItem {
  title: string;
  description: string;
}

export interface MarketingMessages {
  hero: {
    badge: string;
    titleStart: string;
    titleMiddle: string;
    titleAccent: string;
    subtitle: string;
    pillars: string;
    join: string;
    explore: string;
    stats: { services: string; wallet: string; care: string };
    collage: { cook: string; rider: string; traveller: string };
    driverArriving: string;
    driverMeta: string;
    kyc: string;
  };
  phone: {
    greeting: string;
    search: string;
    balance: string;
    topUp: string;
    browse: string;
    parcel: string;
    parcelMeta: string;
    track: string;
  };
  about: {
    messageBadge: string;
    messageAlt: string;
    message: string;
    messageCaption: string;
    eyebrow: string;
    title: string;
    description: string;
    vmp: TextItem[];
    valuesEyebrow: string;
    valuesTitle: string;
    valuesDescription: string;
    values: TextItem[];
  };
  why: {
    eyebrow: string;
    title: string;
    description: string;
    teamAlt: string;
    kitchenAlt: string;
    safety: string;
    safetyNote: string;
    items: TextItem[];
    join: string;
    partner: string;
  };
  providers: {
    eyebrow: string;
    title: string;
    description: string;
    roles: TextItem[];
    cta: string;
    imageAlt: string;
    payouts: string;
    wallet: string;
  };
  download: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    perks: string[];
    scanLine1: string;
    scanLine2: string;
  };
}
