/** Geometry helpers for the network map. All coordinates live in the map's 1000 x 527 viewBox. */
export const MAP_WIDTH = 1000;
export const MAP_HEIGHT = 527;

/** Y position of the equator inside the viewBox (matches the pre-projected land outline). */
const EQUATOR_Y = 333.5;
const SCALE = MAP_WIDTH / (2 * Math.PI);

export interface Point {
  x: number;
  y: number;
}

export interface LatLng {
  lat: number;
  lng: number;
}

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
const toDegrees = (radians: number) => (radians * 180) / Math.PI;
const round = (value: number) => Math.round(value * 10) / 10;

/** Mercator projection, aligned with `WORLD_LAND_PATH`. */
export const project = ({ lat, lng }: LatLng): Point => ({
  x: MAP_WIDTH / 2 + SCALE * toRadians(lng),
  y: EQUATOR_Y - SCALE * Math.log(Math.tan(Math.PI / 4 + toRadians(lat) / 2)),
});

/**
 * Control point of the quadratic curve between two points. `curve` is the bulge as a
 * fraction of the distance; positive and negative values bend to opposite sides.
 */
export const controlPoint = (from: Point, to: Point, curve: number): Point => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  return {
    x: (from.x + to.x) / 2 + dy * curve,
    y: (from.y + to.y) / 2 - dx * curve,
  };
};

export const routePath = (from: Point, to: Point, curve: number): string => {
  const control = controlPoint(from, to, curve);
  return `M ${round(from.x)} ${round(from.y)} Q ${round(control.x)} ${round(control.y)} ${round(to.x)} ${round(to.y)}`;
};

/** Point at `t` (0..1) along the curve drawn by `routePath`. */
export const pointOnRoute = (from: Point, to: Point, curve: number, t: number): Point => {
  const control = controlPoint(from, to, curve);
  const a = (1 - t) ** 2;
  const b = 2 * (1 - t) * t;
  const c = t ** 2;
  return {
    x: a * from.x + b * control.x + c * to.x,
    y: a * from.y + b * control.y + c * to.y,
  };
};

/** Direction of travel, in degrees clockwise from the +x axis, at `t` along the curve. */
export const routeAngle = (from: Point, to: Point, curve: number, t: number): number => {
  const control = controlPoint(from, to, curve);
  const dx = 2 * (1 - t) * (control.x - from.x) + 2 * t * (to.x - control.x);
  const dy = 2 * (1 - t) * (control.y - from.y) + 2 * t * (to.y - control.y);
  return toDegrees(Math.atan2(dy, dx));
};

export const toPercent = (point: Point) => ({
  left: `${(point.x / MAP_WIDTH) * 100}%`,
  top: `${(point.y / MAP_HEIGHT) * 100}%`,
});
