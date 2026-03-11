# Quickstart: Skeleton Component

## 1) Importar desde la libreria

```tsx
import { Skeleton } from "@tatians-react-ui-lib/ui";
```

## 2) Uso basico en estado de carga

```tsx
<Skeleton className="h-6 w-32 rounded" isLoaded={false}>
  <span>Loaded text</span>
</Skeleton>
```

Expected behavior:
- Muestra placeholder (slot base).
- `data-loaded="false"` en el elemento root.
- El contenido envuelto no debe ser visible.

## 3) Revelado de contenido

```tsx
<Skeleton className="h-6 w-32 rounded" isLoaded>
  <span>Loaded text</span>
</Skeleton>
```

Expected behavior:
- El estado de carga deja de dominar visualmente.
- Se muestra el contenido (slot content).
- `data-loaded="true"` en el root.

## 4) Placeholder sin children

```tsx
<Skeleton className="h-10 w-full rounded-md" isLoaded={false} />
```

Expected behavior:
- El componente sigue renderizando placeholder estable.
- No hay errores de runtime.

## 5) Multiples instancias independientes

```tsx
<div>
  <Skeleton className="h-4 w-24 rounded" isLoaded={false} />
  <Skeleton className="h-4 w-48 rounded" isLoaded={true}>
    <span>Row ready</span>
  </Skeleton>
</div>
```

Expected behavior:
- Cada instancia respeta su propio `isLoaded` y `data-loaded`.
