import type { LatLng, Point } from '../lib/projection';

export type NetworkStatus = 'active' | 'upcoming' | 'planned';
export type GlowTone = 'blue' | 'green';

export interface NetworkNode {
  id: string;
  /** Proper noun, shown as written in every language. */
  name: string;
  position: LatLng;
  status: NetworkStatus;
  /** Regional hub: drawn larger with a hollow centre. */
  hub?: boolean;
  glow?: { tone: GlowTone; radius: number };
  /** Which side of the dot the label sits on. */
  labelSide?: 'left' | 'right';
  /** Service slugs that are not yet available in this city. */
  without?: readonly string[];
}

export interface NetworkRoute {
  from: string;
  to: string;
  /** Signed bulge of the arc, as a fraction of the route length. */
  curve: number;
  status: NetworkStatus;
  /** Overrides the default colour of the status. */
  color?: string;
  /** Draws a plane halfway along the route. */
  plane?: boolean;
}

/** Services shown as badges on every node, in display order. */
export const NETWORK_SERVICE_SLUGS = [
  'ride',
  'parcel',
  'cargo',
  'baggage',
  'home-food',
  'host',
  'wish',
  'fresh',
  'help',
] as const;

export const networkNodes: readonly NetworkNode[] = [
  {
    id: 'san-francisco',
    name: 'San Francisco',
    position: { lat: 37.7749, lng: -122.4194 },
    status: 'upcoming',
    labelSide: 'left',
  },
  {
    id: 'london',
    name: 'London',
    position: { lat: 51.5074, lng: -0.1278 },
    status: 'upcoming',
    glow: { tone: 'blue', radius: 32 },
  },
  {
    id: 'dubai',
    name: 'Dubai',
    position: { lat: 25.2048, lng: 55.2708 },
    status: 'active',
    glow: { tone: 'green', radius: 32 },
    // Opens westwards so its services do not collide with the Hyderabad hub label.
    labelSide: 'left',
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    position: { lat: 17.385, lng: 78.4867 },
    status: 'active',
    hub: true,
    glow: { tone: 'green', radius: 46 },
  },
  {
    id: 'singapore',
    name: 'Singapore',
    position: { lat: 1.3521, lng: 103.8198 },
    status: 'upcoming',
    without: ['host'],
  },
  {
    id: 'jakarta',
    name: 'Bali / Jakarta',
    position: { lat: -6.2088, lng: 106.8456 },
    status: 'upcoming',
    // Near the east edge, so the label opens towards the west to stay inside the map.
    labelSide: 'left',
  },
  {
    id: 'sydney',
    name: 'Sydney',
    position: { lat: -33.8688, lng: 151.2093 },
    status: 'upcoming',
    glow: { tone: 'blue', radius: 32 },
    // Sits at the east edge of the map, so its label opens towards the west.
    labelSide: 'left',
  },
];

export const networkRoutes: readonly NetworkRoute[] = [
  { from: 'london', to: 'dubai', curve: 0.05, status: 'active' },
  { from: 'dubai', to: 'hyderabad', curve: 0.06, status: 'active' },
  { from: 'london', to: 'hyderabad', curve: 0.05, status: 'active', color: '#38bdf8' },
  { from: 'hyderabad', to: 'singapore', curve: -0.1, status: 'active', color: '#2563eb' },
  { from: 'san-francisco', to: 'london', curve: 0.2, status: 'upcoming', plane: true },
  { from: 'san-francisco', to: 'dubai', curve: -0.1, status: 'upcoming', plane: true },
  { from: 'san-francisco', to: 'hyderabad', curve: -0.3, status: 'upcoming' },
  { from: 'singapore', to: 'jakarta', curve: 0.1, status: 'upcoming' },
  { from: 'singapore', to: 'sydney', curve: 0.3, status: 'upcoming' },
  { from: 'hyderabad', to: 'jakarta', curve: -0.22, status: 'upcoming', color: '#f59e0b' },
  { from: 'hyderabad', to: 'sydney', curve: 0.1, status: 'upcoming', color: '#a855f7' },
  { from: 'dubai', to: 'sydney', curve: -0.5, status: 'upcoming', color: '#60a5fa', plane: true },
  { from: 'london', to: 'san-francisco', curve: -0.28, status: 'planned' },
];

export type ContinentKey =
  'northAmerica' | 'southAmerica' | 'europe' | 'africa' | 'asia' | 'australia';

export const continentLabels: readonly { key: ContinentKey; at: Point }[] = [
  { key: 'northAmerica', at: { x: 208.3, y: 172.8 } },
  { key: 'southAmerica', at: { x: 333.3, y: 375.6 } },
  { key: 'europe', at: { x: 561.1, y: 134.9 } },
  { key: 'africa', at: { x: 561.1, y: 325.2 } },
  { key: 'asia', at: { x: 777.8, y: 145.1 } },
  { key: 'australia', at: { x: 872.2, y: 408.3 } },
];

/** Stroke styling per status, shared by the map and its legend. */
export const routeStyles: Record<NetworkStatus, { color: string; width: number; dash?: string }> = {
  active: { color: '#10b981', width: 2.2 },
  upcoming: { color: '#3b82f6', width: 1.4, dash: '5 4' },
  planned: { color: '#a1a1b5', width: 1.3, dash: '3 5' },
};

export const nodeColors: Record<NetworkStatus, string> = {
  active: '#10b981',
  upcoming: '#2563eb',
  planned: '#94a3b8',
};
