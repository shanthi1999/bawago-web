import type { OpportunitiesMessages } from './types';

export const en: OpportunitiesMessages = {
  seoTitle: 'Opportunities',
  seoDescription:
    'Discover available seats, parcels, spare luggage kilos, freight, farm harvests, home-cooked food, stays and community helpers on BawaGo.',
  hero: {
    badge: 'Our core ecosystem · Match capacity with need',
    escrow: 'SafeVault Escrow Protected',
    title: 'One Platform. Endless Opportunities.',
    description:
      'People have needs. People have something to offer. BawaGo connects them. Discover available seats, parcels, spare luggage kilos, freight trucks, farm harvests, home-cooked food, stays, community helpers, and wallet settlements.',
    searchLabel: 'Search opportunities',
    searchPlaceholder: 'Search by city, route or keyword…',
    serviceLabel: 'Filter by service',
    allServices: 'All 10 platform services',
    offer: 'Offer capacity',
  },
  board: {
    eyebrow: 'All available capacities',
    title: 'Open opportunities',
    count: (count) => `${count} ${count === 1 ? 'opportunity' : 'opportunities'}`,
    empty: 'No opportunities match your search yet. Try another city, route or service.',
    clear: 'Clear filters',
    viewMatch: 'View match',
    reviews: (count) => `(${count})`,
  },
  offer: {
    title: 'Turn your unused capacity into regular income',
    text: 'Have an empty car seat, spare luggage kilos, farm harvest, or kitchen cooking? Join thousands of trusted providers.',
    action: 'Register profile',
  },
  principles: {
    eyebrow: 'Our values',
    title: 'Built on 5 core principles',
    description:
      'Every ride, parcel handover, baggage kilo, fresh produce basket, and local stay operates under our trusted community philosophy.',
    items: [
      {
        title: '1. Use Better',
        text: 'Utilize existing journeys, vehicle seats, and unused capacities rather than adding empty trips.',
      },
      {
        title: '2. Waste Less',
        text: 'Cut transport emissions, eliminate food waste, and optimize luggage space on every journey.',
      },
      {
        title: '3. Earn Together',
        text: 'Fair, transparent peer earnings directly rewarding everyday travelers and local cooks.',
      },
      {
        title: '4. Connect People',
        text: 'Rebuilding genuine community bonds, shared conversations, and trusted human hospitality.',
      },
      {
        title: '5. Protect Tomorrow',
        text: 'Lower environmental footprints and leave cleaner air, water, and communities for future generations.',
      },
    ],
  },
  safevault: {
    title: '100% SafeVault Escrow & Government ID Verification',
    text: 'Payments are locked in escrow and only released once both parties confirm successful receipt and handover.',
  },
};
