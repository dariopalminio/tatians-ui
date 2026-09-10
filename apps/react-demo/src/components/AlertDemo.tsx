import { useState } from 'react';
import { Alert } from '@tatians-react-ui-lib/ui';

export function AlertDemo() {
  const [visible1, setVisible1] = useState(true);
  const [visible2, setVisible2] = useState(true);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

      {/* AI-friendly micro guide */}
      <section data-testid="ai-friendly-demo">
        <h2>🤖 AI-friendly Alert</h2>
        <div style={{
          marginTop: '0.75rem',
          padding: '0.875rem 1rem',
          background: 'var(--ui-bg-muted)',
          border: '1px solid var(--ui-border-default)',
          borderRadius: '8px',
          fontSize: '0.875rem',
        }}>
          <p style={{ margin: 0, color: 'var(--ui-fg-muted)' }}>
            Copy a standalone <strong>Alert</strong> into your project — no library
            dependency needed. Edit freely with plain CSS and TypeScript.
          </p>
          <pre style={{
            margin: '0.625rem 0 0',
            padding: '0.5rem 0.75rem',
            background: 'var(--ui-bg-surface-raised)',
            border: '1px solid var(--ui-border-subtle)',
            borderRadius: '6px',
            fontSize: '0.875rem',
            overflowX: 'auto',
          }}>
            <code>npx tatians-ui@latest add alert</code>
          </pre>
          <p style={{ margin: '0.5rem 0 0', color: 'var(--ui-fg-muted)' }}>
            Copies to <code style={{ fontSize: '0.8125rem' }}>./components/ui/alert/</code>
            {' '}· existing files are preserved on re-run.
          </p>
        </div>
      </section>

      {/* Colors */}
      <section>
        <h2 style={{ marginBottom: '1rem' }}>Colors</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {(['default', 'primary', 'secondary', 'success', 'warning', 'danger'] as const).map(
            (color) => (
              <Alert
                key={color}
                color={color}
                title={`${color.charAt(0).toUpperCase() + color.slice(1)} alert`}
                description={`This is a ${color} notification.`}
                testId={`alert-color-${color}`}
              />
            )
          )}
        </div>
      </section>

      {/* Variants */}
      <section>
        <h2 style={{ marginBottom: '1rem' }}>Variants</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {(['solid', 'bordered', 'flat', 'faded'] as const).map((variant) => (
            <Alert
              key={variant}
              color="primary"
              variant={variant}
              title={`${variant.charAt(0).toUpperCase() + variant.slice(1)} variant`}
              description={`Alert rendered with the "${variant}" visual style.`}
              testId={`alert-variant-${variant}`}
            />
          ))}
        </div>
      </section>

      {/* Radius */}
      <section>
        <h2 style={{ marginBottom: '1rem' }}>Radius</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {(['none', 'sm', 'md', 'lg', 'full'] as const).map((radius) => (
            <Alert
              key={radius}
              color="secondary"
              variant="flat"
              radius={radius}
              title={`radius="${radius}"`}
              testId={`alert-radius-${radius}`}
            />
          ))}
        </div>
      </section>

      {/* Controlled visibility */}
      <section>
        <h2 style={{ marginBottom: '1rem' }}>Controlled Visibility</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {visible1 ? (
            <Alert
              color="success"
              title="Action completed"
              description="Your changes have been saved successfully. Click X to dismiss."
              isVisible={visible1}
              onVisibleChange={setVisible1}
              testId="alert-controlled-1"
            />
          ) : (
            <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem' }}>
              Alert dismissed.{' '}
              <button
                onClick={() => setVisible1(true)}
                style={{ textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }}
              >
                Restore
              </button>
            </p>
          )}

          {visible2 ? (
            <Alert
              color="danger"
              title="Error occurred"
              description="Something went wrong. Please try again."
              isVisible={visible2}
              onVisibleChange={setVisible2}
              onClose={() => console.log('Alert closed!')}
              testId="alert-controlled-2"
            />
          ) : (
            <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem' }}>
              Error alert dismissed.{' '}
              <button
                onClick={() => setVisible2(true)}
                style={{ textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }}
              >
                Restore
              </button>
            </p>
          )}
        </div>
      </section>

      {/* Without close button */}
      <section>
        <h2 style={{ marginBottom: '1rem' }}>Without Close Button</h2>
        <Alert
          color="warning"
          variant="faded"
          title="Maintenance scheduled"
          description="The system will be under maintenance this Sunday from 02:00 to 04:00 UTC."
          closeable={false}
          testId="alert-no-close"
        />
      </section>

      {/* Slots */}
      <section>
        <h2 style={{ marginBottom: '1rem' }}>Custom Slots</h2>
        <Alert
          color="primary"
          variant="bordered"
          title="Custom icon"
          description="The icon has been replaced via the alertIcon slot."
          slots={{
            alertIcon: (
              <span style={{ fontSize: '1.25rem' }} aria-hidden="true">🔔</span>
            ),
          }}
          testId="alert-custom-icon"
        />
      </section>

    </div>
  );
}

