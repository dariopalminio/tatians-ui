import { useState } from 'react';
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Button,
  Divider,
  ZapIcon,
  ShieldCheckIcon,
  LayersIcon,
  GlobeIcon,
} from '@tatians-react-ui-lib/ui';

// ─── Helpers ───────────────────────────────────────────────────────────────

const sectionStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const rowStyle: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '1rem',
  alignItems: 'flex-start',
};

const labelStyle: React.CSSProperties = {
  fontSize: '0.75rem',
  fontWeight: 600,
  color: 'var(--ui-fg-muted)',
  marginBottom: '0.5rem',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

// ─── Component ─────────────────────────────────────────────────────────────

export function CardDemo() {
  const [pressCount, setPressCount] = useState(0);
  const [lastPressed, setLastPressed] = useState<string | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>

      {/* ── 1. Basic structure ─────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Basic structure</h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Card with <code>CardHeader</code>, <code>CardBody</code> and <code>CardFooter</code> slots.
        </p>
        <div style={rowStyle}>
          <div>
            <p style={labelStyle}>All slots</p>
            <Card style={{ width: 280 }} testId="card-basic">
              <CardHeader>
                <p style={{ fontWeight: 700, margin: 0 }}>Tatians UI</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--ui-fg-muted)', margin: 0 }}>tatians.com</p>
              </CardHeader>
              <Divider />
              <CardBody>
                <p style={{ margin: 0, fontSize: '0.875rem' }}>
                  Make beautiful websites regardless of your design experience.
                </p>
              </CardBody>
              <Divider />
              <CardFooter>
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '0.75rem', color: 'var(--ui-fg-link)' }}
                >
                  Visit source on GitHub ↗
                </a>
              </CardFooter>
            </Card>
          </div>

          <div>
            <p style={labelStyle}>Body only</p>
            <Card style={{ width: 240 }} testId="card-body-only">
              <CardBody>
                <p style={{ margin: 0, fontSize: '0.875rem' }}>
                  A minimal card with only a body slot. Use it for simple content blocks.
                </p>
              </CardBody>
            </Card>
          </div>

          <div>
            <p style={labelStyle}>Header + Body</p>
            <Card style={{ width: 240 }} testId="card-header-body">
              <CardHeader>
                <p style={{ fontWeight: 700, margin: 0 }}>Feature update</p>
              </CardHeader>
              <CardBody>
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--ui-fg-muted)' }}>
                  Version 2.0 ships with new layout primitives and improved token coverage.
                </p>
              </CardBody>
            </Card>
          </div>
        </div>
      </section>

      {/* ── 2. isBlurred ───────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>isBlurred</h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Applies <code>backdrop-filter: blur</code> to the card base container.
          Most visible when placed over a colorful background.
        </p>
        <div style={rowStyle}>
          <div
            style={{
              padding: '1.5rem',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '12px',
            }}
          >
            <p style={{ ...labelStyle, color: 'rgba(255,255,255,0.7)', marginBottom: '0.75rem' }}>isBlurred</p>
            <Card isBlurred style={{ width: 260 }} testId="card-blurred">
              <CardHeader>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <ZapIcon size={16} />
                  <p style={{ fontWeight: 700, margin: 0 }}>Blurred Card</p>
                </div>
              </CardHeader>
              <CardBody>
                <p style={{ margin: 0, fontSize: '0.875rem' }}>
                  The card background picks up a frosted-glass effect from the gradient behind it.
                </p>
              </CardBody>
            </Card>
          </div>

          <div
            style={{
              padding: '1.5rem',
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              borderRadius: '12px',
            }}
          >
            <p style={{ ...labelStyle, color: 'rgba(255,255,255,0.7)', marginBottom: '0.75rem' }}>Default (no blur)</p>
            <Card style={{ width: 260 }} testId="card-no-blur">
              <CardHeader>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <LayersIcon size={16} />
                  <p style={{ fontWeight: 700, margin: 0 }}>Standard Card</p>
                </div>
              </CardHeader>
              <CardBody>
                <p style={{ margin: 0, fontSize: '0.875rem' }}>
                  Solid background without any blur effect for comparison.
                </p>
              </CardBody>
            </Card>
          </div>
        </div>
      </section>

      {/* ── 3. isFooterBlurred ─────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>isFooterBlurred</h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Applies blur only to the <code>CardFooter</code> slot. The body remains unaffected.
          Pass <code>isFooterBlurred</code> on the parent <code>Card</code>; no prop needed on <code>CardFooter</code>.
        </p>
        <div style={rowStyle}>
          <div
            style={{
              padding: '1.5rem',
              background: 'linear-gradient(160deg, #0093E9 0%, #80D0C7 100%)',
              borderRadius: '12px',
            }}
          >
            <p style={{ ...labelStyle, color: 'rgba(255,255,255,0.7)', marginBottom: '0.75rem' }}>isFooterBlurred</p>
            <Card isFooterBlurred style={{ width: 280 }} testId="card-footer-blurred">
              <CardBody>
                <p style={{ margin: 0, fontSize: '0.875rem' }}>
                  Card body is fully opaque. Only the footer below receives the blur treatment.
                </p>
              </CardBody>
              <Divider />
              <CardFooter>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <GlobeIcon size={14} />
                  <span style={{ fontSize: '0.75rem' }}>Footer with backdrop blur</span>
                </div>
              </CardFooter>
            </Card>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <p style={labelStyle}>Edge case — no footer present</p>
            <Card isFooterBlurred style={{ width: 260 }} testId="card-footer-blurred-no-footer">
              <CardBody>
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--ui-fg-muted)' }}>
                  <code>isFooterBlurred</code> with no <code>CardFooter</code> renders cleanly
                  without errors or side-effects.
                </p>
              </CardBody>
            </Card>
          </div>
        </div>
      </section>

      {/* ── 4. Pressable ───────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Pressable</h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Use <code>isPressable</code> + <code>onPress</code> to turn a card into an interactive action.
          Activatable via mouse click, <kbd>Enter</kbd> or <kbd>Space</kbd>. Exposes{' '}
          <code>data-hover</code>, <code>data-focus</code>, <code>data-focus-visible</code> and{' '}
          <code>data-pressed</code> attributes for state-driven styling.
        </p>

        {pressCount > 0 && (
          <div
            style={{
              padding: '0.625rem 0.875rem',
              background: 'var(--ui-bg-muted)',
              border: '1px solid var(--ui-border-default)',
              borderRadius: '8px',
              fontSize: '0.875rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <span>Last pressed:</span>
            <strong>{lastPressed}</strong>
            <span style={{ color: 'var(--ui-fg-muted)' }}>· total presses: {pressCount}</span>
            <button
              onClick={() => { setPressCount(0); setLastPressed(null); }}
              style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ui-fg-muted)', fontSize: '0.75rem', textDecoration: 'underline' }}
            >
              Reset
            </button>
          </div>
        )}

        <div style={rowStyle}>
          {[
            { id: 'card-press-zap', label: 'Quick deploy', desc: 'One-click deploy to any cloud provider.', Icon: ZapIcon },
            { id: 'card-press-shield', label: 'Security scan', desc: 'Automated vulnerability analysis on every push.', Icon: ShieldCheckIcon },
            { id: 'card-press-layers', label: 'Layer manager', desc: 'Manage design tokens across multiple themes.', Icon: LayersIcon },
          ].map(({ id, label, desc, Icon }) => (
            <Card
              key={id}
              isPressable
              onPress={() => { setPressCount(c => c + 1); setLastPressed(label); }}
              style={{ width: 220, cursor: 'pointer' }}
              testId={id}
            >
              <CardHeader>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Icon size={16} />
                  <p style={{ fontWeight: 700, margin: 0 }}>{label}</p>
                </div>
              </CardHeader>
              <CardBody>
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--ui-fg-muted)' }}>{desc}</p>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>

      {/* ── 5. Pressable Disabled ──────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Pressable Disabled</h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          <code>isDisabled</code> prevents <code>onPress</code> from firing and sets{' '}
          <code>data-disabled="true"</code> and <code>aria-disabled="true"</code> on the element.
        </p>
        <div style={rowStyle}>
          <div>
            <p style={labelStyle}>Active</p>
            <Card
              isPressable
              onPress={() => { setPressCount(c => c + 1); setLastPressed('Active card'); }}
              style={{ width: 220 }}
              testId="card-press-active"
            >
              <CardHeader>
                <p style={{ fontWeight: 700, margin: 0 }}>Active card</p>
              </CardHeader>
              <CardBody>
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--ui-fg-muted)' }}>
                  Click or press Enter/Space to activate.
                </p>
              </CardBody>
              <CardFooter>
                <Button size="sm" style={{ width: '100%' }}>Open</Button>
              </CardFooter>
            </Card>
          </div>

          <div>
            <p style={labelStyle}>Disabled</p>
            <Card
              isPressable
              isDisabled
              onPress={() => { setPressCount(c => c + 1); setLastPressed('Disabled card'); }}
              style={{ width: 220 }}
              testId="card-press-disabled"
            >
              <CardHeader>
                <p style={{ fontWeight: 700, margin: 0 }}>Disabled card</p>
              </CardHeader>
              <CardBody>
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--ui-fg-muted)' }}>
                  Interaction is blocked. <code>onPress</code> will not fire.
                </p>
              </CardBody>
              <CardFooter>
                <Button size="sm" isDisabled style={{ width: '100%' }}>Open</Button>
              </CardFooter>
            </Card>
          </div>

          <div>
            <p style={labelStyle}>Disabled (non-pressable)</p>
            <Card
              isDisabled
              style={{ width: 220 }}
              testId="card-static-disabled"
            >
              <CardHeader>
                <p style={{ fontWeight: 700, margin: 0 }}>Static + disabled</p>
              </CardHeader>
              <CardBody>
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--ui-fg-muted)' }}>
                  Non-interactive card with <code>data-disabled</code> attribute.
                </p>
              </CardBody>
            </Card>
          </div>
        </div>
      </section>

      {/* ── 6. Composed example ────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Composed example</h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Combining <code>isBlurred</code>, <code>isFooterBlurred</code> and <code>isPressable</code>.
        </p>
        <div
          style={{
            padding: '2rem',
            background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
            borderRadius: '12px',
          }}
        >
          <div style={rowStyle}>
            {[
              { id: 'card-composed-1', label: 'Deploy', desc: 'Push to production instantly.', Icon: ZapIcon },
              { id: 'card-composed-2', label: 'Protect', desc: 'Enable security shields.', Icon: ShieldCheckIcon },
            ].map(({ id, label, desc, Icon }) => (
              <Card
                key={id}
                isBlurred
                isFooterBlurred
                isPressable
                onPress={() => { setPressCount(c => c + 1); setLastPressed(`${label} (composed)`); }}
                style={{ width: 240 }}
                testId={id}
              >
                <CardHeader>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Icon size={16} />
                    <p style={{ fontWeight: 700, margin: 0 }}>{label}</p>
                  </div>
                </CardHeader>
                <CardBody>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--ui-fg-muted)' }}>{desc}</p>
                </CardBody>
                <Divider />
                <CardFooter>
                  <span style={{ fontSize: '0.75rem', color: 'var(--ui-fg-muted)' }}>Blurred footer</span>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
