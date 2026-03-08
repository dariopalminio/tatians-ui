import type { NavigateFunction } from 'react-router-dom';
import { DOCUMENTATION_URL } from '../constants';

export type CtaId =
  | 'get-started'
  | 'view-components'
  | 'get-started-now'
  | 'read-documentation';

export type CtaTarget =
  | { targetType: 'internal-route'; target: '/button' | '/home#components' }
  | { targetType: 'external-url'; target: string };

const CTA_TARGETS: Record<CtaId, CtaTarget> = {
  'get-started': { targetType: 'internal-route', target: '/button' },
  'view-components': { targetType: 'internal-route', target: '/home#components' },
  'get-started-now': { targetType: 'internal-route', target: '/button' },
  'read-documentation': { targetType: 'external-url', target: DOCUMENTATION_URL },
};

export function getCtaTarget(id: CtaId): CtaTarget {
  return CTA_TARGETS[id];
}

export function executeCtaNavigation(id: CtaId, navigate: NavigateFunction): void {
  const target = getCtaTarget(id);

  if (target.targetType === 'internal-route') {
    navigate(target.target);
    return;
  }

  window.open(target.target, '_blank', 'noopener,noreferrer');
}
