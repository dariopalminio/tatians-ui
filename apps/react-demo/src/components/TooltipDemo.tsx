import { Button, Tooltip } from '@tatians-react-ui-lib/ui';

// ---------------------------------------------------------------------------
// Placement demo
// ---------------------------------------------------------------------------

function TooltipPlacementDemo() {
  return (
    <section>
      <h2 style={{ marginBottom: '1rem', color: 'var(--ui-fg-default)' }}>Placement</h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: '1rem',
          maxWidth: 360,
        }}
      >
        {/* Row 1: empty — top — empty */}
        <div />
        <Tooltip delay={0}>
          <Button style={{ width: '100%' }} color="default">Top</Button>
          <Tooltip.Content showArrow placement="top">
            <Tooltip.Arrow />
            <span>Top placement</span>
          </Tooltip.Content>
        </Tooltip>
        <div />

        {/* Row 2: left — center label — right */}
        <Tooltip delay={0}>
          <Button style={{ width: '100%' }} color="default">Left</Button>
          <Tooltip.Content showArrow placement="left">
            <Tooltip.Arrow />
            <span>Left placement</span>
          </Tooltip.Content>
        </Tooltip>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.75rem',
            color: 'var(--ui-fg-muted)',
          }}
        >
          Hover buttons
        </div>
        <Tooltip delay={0}>
          <Button style={{ width: '100%' }} color="default">Right</Button>
          <Tooltip.Content showArrow placement="right">
            <Tooltip.Arrow />
            <span>Right placement</span>
          </Tooltip.Content>
        </Tooltip>

        {/* Row 3: empty — bottom — empty */}
        <div />
        <Tooltip delay={0}>
          <Button style={{ width: '100%' }} color="default">Bottom</Button>
          <Tooltip.Content showArrow placement="bottom">
            <Tooltip.Arrow />
            <span>Bottom placement</span>
          </Tooltip.Content>
        </Tooltip>
        <div />
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Trigger modes
// ---------------------------------------------------------------------------

function TooltipTriggerDemo() {
  return (
    <section>
      <h2 style={{ marginBottom: '1rem', color: 'var(--ui-fg-default)' }}>Trigger modes</h2>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Tooltip trigger="hover" delay={700}>
          <Button color="primary">Hover (700ms)</Button>
          <Tooltip.Content placement="top">
            <span>Shows after 700ms hover</span>
          </Tooltip.Content>
        </Tooltip>

        <Tooltip trigger="focus">
          <Tooltip.Trigger aria-label="Focus-triggered tooltip">
            <Button color="secondary">Focus (Tab here)</Button>
          </Tooltip.Trigger>
          <Tooltip.Content placement="top">
            <span>Shows on keyboard focus</span>
          </Tooltip.Content>
        </Tooltip>

        <Tooltip trigger="hover" delay={0}>
          <Button color="default">Immediate (delay=0)</Button>
          <Tooltip.Content placement="top">
            <span>Shows immediately</span>
          </Tooltip.Content>
        </Tooltip>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// With / without arrow
// ---------------------------------------------------------------------------

function TooltipArrowDemo() {
  return (
    <section>
      <h2 style={{ marginBottom: '1rem', color: 'var(--ui-fg-default)' }}>Arrow</h2>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Tooltip delay={0}>
          <Button color="primary">With arrow</Button>
          <Tooltip.Content showArrow placement="top">
            <Tooltip.Arrow />
            <span>Tooltip with arrow</span>
          </Tooltip.Content>
        </Tooltip>

        <Tooltip delay={0}>
          <Button color="default">Without arrow</Button>
          <Tooltip.Content placement="top">
            <span>Tooltip without arrow</span>
          </Tooltip.Content>
        </Tooltip>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Disabled
// ---------------------------------------------------------------------------

function TooltipDisabledDemo() {
  return (
    <section>
      <h2 style={{ marginBottom: '1rem', color: 'var(--ui-fg-default)' }}>Disabled</h2>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Tooltip delay={0} isDisabled>
          <Button color="danger">Hover me (disabled tooltip)</Button>
          <Tooltip.Content placement="top">
            <span>This will never show</span>
          </Tooltip.Content>
        </Tooltip>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Custom closeDelay
// ---------------------------------------------------------------------------

function TooltipDelayDemo() {
  return (
    <section>
      <h2 style={{ marginBottom: '1rem', color: 'var(--ui-fg-default)' }}>Custom delays</h2>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Tooltip delay={200} closeDelay={500}>
          <Button color="default">delay=200 / closeDelay=500</Button>
          <Tooltip.Content placement="bottom">
            <span>Opens in 200ms, closes in 500ms</span>
          </Tooltip.Content>
        </Tooltip>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Main demo export
// ---------------------------------------------------------------------------

export function TooltipDemo() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '2.5rem',
        padding: '1.5rem 0',
      }}
    >
      {/* AI-friendly quick guide */}
      <section
        style={{
          padding: '0.875rem 1rem',
          background: 'var(--ui-bg-muted)',
          border: '1px solid var(--ui-border-default)',
          borderRadius: '8px',
          fontSize: '0.875rem',
        }}
      >
        <p style={{ margin: 0, color: 'var(--ui-fg-muted)' }}>
          Import: <strong>{'import { Tooltip } from \'@tatians-react-ui-lib/ui\';'}</strong>
        </p>
        <pre
          style={{
            margin: '0.625rem 0 0',
            padding: '0.5rem 0.75rem',
            background: 'var(--ui-bg-surface-raised)',
            border: '1px solid var(--ui-border-subtle)',
            borderRadius: '6px',
            fontSize: '0.8125rem',
            overflowX: 'auto',
          }}
        >
          {`<Tooltip delay={0}>
  <button>Hover me</button>
  <Tooltip.Content showArrow placement="top">
    <Tooltip.Arrow />
    Tooltip text
  </Tooltip.Content>
</Tooltip>`}
        </pre>
      </section>

      <TooltipPlacementDemo />
      <TooltipTriggerDemo />
      <TooltipArrowDemo />
      <TooltipDelayDemo />
      <TooltipDisabledDemo />
    </div>
  );
}
