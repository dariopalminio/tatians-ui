import { useState } from 'react';
import {
  Select,
  SelectItem,
  SelectSection,
} from '@tatians-react-ui-lib/ui';

// ─── US1: Static simple and multiple ─────────────────────────────────────────

function StaticSimpleExample() {
  return (
    <div style={{ maxWidth: 320 }}>
      <Select
        label="Country"
        placeholder="Select a country"
        variant="bordered"
        testId="demo-select-simple"
      >
        <SelectItem key="us">United States</SelectItem>
        <SelectItem key="mx">Mexico</SelectItem>
        <SelectItem key="ca">Canada</SelectItem>
        <SelectItem key="gb">United Kingdom</SelectItem>
        <SelectItem key="de">Germany</SelectItem>
        <SelectItem key="fr">France</SelectItem>
        <SelectItem key="jp">Japan</SelectItem>
      </Select>
    </div>
  );
}

function StaticMultipleExample() {
  return (
    <div style={{ maxWidth: 320 }}>
      <Select
        label="Programming languages"
        placeholder="Pick your favorites"
        selectionMode="multiple"
        variant="bordered"
        description="Select all that apply."
        testId="demo-select-multiple"
      >
        <SelectItem key="ts">TypeScript</SelectItem>
        <SelectItem key="js">JavaScript</SelectItem>
        <SelectItem key="py">Python</SelectItem>
        <SelectItem key="go">Go</SelectItem>
        <SelectItem key="rs">Rust</SelectItem>
        <SelectItem key="java">Java</SelectItem>
        <SelectItem key="csharp">C#</SelectItem>
      </Select>
    </div>
  );
}

// ─── Variants showcase ────────────────────────────────────────────────────────

function VariantsExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 320 }}>
      {(['flat', 'bordered', 'underlined', 'faded'] as const).map((v) => (
        <Select key={v} label={`Variant: ${v}`} variant={v} placeholder="Select…">
          <SelectItem key="a">Option A</SelectItem>
          <SelectItem key="b">Option B</SelectItem>
          <SelectItem key="c">Option C</SelectItem>
        </Select>
      ))}
    </div>
  );
}

// ─── US2: Sections (grouped) ──────────────────────────────────────────────────

function SectionsExample() {
  return (
    <div style={{ maxWidth: 320 }}>
      <Select
        label="Ecosystem"
        placeholder="Pick a tool"
        variant="bordered"
        testId="demo-select-sections"
      >
        <SelectSection key="frontend" title="Frontend">
          <SelectItem key="react">React</SelectItem>
          <SelectItem key="vue">Vue</SelectItem>
          <SelectItem key="svelte">Svelte</SelectItem>
        </SelectSection>
        <SelectSection key="backend" title="Backend">
          <SelectItem key="node">Node.js</SelectItem>
          <SelectItem key="django">Django</SelectItem>
          <SelectItem key="rails">Rails</SelectItem>
        </SelectSection>
        <SelectSection key="db" title="Databases">
          <SelectItem key="pg">PostgreSQL</SelectItem>
          <SelectItem key="mongo">MongoDB</SelectItem>
        </SelectSection>
      </Select>
    </div>
  );
}

// ─── US2: Dynamic options ─────────────────────────────────────────────────────

const allDynamic = [
  { key: 'alpha', label: 'Alpha' },
  { key: 'beta', label: 'Beta' },
  { key: 'gamma', label: 'Gamma' },
  { key: 'delta', label: 'Delta' },
  { key: 'epsilon', label: 'Epsilon' },
];

