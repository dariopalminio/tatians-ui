# Quickstart: Code Component

## 1) Importar desde la librería

```tsx
import { Code } from "@tatians-react-ui-lib/ui";
```

## 2) Uso inline básico

```tsx
<p>
  Install package with <Code>pnpm add @tatians-react-ui-lib/ui</Code> and continue.
</p>
```

Expected behavior:
- El fragmento se renderiza como código en línea.
- Mantiene lectura fluida dentro del párrafo.

## 3) Configurar `radius`

```tsx
<Code radius="none">const x = 1;</Code>
<Code radius="md">const y = 2;</Code>
<Code radius="full">const z = 3;</Code>
```

Expected behavior:
- El borde responde al valor de `radius`.
- Si no se define `radius`, usa valor por defecto consistente.

## 4) Caracteres especiales y contenido vacío

```tsx
<Code>{"{ foo: \"bar\" } => x && y"}</Code>
<Code>{""}</Code>
```

Expected behavior:
- Caracteres especiales se muestran literal y legiblemente.
- Contenido vacío no produce error ni rompe layout.

## 5) Publicación en demo
- Crear `apps/demo/src/components/CodeDemo.tsx`
- Crear `apps/demo/src/pages/CodePage.tsx`
- Agregar ruta en `apps/demo/src/App.tsx`: `path="/code"`
- Agregar entrada de menú en `apps/demo/src/components/SidebarDemo.tsx`
