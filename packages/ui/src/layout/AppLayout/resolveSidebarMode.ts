import type { Breakpoint, SidebarMode } from './types';
import {
  createInvalidSidebarModeDiagnostic,
  createLegacySidebarModeDiagnostic,
  type DiagnosticEvent,
} from '../diagnostics/diagnostics';

const ALLOWED_SIDEBAR_MODES: SidebarMode[] = ['push', 'overlay', 'icon', 'none'];

export interface ResolveSidebarModeInput {
  requestedMode: string;
  breakpoint: Breakpoint;
}

export interface ResolveSidebarModeResult {
  requestedMode: string;
  normalizedMode: SidebarMode;
  resolvedMode: SidebarMode;
  supportsContextClose: boolean;
  diagnostics: DiagnosticEvent[];
}

const LEGACY_MODE_MAPPING: Record<string, SidebarMode> = {
  persistent: 'push',
  floating: 'overlay',
  mini: 'icon',
};

export function resolveSidebarMode({ requestedMode, breakpoint }: ResolveSidebarModeInput): ResolveSidebarModeResult {
  const trimmedMode = requestedMode.trim();
  const legacyMappedMode = LEGACY_MODE_MAPPING[trimmedMode];
  const diagnostics: DiagnosticEvent[] = [];

  let normalizedMode: SidebarMode;

  if (legacyMappedMode) {
    normalizedMode = legacyMappedMode;
    diagnostics.push(createLegacySidebarModeDiagnostic(trimmedMode, legacyMappedMode));
  } else if (ALLOWED_SIDEBAR_MODES.includes(trimmedMode as SidebarMode)) {
    normalizedMode = trimmedMode as SidebarMode;
  } else {
    return {
      requestedMode,
      normalizedMode: 'none',
      resolvedMode: 'none',
      supportsContextClose: false,
      diagnostics: [createInvalidSidebarModeDiagnostic(requestedMode)],
    };
  }

  const mode = normalizedMode;

  if ((breakpoint === 'mobile' || breakpoint === 'tablet') && (mode === 'push' || mode === 'icon')) {
    return {
      requestedMode,
      normalizedMode,
      resolvedMode: 'overlay',
      supportsContextClose: true,
      diagnostics,
    };
  }

  return {
    requestedMode,
    normalizedMode,
    resolvedMode: mode,
    supportsContextClose: mode === 'overlay',
    diagnostics,
  };
}
