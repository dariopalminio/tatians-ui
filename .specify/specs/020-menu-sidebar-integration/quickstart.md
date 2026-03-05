# Quickstart - Menu Sidebar Integration (020)

## Objetivo
Implementar `Menu` inline en `packages/ui` e integrarlo en el Sidebar actual de la demo app con soporte de `href`, navegacion programatica, SSR-safe y accesibilidad por teclado.

## 1. Preparar entorno
```bash
pnpm install
```

## 2. Ejecutar pruebas unitarias del feature
```bash
cd packages/ui
pnpm vitest run src/components/Menu/Menu.test.tsx
pnpm vitest run src/components/Menu/Menu.contract.test.tsx
```

Validaciones cubiertas:
- Render y estados (`default`, `active`, `disabled`, `open`)
- Comportamiento accordion por nivel
- Prioridad de props controladas sobre `default*`
- Keyboard navigation (`ArrowUp`, `ArrowDown`, `ArrowRight`, `ArrowLeft`, `Enter`)
- `href` + evento de seleccion
- Validacion de claves duplicadas (warning dev + ignore posteriores)
- Contrato de payload (`MenuInfo`) alineado a `contracts/menu-interactions.openapi.yaml`
- `data-testid` por defecto y override con `testId`

## 3. Verificar demo manualmente
```bash
pnpm dev
```
Abrir demo app (`http://localhost:5173`) y validar:
- Sidebar expandido/colapsado
- Submenu contextual en collapsed abre/cierra por click o Enter
- Hover no abre submenu en collapsed
- Estados visuales consistentes en light/dark
- Seleccion activa sincronizada con ruta
- Navegacion programatica desde `onSelect`

## 4. E2E del componente Menu
```bash
cd apps/demo
npx playwright test e2e/specs/components/menu.spec.ts
```

## 5. Gate de calidad previo a merge

Validacion recomendada por alcance de feature:

```bash
cd packages/ui
pnpm test -- src/components/Menu/Menu.test.tsx src/components/Menu/Menu.contract.test.tsx
```

Validacion global del repo (puede incluir deuda tecnica fuera de esta feature):

```bash
pnpm lint
pnpm test
pnpm build
pnpm type-check
```

## Definition of Done
- `Menu` exportado desde `@tatians-react-ui-lib/ui`.
- Integrado en Sidebar demo como navegacion principal.
- Requisitos FR-001..FR-017b + clarificaciones cubiertos por tests.
- Sin hydration mismatch en flujo SSR relevante.
