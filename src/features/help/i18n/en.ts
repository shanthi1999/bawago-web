import type { HelpMessages } from './types';

export const en: HelpMessages = {
  seoTitle: 'Help Center',
  seoDescription:
    'Operational guides, trust guidelines and verified assistance across every BawaGo service and the unified BawaGo Wallet.',
  hero: {
    badge: 'Our core ecosystem · Help & operations center',
    title: 'How can we help you?',
    description:
      'Operational guides, trust guidelines, and verified assistance across all 9 core BawaGo services and the unified BawaGo Wallet.',
    searchLabel: 'Search help topics',
    searchPlaceholder: 'Search by topic, e.g., escrow, baggage, driver verification…',
    popularLabel: 'Popular:',
    popularTerms: [
      'SafeVault Escrow',
      'Driver Verification',
      'Tamper Tape',
      'Baggage Weigh-In',
      'Home Food Hygiene',
      'Organic Fresh Harvest',
      'Host ID Checks',
      'Wallet Withdrawals',
    ],
  },
  trust: {
    title: 'Trust at a glance',
    items: [
      { label: 'Trust & safety response', value: '< 15 min', text: 'Average review time' },
      { label: 'SafeVault escrow protection', value: '100%', text: 'Encrypted & milestone-held' },
      {
        label: 'ID-verified members',
        value: 'Govt ID',
        text: 'Government ID & photo checks across services',
      },
    ],
  },
  directory: {
    eyebrow: 'All our services',
    title: 'Pick a service for step\u2011by\u2011step guidance',
    description:
      'Operating guidelines, safety checklists and verified marketplace rules for each BawaGo service.',
    open: 'Open service',
  },
  faq: {
    eyebrow: 'Frequently answered',
    title: 'Community questions',
    description: 'Choose a topic on the left to see the answers for that service.',
    all: 'All topics',
    general: 'Getting started',
    count: (n) => `${n} ${n === 1 ? 'answer' : 'answers'}`,
    empty: 'No questions match your search. Try a different keyword or topic.',
    clear: 'Clear search',
    generalQuestion: 'How does BawaGo connect people, journeys, and capacity?',
    generalAnswer:
      'BawaGo matches individuals with specific needs (like sending a parcel, booking an empty car seat, finding authentic regional meals, or obtaining rare items) directly with travellers or local residents who have spare capacity, journey routes, or skills. Both parties agree on transparent terms, verified through our community framework.',
  },
  assistance: {
    title: 'Need personalised assistance?',
    text: 'Whether you are coordinating a long-distance parcel transit, verifying airport check-in kilo weights, or managing SafeVault escrow milestone releases, our support desk is ready.',
    call: 'Call hotline',
    email: 'Send email',
    chat: 'Chat with CS',
    chatText: 'CLEO & BawaBot, our friendly virtual assistant, is available 24/7.',
    hours: 'Monday - Sunday (09:00 - 18:00)',
  },
};
