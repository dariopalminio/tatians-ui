import { Divider, HelperText, Input, Label } from '@tatians-react-ui-lib/ui';

// ─── Shared style helpers ───────────────────────────────────────────────────

const sectionStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const descriptionStyle: React.CSSProperties = {
  color: 'var(--ui-fg-muted)',
  fontSize: '0.875rem',
  margin: 0,
};

const fieldStyle: React.CSSProperties = {
  maxWidth: '320px',
};

// ─── Main demo ──────────────────────────────────────────────────────────────

export function LabelDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>

      {/* ── 1. Default ──────────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Default</h2>
        <p style={descriptionStyle}>
          Sin props de estado, el label mantiene su comportamiento base:{' '}
          <code>ui-label</code> + <code>ui-label--outside-top</code>, color{' '}
          <code>--ui-fg-default</code> y sin asterisco.
        </p>
        <div style={fieldStyle}>
          <Label testId="label-default" htmlFor="label-default-input">
            Full Name
          </Label>
          <Input id="label-default-input" placeholder="John Doe" />
        </div>
      </section>

      <Divider />

      {/* ── 2. Required ─────────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Required</h2>
        <p style={descriptionStyle}>
          <code>isRequired</code> aplica la clase <code>ui-label--required</code> y
          renderiza el asterisco <code>.ui-label__required</code> con{' '}
          <code>aria-label="required"</code>, de modo que el estado no depende solo del
          color.
        </p>
        <div style={fieldStyle}>
          <Label testId="label-required" htmlFor="label-required-input" isRequired>
            Email Address
          </Label>
          <Input id="label-required-input" type="email" placeholder="you@example.com" />
        </div>
      </section>

      <Divider />

      {/* ── 3. Disabled ─────────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Disabled</h2>
        <p style={descriptionStyle}>
          <code>isDisabled</code> aplica la clase <code>ui-label--disabled</code>. Es
          puramente presentacional: el atributo <code>disabled</code> sigue viviendo en el
          control asociado.
        </p>
        <div style={fieldStyle}>
          <Label testId="label-disabled" htmlFor="label-disabled-input" isDisabled>
            Company
          </Label>
          <Input id="label-disabled-input" disabled value="Tatians S.A." readOnly />
        </div>
      </section>

      <Divider />

      {/* ── 4. Invalid ──────────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Invalid</h2>
        <p style={descriptionStyle}>
          <code>isInvalid</code> aplica la clase <code>ui-label--invalid</code>, que pinta
          el texto con el token semántico <code>--ui-status-error</code> sin perder
          legibilidad.
        </p>
        <div style={fieldStyle}>
          <Label testId="label-invalid" htmlFor="label-invalid-input" isInvalid>
            Password
          </Label>
          <Input
            id="label-invalid-input"
            type="password"
            isInvalid
            aria-describedby="label-invalid-error"
            defaultValue="123"
          />
          <HelperText id="label-invalid-error" isError>
            La contraseña debe tener al menos 8 caracteres
          </HelperText>
        </div>
      </section>

      <Divider />

      {/* ── 5. Required + Invalid (combinación) ─────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Required + Invalid</h2>
        <p style={descriptionStyle}>
          Los estados son combinables: ambas clases conviven en el elemento raíz y el
          asterisco se sigue mostrando.
        </p>
        <div style={fieldStyle}>
          <Label
            testId="label-required-invalid"
            htmlFor="label-required-invalid-input"
            isRequired
            isInvalid
          >
            Confirmation
          </Label>
          <Input
            id="label-required-invalid-input"
            type="password"
            isInvalid
            aria-describedby="label-required-invalid-error"
          />
          <HelperText id="label-required-invalid-error" isError>
            Las contraseñas no coinciden
          </HelperText>
        </div>
      </section>

      <Divider />

      {/* ── 6. Required sin indicador ───────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Required sin indicador</h2>
        <p style={descriptionStyle}>
          <code>hideRequiredIndicator</code> suprime el asterisco pero conserva la clase{' '}
          <code>ui-label--required</code>. Útil cuando el contenedor
          (<code>CheckboxGroup</code>, <code>RadioGroup</code>) ya comunica el estado
          obligatorio y el asterisco quedaría duplicado.
        </p>
        <div style={fieldStyle}>
          <Label
            testId="label-required-hidden-indicator"
            htmlFor="label-hidden-indicator-input"
            isRequired
            hideRequiredIndicator
          >
            Preferences
          </Label>
          <Input id="label-hidden-indicator-input" placeholder="Sin asterisco" />
        </div>
      </section>

    </div>
  );
}
