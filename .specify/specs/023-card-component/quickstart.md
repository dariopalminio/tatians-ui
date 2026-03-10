# Quickstart: Card Component

## 1) Importar desde la libreria

```tsx
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
} from "@tatians-react-ui-lib/ui";
```

## 2) Render basico con slots

```tsx
<Card testId="marketing-feature-card">
  <CardHeader>
    <h3>Feature title</h3>
  </CardHeader>
  <CardBody>
    <p>Card content using library slots.</p>
  </CardBody>
  <CardFooter>
    <button type="button">Learn more</button>
  </CardFooter>
</Card>
```

## 3) Blur en base y footer

```tsx
<Card isBlurred isFooterBlurred>
  <CardHeader>Header</CardHeader>
  <CardBody>Body</CardBody>
  <CardFooter>Blurred footer actions</CardFooter>
</Card>
```

## 4) Modo presionable accesible

```tsx
<Card
  isPressable
  onPress={() => {
    console.log("card pressed");
  }}
  testId="dashboard-summary-open"
>
  <CardBody>Open summary details</CardBody>
</Card>
```

Expected behavior:
- Activacion por mouse y teclado (`Enter`, `Space`) cuando `isPressable=true`.
- Estado deshabilitado bloquea activacion y expone `data-disabled`.
- Root expone `data-hover`, `data-focus`, `data-focus-visible`, `data-disabled`, `data-pressed` para testeo.

## 5) Migrar demo
- Reemplazar importaciones locales de `./Card` en:
  - `apps/demo/src/components/AISection.tsx`
  - `apps/demo/src/components/ComponentShowcase.tsx`
  - `apps/demo/src/components/PrinciplesSection.tsx`
- Consumir `Card` desde `@tatians-react-ui-lib/ui` sin cambiar estructura de slots.
