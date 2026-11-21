import { useState } from 'react';
import { Divider, Input, NumberInput } from '@tatians-react-ui-lib/ui';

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

const stackStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  maxWidth: '320px',
};

const sizeRowStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 200px))',
  alignItems: 'end',
  gap: '1rem',
};

const MAX_STOCK = 10;

// ─── Controlled cart quantity ───────────────────────────────────────────────

interface CartQuantityProps {
  initialValue: number;
  testId: string;
}

/**
 * Controlled cart quantity: the consumer marks the field invalid when it is
 * empty or reaches the stock limit, and shows the last value emitted by
 * `onChange` so the E2E suite can assert it.
 */
function CartQuantity({ initialValue, testId }: CartQuantityProps) {
  const [quantity, setQuantity] = useState<number | null>(initialValue);
  const [lastChange, setLastChange] = useState<string>('—');

  const isEmpty = quantity === null;
  const isAtMax = quantity === MAX_STOCK;

  return (
    <div style={stackStyle}>
      <NumberInput
        label="Cantidad"
        value={quantity}
        onChange={(next) => {
          setQuantity(next);
          setLastChange(next === null ? 'null' : String(next));
        }}
        min={1}
        max={MAX_STOCK}
        step={1}
        isRequired
        isInvalid={isEmpty || isAtMax}
        errorMessage={isEmpty ? 'Indica una cantidad' : `Cantidad máxima: ${MAX_STOCK}`}
        description={`Stock disponible: ${MAX_STOCK}`}
        incrementAriaLabel="Aumentar cantidad"
        decrementAriaLabel="Disminuir cantidad"
        testId={testId}
      />
      <p style={descriptionStyle}>
        Último <code>onChange</code>:{' '}
        <strong data-testid={`${testId}-last-change`}>{lastChange}</strong>
      </p>
    </div>
  );
}

// ─── Main demo ──────────────────────────────────────────────────────────────

export function NumberInputDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>

      {/* ── 1. Default ──────────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Default</h2>
        <p style={descriptionStyle}>
          No controlado con <code>defaultValue</code>, <code>min</code> y <code>max</code>. Los
          botones, las flechas del teclado y la rueda del mouse (con foco) aplican{' '}
          <code>step</code>; cada botón se deshabilita al alcanzar su límite.
        </p>
        <div style={fieldStyle}>
          <NumberInput
            label="Cantidad"
            defaultValue={1}
            min={1}
            max={10}
            description="Máximo 10 unidades por pedido"
            testId="number-input-default"
          />
        </div>
      </section>

      <Divider />

      {/* ── 2. Controlled cart quantity ─────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Cantidad de carrito (controlado)</h2>
        <p style={descriptionStyle}>
          Controlado con <code>value</code> + <code>onChange</code>. Un valor tecleado fuera de
          rango se ajusta al desenfocar. El consumidor marca <code>isInvalid</code> al llegar al
          stock máximo o si el campo queda vacío (<code>null</code>).
        </p>
        <CartQuantity initialValue={1} testId="number-input-cart" />
      </section>

      <section style={sectionStyle}>
        <h3>En el límite de stock</h3>
        <p style={descriptionStyle}>
          Arranca en <code>value=10</code> con <code>max=10</code>: el botón "+" está
          deshabilitado y se muestra el <code>errorMessage</code>.
        </p>
        <CartQuantity initialValue={MAX_STOCK} testId="number-input-cart-full" />
      </section>

      <Divider />

      {/* ── 3. Decimals ─────────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Decimales</h2>
        <p style={descriptionStyle}>
          <code>formatOptions</code> con dos decimales fijos y <code>step=0.25</code>. Al teclear
          se acepta <code>,</code> como separador decimal.
        </p>
        <div style={fieldStyle}>
          <NumberInput
            label="Peso (kg)"
            defaultValue={1.5}
            step={0.25}
            min={0}
            formatOptions={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
            testId="number-input-decimals"
          />
        </div>
      </section>

      <Divider />

      {/* ── 4. Large step ───────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Paso mayor</h2>
        <p style={descriptionStyle}>
          Con <code>largeStep=10</code>, PageUp y PageDown suman o restan 10. Sin{' '}
          <code>largeStep</code> esas teclas no cambian el valor.
        </p>
        <div style={fieldStyle}>
          <NumberInput
            label="Unidades"
            defaultValue={10}
            min={0}
            max={100}
            largeStep={10}
            testId="number-input-large-step"
          />
        </div>
      </section>

      <Divider />

      {/* ── 5. Sizes (with Input references) ────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Tamaños</h2>
        <p style={descriptionStyle}>
          <code>size</code> comparte la escala de <code>Input</code>: cada{' '}
          <code>NumberInput</code> se muestra junto a un <code>Input</code> del mismo tamaño
          para comparar alturas.
        </p>
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <div key={size} style={sizeRowStyle}>
            <NumberInput
              aria-label={`NumberInput ${size}`}
              size={size}
              defaultValue={1}
              testId={`number-input-size-${size}`}
            />
            <Input
              aria-label={`Input ${size}`}
              size={size}
              placeholder={`Input ${size}`}
              testId={`input-size-${size}`}
            />
          </div>
        ))}
      </section>

      <Divider />

      {/* ── 6. Variants ─────────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Variantes</h2>
        <p style={descriptionStyle}>
          <code>variant</code> comparte el sistema visual de <code>Input</code>.
        </p>
        <div style={stackStyle}>
          {(['outline', 'filled', 'flushed', 'unstyled'] as const).map((variant) => (
            <NumberInput
              key={variant}
              label={variant}
              variant={variant}
              defaultValue={1}
              testId={`number-input-variant-${variant}`}
            />
          ))}
        </div>
      </section>

      <Divider />

      {/* ── 7. States ───────────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Estados</h2>
        <p style={descriptionStyle}>
          <code>isDisabled</code>, <code>isReadOnly</code>, <code>isRequired</code> e{' '}
          <code>isInvalid</code> con <code>errorMessage</code>.
        </p>
        <div style={stackStyle}>
          <NumberInput label="Deshabilitado" defaultValue={3} isDisabled testId="number-input-disabled" />
          <NumberInput label="Solo lectura" defaultValue={3} isReadOnly testId="number-input-readonly" />
          <NumberInput label="Requerido" defaultValue={3} isRequired testId="number-input-required" />
          <NumberInput
            label="Inválido"
            defaultValue={10}
            max={10}
            isInvalid
            errorMessage="Cantidad máxima: 10"
            testId="number-input-invalid"
          />
        </div>
      </section>

      <Divider />

      {/* ── 8. Hidden stepper ───────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Sin stepper</h2>
        <p style={descriptionStyle}>
          Con <code>hideStepper</code> no se renderizan los botones; las flechas, PageUp/PageDown
          y la rueda siguen funcionando.
        </p>
        <div style={fieldStyle}>
          <NumberInput
            label="Cantidad"
            defaultValue={1}
            min={1}
            max={10}
            hideStepper
            testId="number-input-hidden-stepper"
          />
        </div>
      </section>
    </div>
  );
}
