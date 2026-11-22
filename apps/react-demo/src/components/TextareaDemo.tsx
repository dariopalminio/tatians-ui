import { useState } from 'react';
import { Divider, Textarea } from '@tatians-react-ui-lib/ui';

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

const stackStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  maxWidth: '420px',
};

/** Shows line breaks as `\n` so the last emitted value fits on one line. */
function formatValue(value: string): string {
  return value.replace(/\n/g, '\\n');
}

// ─── Controlled comment ─────────────────────────────────────────────────────

/**
 * Controlled comment: shows the last value emitted by `onChange` so the E2E
 * suite can assert it.
 */
function ControlledComment() {
  const [comment, setComment] = useState('');
  const [lastChange, setLastChange] = useState('—');

  return (
    <div style={stackStyle}>
      <Textarea
        label="Comentarios"
        description="Máximo 500 caracteres"
        placeholder="Escribe tu comentario"
        value={comment}
        onChange={(event) => {
          setComment(event.target.value);
          setLastChange(formatValue(event.target.value));
        }}
        testId="textarea-comment"
      />
      <p style={descriptionStyle}>
        Último <code>onChange</code>:{' '}
        <strong data-testid="textarea-comment-last-change">{lastChange}</strong>
      </p>
    </div>
  );
}

// ─── Required message with inline validation ────────────────────────────────

/**
 * Required message: invalid while empty. The error replaces the description
 * and disappears as soon as the user types.
 */
function RequiredMessage() {
  const [message, setMessage] = useState('');
  const isEmpty = message.trim() === '';

  return (
    <div style={stackStyle}>
      <Textarea
        label="Mensaje"
        description="Cuéntanos en qué podemos ayudarte"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        isRequired
        isInvalid={isEmpty}
        errorMessage="El mensaje es obligatorio"
        testId="textarea-message"
      />
    </div>
  );
}

// ─── Auto-resize ────────────────────────────────────────────────────────────

function AutoResizeDescription() {
  const [value, setValue] = useState('');

  return (
    <div style={stackStyle}>
      <Textarea
        label="Descripción"
        description="Crece de 3 a 6 líneas; después se desplaza"
        placeholder="Escribe varias líneas…"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        minRows={3}
        maxRows={6}
        testId="textarea-autosize"
      />
    </div>
  );
}

// ─── Main demo ──────────────────────────────────────────────────────────────

export function TextareaDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>

      {/* ── 1. Controlled ───────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Default (controlado)</h2>
        <p style={descriptionStyle}>
          Controlado con <code>value</code> + <code>onChange</code>. La etiqueta es el nombre
          accesible y la <code>description</code> se vincula con <code>aria-describedby</code>.
          Enter inserta un salto de línea.
        </p>
        <ControlledComment />
      </section>

      <Divider />

      {/* ── 2. Required + invalid ───────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Requerido e inválido</h2>
        <p style={descriptionStyle}>
          <code>isRequired</code> expone <code>aria-required</code> y el indicador en la
          etiqueta. Mientras el campo está vacío, <code>isInvalid</code> muestra el{' '}
          <code>errorMessage</code> en lugar de la descripción; se corrige al escribir.
        </p>
        <RequiredMessage />
      </section>

      <Divider />

      {/* ── 3. Disabled and read-only ───────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Deshabilitado y solo lectura</h2>
        <p style={descriptionStyle}>
          <code>isDisabled</code> usa el atributo nativo <code>disabled</code> (fuera del orden
          de tabulación). <code>isReadOnly</code> usa <code>readOnly</code>: sigue siendo
          enfocable y su contenido se puede seleccionar y copiar.
        </p>
        <div style={stackStyle}>
          <Textarea
            label="Notas (deshabilitado)"
            defaultValue="texto"
            isDisabled
            testId="textarea-notes-disabled"
          />
          <Textarea
            label="Notas (solo lectura)"
            defaultValue="texto"
            isReadOnly
            testId="textarea-notes-readonly"
          />
        </div>
      </section>

      <Divider />

      {/* ── 4. Sizes ────────────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Tamaños</h2>
        <p style={descriptionStyle}>
          <code>size</code> ajusta la fuente y el relleno: <code>sm</code>, <code>md</code> (por
          defecto) y <code>lg</code>.
        </p>
        <div style={stackStyle}>
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <Textarea
              key={size}
              label={`Tamaño ${size}`}
              size={size}
              placeholder={`Textarea ${size}`}
              testId={`textarea-size-${size}`}
            />
          ))}
        </div>
      </section>

      <Divider />

      {/* ── 5. Auto-resize ──────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Auto-resize</h2>
        <p style={descriptionStyle}>
          Con <code>minRows=3</code> y <code>maxRows=6</code> el alto sigue al contenido; al
          superar 6 líneas deja de crecer y el contenido se desplaza.
        </p>
        <AutoResizeDescription />
      </section>

      <Divider />

      {/* ── 6. Fixed height ─────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Alto fijo</h2>
        <p style={descriptionStyle}>
          Con <code>disableAutosize</code> el alto queda en <code>minRows</code> líneas y el
          contenido que lo excede se desplaza.
        </p>
        <div style={stackStyle}>
          <Textarea
            label="Notas"
            defaultValue={'Línea 1\nLínea 2\nLínea 3\nLínea 4\nLínea 5\nLínea 6'}
            minRows={3}
            disableAutosize
            testId="textarea-fixed"
          />
        </div>
      </section>
    </div>
  );
}
