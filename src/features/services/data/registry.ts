import {
  BedDouble,
  Building2,
  Car,
  CarFront,
  ChefHat,
  Clock,
  Container,
  HandHelping,
  Home,
  Leaf,
  Luggage,
  MapPinned,
  Package,
  PackageCheck,
  Plane,
  QrCode,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sprout,
  Tractor,
  Truck,
  Users,
  UtensilsCrossed,
  WalletCards,
  Wrench,
} from 'lucide-react';
import { paths } from '@/shared/config';
import type { ServiceConfig } from '../types/service.types';

export const serviceRegistry: ServiceConfig[] = [
  {
    slug: 'ride',
    name: 'BawaGo Ride',
    shortName: 'Ride',
    category: 'mobility',
    tagline: 'City, Intercity & Ride-Sharing',
    summary:
      'Get where you need to go with verified drivers for short city hops or long intercity trips.',
    icon: Car,
    color: '#4552ea',
    image: '/images/road-car.jpg',
    status: 'live',
    hero: {
      title: 'Every ride, a smarter journey.',
      description:
        'Book city rides in minutes, plan intercity trips ahead, or share a seat with travellers heading your way and split the cost.',
    },
    highlights: [
      'Verified drivers',
      'Upfront fares',
      'Live trip tracking',
      'Share trip with family',
    ],
    offerings: [
      {
        title: 'City Ride',
        description: 'Fast pickups for daily commutes, errands and airport runs across the city.',
        icon: CarFront,
      },
      {
        title: 'Intercity',
        description: 'Comfortable long-distance trips between cities with scheduled departures.',
        icon: MapPinned,
      },
      {
        title: 'Ride-Sharing',
        description: 'Fill empty seats on trips already happening and split the fare fairly.',
        icon: Users,
      },
    ],
    steps: [
      {
        title: 'Set your route',
        description: 'Enter pickup and destination, choose City, Intercity or Sharing.',
      },
      {
        title: 'Match with a driver',
        description: 'See the fare upfront and get matched with a verified driver nearby.',
      },
      {
        title: 'Ride and pay',
        description: 'Track your trip live and pay with BawaGo Wallet or cash.',
      },
    ],
    faqs: [
      {
        question: 'How are BawaGo drivers verified?',
        answer:
          'Drivers go through identity checks, vehicle document review and KYC proportionate to local regulations before taking trips.',
      },
      {
        question: 'Can I share my trip with family?',
        answer: 'Yes. Share a live tracking link so anyone can follow your trip until you arrive.',
      },
      {
        question: 'How is the fare calculated?',
        answer:
          'Fares are shown upfront based on distance, time and ride type, so there are no surprises.',
      },
      {
        question: 'Which payment methods are supported?',
        answer:
          'Pay with BawaGo Wallet, QR payments via licensed partners, or cash where available.',
      },
    ],
  },
  {
    slug: 'parcel',
    name: 'BawaGo Parcel',
    shortName: 'Parcel',
    category: 'logistics',
    tagline: 'Community Courier Delivery',
    summary: 'Send packages through trusted community couriers already travelling your route.',
    icon: Package,
    color: '#ff6a13',
    image: '/images/parcel.jpg',
    status: 'live',
    hero: {
      title: 'Send it with someone already going.',
      description:
        'Community couriers deliver your parcels same-day within the city or along their travel route, at a fraction of the cost.',
    },
    highlights: ['Same-day delivery', 'Proof of delivery', 'Live parcel tracking', 'Insured items'],
    offerings: [
      {
        title: 'Instant',
        description: 'On-demand pickup and delivery within the city.',
        icon: Send,
      },
      {
        title: 'Same Day',
        description: 'Affordable delivery before the end of the day.',
        icon: Clock,
      },
      {
        title: 'Route Match',
        description: 'Match with couriers travelling between cities.',
        icon: PackageCheck,
      },
    ],
    steps: [
      { title: 'Book a pickup', description: 'Add pickup, drop-off and parcel size.' },
      {
        title: 'Courier collects',
        description: 'A nearby verified courier picks up your package.',
      },
      {
        title: 'Track to door',
        description: 'Follow delivery live and receive photo proof on arrival.',
      },
    ],
    faqs: [
      {
        question: 'What can I send?',
        answer: 'Documents, small goods and packages within size and safety guidelines.',
      },
      {
        question: 'Is my parcel protected?',
        answer: 'Eligible parcels are covered with protection through our partners.',
      },
    ],
  },
  {
    slug: 'cargo',
    name: 'BawaGo Cargo',
    shortName: 'Cargo',
    category: 'logistics',
    tagline: 'Large Transport & Freight',
    summary: 'Move bulky goods, furniture and freight with pickups, vans and trucks on demand.',
    icon: Truck,
    color: '#0f766e',
    image: '/images/cargo.jpg',
    status: 'live',
    hero: {
      title: 'Heavy loads, handled lightly.',
      description:
        'From house moves to business freight, book the right vehicle with helpers in a few taps.',
    },
    highlights: ['Pickups to trucks', 'Loading helpers', 'Business accounts', 'Scheduled moves'],
    offerings: [
      { title: 'Pickup & Van', description: 'Small moves and retail deliveries.', icon: Truck },
      {
        title: 'Truck Freight',
        description: 'Large loads between warehouses and cities.',
        icon: Container,
      },
      {
        title: 'Business Logistics',
        description: 'Recurring freight with invoicing for SMEs.',
        icon: Building2,
      },
    ],
    steps: [
      {
        title: 'Describe the load',
        description: 'Pick vehicle type, add items and helpers if needed.',
      },
      { title: 'Get a quote', description: 'See transparent pricing before you confirm.' },
      {
        title: 'Move with confidence',
        description: 'Track the vehicle live until delivery is complete.',
      },
    ],
    faqs: [
      {
        question: 'Can I book helpers?',
        answer: 'Yes, add loading helpers while booking your vehicle.',
      },
      {
        question: 'Do you support businesses?',
        answer: 'Business accounts get scheduled pickups and monthly invoicing.',
      },
    ],
  },
  {
    slug: 'baggage',
    name: 'BawaGo Baggage',
    shortName: 'Baggage',
    category: 'logistics',
    tagline: 'Luggage & Cargo Space',
    summary: 'Share spare luggage space on trips or send items with travellers heading your way.',
    icon: Luggage,
    color: '#7c3aed',
    image: '/images/traveler.jpg',
    status: 'live',
    hero: {
      title: 'Turn spare luggage space into income.',
      description:
        'Travellers earn from unused baggage allowance while senders get affordable cross-city delivery.',
    },
    highlights: [
      'Earn from spare space',
      'Verified travellers',
      'Item declarations',
      'Secure handover',
    ],
    offerings: [
      {
        title: 'List Space',
        description: 'Travellers list available luggage capacity per trip.',
        icon: Plane,
      },
      {
        title: 'Send Items',
        description: 'Find a traveller on your route and book space.',
        icon: Luggage,
      },
      {
        title: 'Safe Handover',
        description: 'Codes and photo checks at pickup and drop-off.',
        icon: ShieldCheck,
      },
    ],
    steps: [
      { title: 'Find a trip', description: 'Search travellers by route and date.' },
      { title: 'Book space', description: 'Declare items and confirm the price.' },
      {
        title: 'Hand over securely',
        description: 'Verify with codes at both ends of the journey.',
      },
    ],
    faqs: [
      {
        question: 'What items are allowed?',
        answer: 'Only items permitted by airline, customs and local law can be sent.',
      },
      {
        question: 'How do travellers get paid?',
        answer: 'Payouts go to BawaGo Wallet once delivery is confirmed.',
      },
    ],
  },
  {
    slug: 'home-food',
    name: 'BawaGo Home Food',
    shortName: 'Home Food',
    category: 'lifestyle',
    tagline: 'Home Cooks & Kitchens',
    summary: 'Order authentic home-cooked meals from verified kitchens in your neighbourhood.',
    icon: ChefHat,
    color: '#e11d48',
    image: '/images/food.jpg',
    status: 'live',
    hero: {
      title: 'Real food from real homes.',
      description: 'Discover home cooks nearby, pre-order daily meals, and support local kitchens.',
    },
    highlights: ['Verified kitchens', 'Daily menus', 'Meal subscriptions', 'Support local cooks'],
    offerings: [
      {
        title: 'Daily Meals',
        description: 'Fresh menus from home cooks every day.',
        icon: UtensilsCrossed,
      },
      { title: 'Subscriptions', description: 'Weekly lunch or dinner plans.', icon: Clock },
      {
        title: 'Become a Cook',
        description: 'Turn your kitchen into a small business.',
        icon: ChefHat,
      },
    ],
    steps: [
      { title: 'Browse kitchens', description: 'Explore menus from cooks near you.' },
      { title: 'Order or subscribe', description: 'Pick a meal or a weekly plan.' },
      { title: 'Delivered warm', description: 'Track your order to your doorstep.' },
    ],
    faqs: [
      {
        question: 'How are kitchens verified?',
        answer: 'Cooks complete identity checks and hygiene guidelines before listing.',
      },
      {
        question: 'Can I become a home cook?',
        answer: 'Yes, apply in the app and start selling once approved.',
      },
    ],
  },
  {
    slug: 'host',
    name: 'BawaGo Host',
    shortName: 'Host',
    category: 'lifestyle',
    tagline: 'Accommodation & Spaces',
    summary: 'Book rooms, homes and spaces, or host your own and earn from what you already have.',
    icon: BedDouble,
    color: '#0891b2',
    image: '/images/host.jpg',
    status: 'live',
    hero: {
      title: 'Stay local. Host local.',
      description:
        'Find stays and spaces across cities, or list your room, home or venue for guests.',
    },
    highlights: ['Verified hosts', 'Flexible stays', 'Event spaces', 'Secure payments'],
    offerings: [
      { title: 'Stays', description: 'Rooms and homes for short or long stays.', icon: Home },
      { title: 'Spaces', description: 'Meeting rooms, studios and event venues.', icon: Building2 },
      {
        title: 'Host & Earn',
        description: 'List your property and manage bookings.',
        icon: BedDouble,
      },
    ],
    steps: [
      { title: 'Search', description: 'Filter by location, dates and type.' },
      { title: 'Book', description: 'Confirm instantly and pay securely.' },
      { title: 'Check in', description: 'Get host details and directions in the app.' },
    ],
    faqs: [
      {
        question: 'Are hosts verified?',
        answer: 'Hosts complete identity and property checks before listing.',
      },
      {
        question: 'How do hosts get paid?',
        answer: 'Payouts are sent to BawaGo Wallet after guest check-in.',
      },
    ],
  },
  {
    slug: 'wish',
    name: 'BawaGo Wish',
    shortName: 'Wish',
    category: 'marketplace',
    tagline: 'Product Request Marketplace',
    summary:
      'Request the products you want and connect with people who can find, buy and bring them to you.',
    icon: ShoppingBag,
    color: '#db2777',
    image: '/images/card.jpg',
    status: 'live',
    hero: {
      title: 'Wish it. Request it. Receive it.',
      description:
        'Post a request for any product and get matched with community shoppers and travellers who can source it for you.',
    },
    highlights: [
      'Post any request',
      'Verified shoppers',
      'Agreed price upfront',
      'Tracked handover',
    ],
    offerings: [
      {
        title: 'Post a Request',
        description: 'Describe the product, budget and where you need it.',
        icon: ShoppingBag,
      },
      {
        title: 'Get Offers',
        description: 'Shoppers and travellers send offers to fulfil it.',
        icon: Users,
      },
      {
        title: 'Earn by Sourcing',
        description: 'Fulfil requests along routes you already travel.',
        icon: Plane,
      },
    ],
    steps: [
      { title: 'Make a wish', description: 'Post the product you are looking for.' },
      { title: 'Pick an offer', description: 'Compare offers and confirm the price.' },
      { title: 'Receive it', description: 'Track the item until it is handed over.' },
    ],
    faqs: [
      {
        question: 'How is my payment protected?',
        answer: 'Payment is held through BawaGo Wallet partners until you confirm the handover.',
      },
    ],
  },
  {
    slug: 'fresh',
    name: 'BawaGo Fresh',
    shortName: 'Fresh',
    category: 'marketplace',
    tagline: 'Farm-Direct Produce',
    summary: 'Buy fresh produce directly from local farmers with fair prices on both sides.',
    icon: Sprout,
    color: '#16a34a',
    image: '/images/farm.jpg',
    status: 'live',
    hero: {
      title: 'From the farm, straight to you.',
      description: 'Fresh harvests from local farmers, fairer prices and fewer middlemen.',
    },
    highlights: ['Direct from farmers', 'Fair pricing', 'Fresh harvests', 'Bulk orders'],
    offerings: [
      {
        title: 'Fresh Produce',
        description: 'Vegetables, fruits and staples from local farms.',
        icon: Leaf,
      },
      {
        title: 'Farmer Storefronts',
        description: 'Farmers sell directly to households and businesses.',
        icon: Tractor,
      },
      {
        title: 'Bulk Supply',
        description: 'Restaurants and stores buy in volume.',
        icon: Container,
      },
    ],
    steps: [
      { title: 'Browse harvests', description: 'See what is fresh from farms near you.' },
      { title: 'Order', description: 'Buy directly from the farmer.' },
      { title: 'Deliver', description: 'Delivered via BawaGo Parcel or Cargo.' },
    ],
    faqs: [
      {
        question: 'Who sells on BawaGo Fresh?',
        answer: 'Local farmers list their harvests directly, with fewer middlemen in between.',
      },
    ],
  },
  {
    slug: 'help',
    name: 'BawaGo Help',
    shortName: 'Help',
    category: 'lifestyle',
    tagline: 'Community Helpers & Skills',
    summary: 'Hire skilled helpers nearby for repairs, cleaning, moving and everyday tasks.',
    icon: HandHelping,
    color: '#ca8a04',
    image: '/images/helper.jpg',
    status: 'live',
    hero: {
      title: 'Skilled hands, right next door.',
      description: 'Book trusted community helpers for home services, errands and odd jobs.',
    },
    highlights: [
      'Verified helpers',
      'Upfront pricing',
      'Ratings & reviews',
      'Earn with your skills',
    ],
    offerings: [
      { title: 'Home Services', description: 'Cleaning, repairs and maintenance.', icon: Wrench },
      { title: 'Errands', description: 'Shopping, queuing and everyday tasks.', icon: HandHelping },
      { title: 'Offer Skills', description: 'Earn by helping your community.', icon: Users },
    ],
    steps: [
      { title: 'Describe the task', description: 'Tell us what you need and when.' },
      { title: 'Pick a helper', description: 'Compare ratings and prices.' },
      { title: 'Get it done', description: 'Pay securely once the job is complete.' },
    ],
    faqs: [
      {
        question: 'How are helpers verified?',
        answer: 'Helpers complete identity checks proportionate to the service and market.',
      },
    ],
  },
  {
    slug: 'wallet',
    name: 'BawaGo Wallet',
    shortName: 'Wallet',
    category: 'finance',
    tagline: 'Unified Payments',
    summary: 'One wallet to pay, get paid and transfer across every BawaGo service.',
    icon: WalletCards,
    color: '#2c3484',
    image: '/images/cafe-pay.jpg',
    status: 'live',
    href: paths.wallet,
    hero: {
      title: 'One wallet for everything BawaGo.',
      description:
        'View balances, add funds, pay for services, receive payouts and pay by QR via licensed partners.',
    },
    highlights: [
      'Licensed & secure',
      'Instant transactions',
      'Multiple payment options',
      'QR payments',
    ],
    offerings: [
      { title: 'Pay', description: 'Pay for any BawaGo service in one tap.', icon: WalletCards },
      { title: 'Transfer', description: 'Send value to friends and providers.', icon: Send },
      {
        title: 'QR Payments',
        description: 'Scan and pay at participating merchants.',
        icon: QrCode,
      },
    ],
    steps: [
      { title: 'Top up', description: 'Add funds through local partners.' },
      { title: 'Pay', description: 'Use your balance across services.' },
      { title: 'Get paid', description: 'Receive payouts as a provider.' },
    ],
    faqs: [
      {
        question: 'Who processes payments?',
        answer: 'Payments are processed by licensed local financial partners.',
      },
    ],
  },
];
