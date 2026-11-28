import { pointOnRoute, project, routeAngle, routePath, toPercent } from './projection';

describe('project', () => {
  // Pixel positions of the reference map, within a pixel of the projected value.
  it.each([
    ['San Francisco', { lat: 37.7749, lng: -122.4194 }, 159.9, 220.2],
    ['London', { lat: 51.5074, lng: -0.1278 }, 499.7, 166.2],
    ['Dubai', { lat: 25.2048, lng: 55.2708 }, 653.5, 261.2],
    ['Hyderabad', { lat: 17.385, lng: 78.4867 }, 718, 284.5],
    ['Singapore', { lat: 1.3521, lng: 103.8198 }, 788.4, 329.8],
    ['Jakarta', { lat: -6.2088, lng: 106.8456 }, 796.8, 350.8],
    ['Sydney', { lat: -33.8688, lng: 151.2093 }, 920, 433.5],
  ])('places %s on the map', (_name, position, x, y) => {
    const point = project(position);

    expect(Math.abs(point.x - x)).toBeLessThan(1);
    expect(Math.abs(point.y - y)).toBeLessThan(1);
  });

  it('puts the equator and prime meridian at the expected anchors', () => {
    const origin = project({ lat: 0, lng: 0 });

    expect(origin.x).toBeCloseTo(500);
    expect(origin.y).toBeCloseTo(333.5);
  });
});

describe('route geometry', () => {
  const from = { x: 0, y: 0 };
  const to = { x: 100, y: 0 };

  it('builds a quadratic path through a bulged control point', () => {
    expect(routePath(from, to, 0.2)).toBe('M 0 0 Q 50 -20 100 0');
  });

  it('bends the other way for a negative curve', () => {
    expect(routePath(from, to, -0.2)).toBe('M 0 0 Q 50 20 100 0');
  });

  it('finds the midpoint of the curve', () => {
    const middle = pointOnRoute(from, to, 0.2, 0.5);

    expect(middle.x).toBeCloseTo(50);
    expect(middle.y).toBeCloseTo(-10);
  });

  it('points along the direction of travel', () => {
    expect(routeAngle(from, to, 0, 0.5)).toBeCloseTo(0);
    expect(routeAngle(from, { x: 0, y: 100 }, 0, 0.5)).toBeCloseTo(90);
  });
});

describe('toPercent', () => {
  it('converts viewBox coordinates into percentages', () => {
    expect(toPercent({ x: 500, y: 263.5 })).toEqual({ left: '50%', top: '50%' });
  });
});