function DynamicOptionsExample() {
  const [count, setCount] = useState(3);
  const options = allDynamic.slice(0, count);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 320 }}>
      <Select
        label="Dynamic source"
        placeholder="Select item"
        variant="bordered"
        testId="demo-select-dynamic"
      >
        {options.map((o) => (
          <SelectItem key={o.key}>{o.label}</SelectItem>
        ))}
      </Select>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          style={{ padding: '4px 10px', borderRadius: 4, border: '1px solid var(--ui-border-default)', cursor: 'pointer', background: 'var(--ui-bg-surface)', color: 'var(--ui-fg-default)' }}
          onClick={() => setCount(0)}
        >
          Empty
        </button>
        {[1, 2, 3, 5].map((n) => (
          <button
            key={n}
            style={{ padding: '4px 10px', borderRadius: 4, border: '1px solid var(--ui-border-default)', cursor: 'pointer', background: count === n ? 'var(--ui-action-primary)' : 'var(--ui-bg-surface)', color: count === n ? 'var(--ui-fg-on-primary)' : 'var(--ui-fg-default)' }}
            onClick={() => setCount(n)}
          >
            {n} options
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── US3: Controlled single ───────────────────────────────────────────────────

function ControlledSingleExample() {
  const [selected, setSelected] = useState<string>('');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 320 }}>
      <Select
        label="Status (controlled)"
        variant="bordered"
        selectedKeys={selected}
        onSelectionChange={(v) => setSelected(v as string)}
        placeholder="Select status"
        testId="demo-select-controlled"
      >
        <SelectItem key="active">Active</SelectItem>
        <SelectItem key="inactive">Inactive</SelectItem>
        <SelectItem key="pending">Pending</SelectItem>
        <SelectItem key="archived">Archived</SelectItem>
      </Select>

      <p style={{ fontSize: '0.875rem', color: 'var(--ui-fg-muted)' }}>
        External value: <strong>{selected || '(none)'}</strong>
      </p>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {['active', 'inactive', 'pending', ''].map((s) => (
          <button
            key={s || 'none'}
            style={{ padding: '4px 10px', borderRadius: 4, border: '1px solid var(--ui-border-default)', cursor: 'pointer', background: 'var(--ui-bg-surface)', color: 'var(--ui-fg-default)' }}
            onClick={() => setSelected(s)}
          >
            {s || 'Clear'}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── US3: Controlled open ─────────────────────────────────────────────────────

function ControlledOpenExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 320 }}>
      {/*
        Button is placed ABOVE the Select so the listbox (which opens downward via
        position:absolute below the trigger) never covers it.
        stopPropagation prevents the Select's document-level outside-click listener
        from closing the dropdown immediately after this button opens it.
      */}
      <button
        style={{ padding: '6px 14px', borderRadius: 6, border: '1px solid var(--ui-border-default)', cursor: 'pointer', alignSelf: 'flex-start', background: 'var(--ui-bg-surface)', color: 'var(--ui-fg-default)' }}
        onClick={(e) => { e.stopPropagation(); setIsOpen((v) => !v); }}
        data-testid="demo-external-open-toggle"
      >
        {isOpen ? 'Close dropdown' : 'Open dropdown externally'}
      </button>

      <Select
        label="Priority (controlled open)"
        variant="bordered"
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        placeholder="Select priority"
        testId="demo-select-controlled-open"
      >
        <SelectItem key="low">Low</SelectItem>
        <SelectItem key="medium">Medium</SelectItem>
        <SelectItem key="high">High</SelectItem>
        <SelectItem key="critical">Critical</SelectItem>
      </Select>
    </div>
  );
}

// ─── States showcase ──────────────────────────────────────────────────────────

function StatesExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 320 }}>
      <Select label="Default" variant="bordered" placeholder="Select…">
        <SelectItem key="a">Alpha</SelectItem>
      </Select>

      <Select label="Disabled" variant="bordered" isDisabled defaultSelectedKeys="a">
        <SelectItem key="a">Alpha</SelectItem>
      </Select>

      <Select label="Invalid" variant="bordered" isInvalid description="Please select a valid option.">
        <SelectItem key="a">Alpha</SelectItem>
      </Select>

      <Select label="Required" variant="bordered" isRequired placeholder="Select…">
        <SelectItem key="a">Alpha</SelectItem>
      </Select>

      <Select label="With disabled option" variant="bordered" placeholder="Select…">
        <SelectItem key="a">Available</SelectItem>
        <SelectItem key="b" disabled>Unavailable</SelectItem>
      </Select>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────

export function SelectDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
      {/* US1 */}
      <section>
        <h2 style={{ marginBottom: '1rem' }}>Selección simple</h2>
        <StaticSimpleExample />
      </section>

      <section>
        <h2 style={{ marginBottom: '1rem' }}>Selección múltiple</h2>
        <StaticMultipleExample />
      </section>

      <section>
        <h2 style={{ marginBottom: '1rem' }}>Variantes visuales</h2>
        <VariantsExample />
      </section>

      <section>
        <h2 style={{ marginBottom: '1rem' }}>Estados</h2>
        <StatesExample />
      </section>

      {/* US2 */}
      <section>
        <h2 style={{ marginBottom: '1rem' }}>Secciones (grupos)</h2>
        <SectionsExample />
      </section>

      <section>
        <h2 style={{ marginBottom: '1rem' }}>Opciones dinámicas</h2>
        <DynamicOptionsExample />
      </section>

      {/* US3 */}
      <section>
        <h2 style={{ marginBottom: '1rem' }}>Selección controlada externamente</h2>
        <ControlledSingleExample />
      </section>

      <section>
        <h2 style={{ marginBottom: '1rem' }}>Apertura controlada externamente</h2>
        <ControlledOpenExample />
      </section>
    </div>
  );
}
