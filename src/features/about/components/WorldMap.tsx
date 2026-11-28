import { useMemo } from 'react';
import { Plane } from 'lucide-react';
import type { ServiceConfig } from '@/features/services';
import { useTranslation } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { WORLD_LAND_PATH } from '../data/worldLand';
import {
  NETWORK_SERVICE_SLUGS,
  continentLabels,
  networkNodes,
  networkRoutes,
  nodeColors,
  routeStyles,
  type NetworkNode,
} from '../data/network';
import { aboutMessages } from '../i18n';
import {
  MAP_HEIGHT,
  MAP_WIDTH,
  pointOnRoute,
  project,
  routeAngle,
  routePath,
  toPercent,
  type Point,
} from '../lib/projection';
import { MapLegend } from './MapLegend';

const nodePoints = new Map(networkNodes.map((node) => [node.id, project(node.position)]));

const pointOf = (id: string): Point => {
  const point = nodePoints.get(id);
  if (!point) throw new Error(`Unknown network node: ${id}`);
  return point;
};

const routes = networkRoutes.map((route) => {
  const from = pointOf(route.from);
  const to = pointOf(route.to);
  const style = routeStyles[route.status];
  return {
    key: `${route.from}-${route.to}`,
    d: routePath(from, to, route.curve),
    color: route.color ?? style.color,
    width: style.width,
    dash: style.dash,
    plane: route.plane
      ? {
          at: pointOnRoute(from, to, route.curve, 0.5),
          // The plane glyph points to the top-right, so it is offset by 45 degrees.
          angle: routeAngle(from, to, route.curve, 0.5) + 45,
        }
      : null,
  };
});

const planes = routes.flatMap((route) => (route.plane ? [{ key: route.key, ...route.plane }] : []));

const glows = networkNodes.flatMap((node) =>
  node.glow ? [{ id: node.id, point: pointOf(node.id), ...node.glow }] : [],
);

interface MapNodeProps {
  node: NetworkNode;
  services: ReadonlyMap<string, ServiceConfig>;
}

const MapNode = ({ node, services }: MapNodeProps) => {
  const color = nodeColors[node.status];
  const size = node.hub ? 22 : 16;
  const badges = NETWORK_SERVICE_SLUGS.filter((slug) => !node.without?.includes(slug))
    .map((slug) => services.get(slug))
    .filter((service): service is ServiceConfig => Boolean(service));

  return (
    <div className="absolute h-0 w-0" style={toPercent(pointOf(node.id))}>
      {node.status === 'active' && (
        <span
          aria-hidden
          className="absolute rounded-full bg-emerald-400/30 motion-safe:animate-ping"
          style={{
            width: size * 2.6,
            height: size * 2.6,
            left: -size * 1.3,
            top: -size * 1.3,
          }}
        />
      )}
      <span
        aria-hidden
        className="absolute rounded-full bg-white"
        style={{
          width: size,
          height: size,
          left: -size / 2,
          top: -size / 2,
          boxShadow: `0 0 0 2px ${color}, 0 0 0 7px ${color}22`,
        }}
      >
        {node.status !== 'planned' && (
          <span className="absolute inset-[3px] rounded-full" style={{ backgroundColor: color }} />
        )}
        {node.hub && <span className="absolute inset-[7px] rounded-full bg-white" />}
      </span>

      <div
        className="absolute flex flex-col gap-1 whitespace-nowrap"
        style={
          node.labelSide === 'left'
            ? { right: 18, top: -14, alignItems: 'flex-end' }
            : node.hub
              ? { left: 21, top: -17 }
              : { left: 18, top: -14 }
        }
      >
        <span className="text-[13px] font-bold text-ink">{node.name}</span>
        <div className="flex items-center gap-1.5 rounded-full bg-surface/90 px-2 py-1 shadow-sm ring-1 ring-line">
          {badges.map((service) => {
            const Icon = service.icon;
            return (
              <Icon
                key={service.slug}
                className="h-3.5 w-3.5"
                strokeWidth={2.4}
                style={{ color: service.color }}
                aria-hidden
              />
            );
          })}
          <span className="sr-only">{badges.map((service) => service.name).join(', ')}</span>
        </div>
      </div>
    </div>
  );
};

interface WorldMapProps {
  services: readonly ServiceConfig[];
  className?: string;
}

export const WorldMap = ({ services, className }: WorldMapProps) => {
  const t = useTranslation(aboutMessages).network;
  const bySlug = useMemo(
    () => new Map(services.map((service) => [service.slug, service])),
    [services],
  );

  return (
    <div className={cn('relative', className)}>
      <div
        role="region"
        aria-label={t.map.scrollLabel}
        // Keyboard users need to focus the region to scroll it sideways on small screens.
        tabIndex={0}
        className="overflow-x-auto rounded-3xl bg-gradient-to-b from-surface to-lavender ring-1 ring-line focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400"
      >
        <div
          className="relative w-full min-w-[900px]"
          style={{ aspectRatio: `${MAP_WIDTH} / ${MAP_HEIGHT}` }}
        >
          <svg
            viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
            className="absolute inset-0 h-full w-full"
            role="img"
            aria-label={t.map.label}
          >
            <defs>
              <radialGradient id="about-map-glow-green">
                <stop offset="0" stopColor="#34d399" stopOpacity="0.35" />
                <stop offset="1" stopColor="#34d399" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="about-map-glow-blue">
                <stop offset="0" stopColor="#60a5fa" stopOpacity="0.3" />
                <stop offset="1" stopColor="#60a5fa" stopOpacity="0" />
              </radialGradient>
            </defs>

            <path
              d={WORLD_LAND_PATH}
              className="fill-brand-100 stroke-surface"
              strokeWidth={0.6}
              strokeLinejoin="round"
            />

            {glows.map((glow) => (
              <circle
                key={glow.id}
                cx={glow.point.x}
                cy={glow.point.y}
                r={glow.radius}
                fill={`url(#about-map-glow-${glow.tone})`}
              />
            ))}

            {routes.map((route) => (
              <path
                key={route.key}
                d={route.d}
                fill="none"
                stroke={route.color}
                strokeWidth={route.width}
                strokeLinecap="round"
                strokeDasharray={route.dash}
                opacity={0.9}
              />
            ))}
          </svg>

          {continentLabels.map(({ key, at }) => (
            <span
              key={key}
              aria-hidden
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.25em] text-ink-subtle/70"
              style={toPercent(at)}
            >
              {t.map.continents[key]}
            </span>
          ))}

          {planes.map((plane) => (
            <Plane
              key={plane.key}
              aria-hidden
              className="absolute h-5 w-5 fill-current text-blue-500"
              style={{
                ...toPercent(plane.at),
                transform: `translate(-50%, -50%) rotate(${plane.angle}deg)`,
              }}
            />
          ))}

          {networkNodes.map((node) => (
            <MapNode key={node.id} node={node} services={bySlug} />
          ))}
        </div>
      </div>

      <MapLegend className="mt-4 md:absolute md:right-3 md:top-3 md:z-10 md:mt-0" />
    </div>
  );
};
