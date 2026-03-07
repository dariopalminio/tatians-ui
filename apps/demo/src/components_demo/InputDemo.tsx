import { Input, Label, HelperText } from "@tatians-react-ui-lib/ui";
import { useState } from "react";

const SECTION_STYLE: React.CSSProperties = {
  marginTop: "2rem",
};

export function InputDemo() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [search, setSearch] = useState("");

  return (
    <>
      {/* AI-friendly micro guide */}
      <section style={SECTION_STYLE} data-testid="ai-friendly-demo">
        <h2>🤖 AI-friendly Input</h2>
        <div style={{
          marginTop: '0.75rem',
          padding: '0.875rem 1rem',
          background: 'var(--ui-bg-muted)',
          border: '1px solid var(--ui-border-default)',
          borderRadius: '8px',
          fontSize: '0.875rem',
        }}>
          <p style={{ margin: 0, color: 'var(--ui-fg-muted)' }}>
            Copy a standalone <strong>Input</strong> into your project — no library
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
            <code>npx tatians-ui@latest add input</code>
          </pre>
          <p style={{ margin: '0.5rem 0 0', color: 'var(--ui-fg-muted)' }}>
            Copies to <code style={{ fontSize: '0.8125rem' }}>./components/ui/input/</code>
            {' '}· existing files are preserved on re-run.
          </p>
        </div>
      </section>

      <section style={SECTION_STYLE} data-testid="input-demo-section">
      <h2>Input Component</h2>

      <h3 style={{ marginTop: "1.5rem" }}>Basic Input</h3>
      <div style={{ marginTop: "0.75rem", maxWidth: "400px" }}>
        <Input
          placeholder="Enter text..."
          aria-label="Basic input example"
          testId="demo-input-basic"
        />
      </div>

      <h3 style={{ marginTop: "1.5rem" }}>Variants</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "0.75rem", maxWidth: "400px" }}>
        <Input variant="outline" placeholder="Outline variant (default)" aria-label="Outline variant input" testId="demo-input-outline" />
        <Input variant="filled" placeholder="Filled variant" aria-label="Filled variant input" testId="demo-input-filled" />
        <Input variant="flushed" placeholder="Flushed variant" aria-label="Flushed variant input" testId="demo-input-flushed" />
        <Input variant="unstyled" placeholder="Unstyled variant" aria-label="Unstyled variant input" testId="demo-input-unstyled" />
      </div>

      <h3 style={{ marginTop: "1.5rem" }}>Sizes</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "0.75rem", maxWidth: "400px" }}>
        <Input size="sm" placeholder="Small (36px)" aria-label="Small size input" testId="demo-input-sm" />
        <Input size="md" placeholder="Medium (44px)" aria-label="Medium size input" testId="demo-input-md" />
        <Input size="lg" placeholder="Large (52px)" aria-label="Large size input" testId="demo-input-lg" />
      </div>

      <h3 style={{ marginTop: "1.5rem" }}>With Label and Helper Text</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "0.75rem", maxWidth: "400px" }}>
        <div>
          <Label htmlFor="demo-input-email">Email Address</Label>
          <Input
            id="demo-input-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            testId="demo-input-email"
          />
          <HelperText>We'll never share your email with anyone.</HelperText>
        </div>

        <div>
          <Label htmlFor="demo-input-username">Username</Label>
          <Input
            id="demo-input-username"
            placeholder="Enter username"
            testId="demo-input-username"
          />
          <HelperText>Enter your email address</HelperText>
        </div>

        <div>
          <Label htmlFor="required-field">Required Field</Label>
          <Input
            id="required-field"
            placeholder="This field is required"
            required
            testId="demo-input-required"
          />
          <HelperText isError>This field is required</HelperText>
        </div>
      </div>

      <h3 style={{ marginTop: "1.5rem" }}>Password Input</h3>
      <div style={{ marginTop: "0.75rem", maxWidth: "400px" }}>
        <Label htmlFor="password" isRequired>Password</Label>
        <Input
          id="password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          testId="demo-input-password"
        />
        <HelperText>Password must be at least 8 characters.</HelperText>
      </div>

      <h3 style={{ marginTop: "1.5rem" }}>With Icons</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "0.75rem", maxWidth: "400px" }}>
        <div>
          <Label>Search</Label>
          <Input
            leftIcon={<span style={{ fontSize: "1.25rem" }}>🔍</span>}
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            testId="demo-input-search"
          />
        </div>
        <div>
          <Label htmlFor="left-icon-input">With Left Icon</Label>
          <Input
            id="left-icon-input"
            leftIcon={<span>📧</span>}
            placeholder="With left icon..."
            testId="demo-input-with-left-icon"
          />
        </div>
        <div>
          <Label htmlFor="right-icon-input">With Right Icon</Label>
          <Input
            id="right-icon-input"
            rightIcon={<span>✓</span>}
            placeholder="With right icon..."
            testId="demo-input-with-right-icon"
          />
        </div>
      </div>

      <h3 style={{ marginTop: "1.5rem" }}>Loading State</h3>
      <div style={{ marginTop: "0.75rem", maxWidth: "400px" }}>
        <Label htmlFor="loading-input">Loading Input</Label>
        <Input
          id="loading-input"
          isLoading
          placeholder="Validating..."
          testId="demo-input-loading"
        />
      </div>

      <h3 style={{ marginTop: "1.5rem" }}>Error State</h3>
      <div style={{ marginTop: "0.75rem", maxWidth: "400px" }}>
        <Label htmlFor="invalid-email">Email</Label>
        <Input
          id="invalid-email"
          type="email"
          isInvalid
          placeholder="invalid-email"
          aria-describedby="email-error"
          testId="demo-input-invalid"
        />
        <HelperText id="email-error" isError>
          Please enter a valid email address.
        </HelperText>
      </div>

      <h3 style={{ marginTop: "1.5rem" }}>Disabled State</h3>
      <div style={{ marginTop: "0.75rem", maxWidth: "400px" }}>
        <Label htmlFor="disabled-input">Disabled Input</Label>
        <Input
          id="disabled-input"
          disabled
          placeholder="Disabled input"
          testId="demo-input-disabled"
        />
      </div>

      <h3 style={{ marginTop: "1.5rem" }}>Read-Only State</h3>
      <div style={{ marginTop: "0.75rem", maxWidth: "400px" }}>
        <Label htmlFor="readonly-input">Read-Only Input</Label>
        <Input
          id="readonly-input"
          readOnly
          placeholder="Read-only input"
          value="This is read-only"
          testId="demo-input-readonly"
        />
      </div>

      <h3 style={{ marginTop: "1.5rem" }}>Border Radius</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "0.75rem", maxWidth: "400px" }}>
        <Input radius="none" placeholder="No radius" aria-label="No radius input" testId="demo-input-radius-none" />
        <Input radius="sm" placeholder="Small radius" aria-label="Small radius input" testId="demo-input-radius-sm" />
        <Input radius="md" placeholder="Medium radius (default)" aria-label="Medium radius input" testId="demo-input-radius-md" />
        <Input radius="lg" placeholder="Large radius" aria-label="Large radius input" testId="demo-input-radius-lg" />
        <Input radius="full" placeholder="Full radius (pill)" aria-label="Full radius input" testId="demo-input-radius-full" />
      </div>
    </section>
    </>
  );
}

