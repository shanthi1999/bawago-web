import { useTranslation } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { nodeColors, routeStyles, type NetworkStatus } from '../data/network';
import { aboutMessages } from '../i18n';

const statuses: NetworkStatus[] = ['active', 'upcoming', 'planned'];

const NodeSwatch = ({ status }: { status: NetworkStatus }) => (
  <span
    aria-hidden
    className={cn('h-3 w-3 rounded-full', status === 'planned' && 'border border-line bg-surface')}
    style={status === 'planned' ? undefined : { backgroundColor: nodeColors[status] }}
  />
);

const RouteSwatch = ({ status }: { status: NetworkStatus }) => {
  const { color, dash } = routeStyles[status];
  return (
    <span
      aria-hidden
      className="w-8 border-t-2"
      style={{ borderTopColor: color, borderTopStyle: dash ? 'dashed' : 'solid' }}
    />
  );
};

export const MapLegend = ({ className }: { className?: string }) => {
  const t = useTranslation(aboutMessages).network.legend;

  return (
    <div
      className={cn(
        'rounded-xl bg-surface/95 p-4 text-xs text-ink-muted shadow-soft ring-1 ring-line',
        className,
      )}
    >
      <ul className="space-y-2">
        {statuses.map((status) => (
          <li key={status} className="flex items-center gap-2.5">
            <NodeSwatch status={status} />
            {t.nodes[status]}
          </li>
        ))}
      </ul>
      <ul className="mt-3 space-y-2 border-t border-line pt-3">
        {statuses.map((status) => (
          <li key={status} className="flex items-center gap-2.5">
            <RouteSwatch status={status} />
            {t.routes[status]}
          </li>
        ))}
      </ul>
    </div>
  );
};
