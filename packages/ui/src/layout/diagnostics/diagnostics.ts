export type DiagnosticSeverity = 'warning' | 'error';

export interface DiagnosticEvent {
  code: string;
  severity: DiagnosticSeverity;
  component: string;
  message: string;
  environment: 'development' | 'test' | 'production';
  receivedValue?: string;
  fallbackApplied?: string;
}

export type DiagnosticSink = (event: DiagnosticEvent) => void;

export function getRuntimeEnvironment(): 'development' | 'test' | 'production' {
  if (process.env.NODE_ENV === 'production') {
    return 'production';
  }

  if (process.env.NODE_ENV === 'test') {
    return 'test';
  }

  return 'development';
}

export function createInvalidSidebarModeDiagnostic(receivedValue: string): DiagnosticEvent {
  return {
    code: 'UI001_INVALID_SIDEBAR_MODE',
    severity: 'warning',
    component: 'AppLayout',
    message: `Invalid sidebar mode \"${receivedValue}\". Falling back to \"none\".`,
    environment: getRuntimeEnvironment(),
    receivedValue,
    fallbackApplied: 'none',
  };
}

export function createLegacySidebarModeDiagnostic(receivedValue: string, mappedTo: string): DiagnosticEvent {
  return {
    code: 'UI002_LEGACY_SIDEBAR_MODE',
    severity: 'warning',
    component: 'AppLayout',
    message: `Legacy sidebar mode \"${receivedValue}\" is deprecated. Mapped to \"${mappedTo}\".`,
    environment: getRuntimeEnvironment(),
    receivedValue,
    fallbackApplied: mappedTo,
  };
}

export const defaultDiagnosticSink: DiagnosticSink = (event) => {
  if (event.environment === 'development') {
    console.warn(event.message);
  }
};
