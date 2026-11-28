## 📘 Estándar de Selectores y Localizadores (Integrado con la Arquitectura de Page Objects)

> Fuente de verdad: [test-e2e-checklist.md](../../../../../docs/policies/test-e2e-checklist.md).
> El orden no es estético: clasifica los localizadores por **cuánto se parecen a cómo un usuario
> encuentra el elemento**, y ese es el trade-off real entre acoplamiento y señal. Un `getByRole` que
> se rompe suele ser un bug de accesibilidad — y esta librería se compromete con WCAG 2.1 AA
> (Principio Inamovible 3). Un `getByTestId` es estable pero no verifica nada más allá de que el
> nodo existe.
>
> **Cuándo sí `getByTestId`:** elementos sin rol significativo (wrappers, skeletons, dividers,
> regiones de layout); para desambiguar entre instancias idénticas, donde **siempre gana a
> `nth()`/`first()`**; y para el andamiaje de las páginas de demo.
>
> El Principio Inamovible 5 (`data-testid` como API pública) obliga a **exponer** los testId a los
> consumidores de la librería; no dicta qué localizador usa esta suite.

### 🎯 Prioridad de Selectores (de mejor a peor)

```typescript
// 1. Role-based (MEJOR - accesible y semántico)
// Se usa SIEMPRE que el elemento tenga un rol ARIA implícito o explícito.
await page.getByRole('button', { name: 'Submit' });
await page.getByRole('textbox', { name: 'Email' });
await page.getByRole('link', { name: 'Home' });

// 2. Label / placeholder (excelente para formularios)
await page.getByLabel('Email address');
await page.getByPlaceholder('Enter your email');

// 3. Test ID (para elementos no semánticos o difíciles de identificar)
// Se definen en el HTML como data-testid. Configurados en playwright.config.ts.
await page.getByTestId('user-avatar');
await page.getByTestId('submit-button');

// 4. Text content (para texto estático, no para acciones)
await page.getByText('Welcome back');

// 5. CSS / XPath (EVITAR - último recurso)
await page.locator('.submit-btn');  // Frágil, solo si no hay otra opción
```

### 🧱 Reglas de Arquitectura (Cómo se aplica en Page Objects)

**Regla 1:** Todos los localizadores se declaran como **propiedades públicas `readonly`** dentro del Page Object.

```typescript
export class UsersPage extends BasePage {
  readonly createButton: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    super(page);
    this.createButton = page.getByRole('button', { name: /create user/i });
    this.searchInput = page.getByRole('searchbox');
  }
}
```

**Regla 2:** Los tests **nunca** usan selectores directamente. Solo interactúan con métodos de alto nivel del Page Object.

```typescript
// ✅ Correcto: el test usa métodos del Page Object
await usersPage.searchFor('alice');
await usersPage.clickCreateUser();

// ❌ Incorrecto: selector en el test
await page.getByRole('searchbox').fill('alice');
```

**Regla 3:** Para diálogos o fragmentos, el constructor recibe un `Locator`, no el `page` completo. El test es responsable de obtener ese `Locator`.

```typescript
// En el test
const dialogLocator = page.getByRole('dialog', { name: /create user/i });
const dialog = new CreateUserDialog(dialogLocator);
await dialog.waitForOpen();

// En el Page Object del diálogo
export class CreateUserDialog {
  constructor(private readonly dialog: Locator) {
    this.emailInput = dialog.getByLabel('Email');
  }
}
```

### 🔍 Filtrado de Localizadores (Evitando `nth`, `first`, `last`)

> **⚠️ Importante:** Evita `nth()`, `first()` y `last()` a menos que haya una razón estructural documentada (ej. "el primer elemento de la lista es siempre el más reciente"). Prefiere `filter({ hasText: ... })` o un `getByTestId()` único.

```typescript
// ✅ Correcto: filtrar por texto o por elemento hijo
page.getByRole('listitem').filter({ hasText: 'Product A' });
page.getByRole('row').filter({ has: page.getByRole('button', { name: 'Edit' }) });

// ❌ Evitar: posicional
page.getByRole('listitem').first();
page.getByRole('row').nth(2);
```

### 🧪 Manejo de Múltiples Elementos

```typescript
// Contar elementos
const count = await page.getByRole('listitem').count();

// Iterar (cuando no hay otra alternativa)
for (const item of await page.getByRole('listitem').all()) {
  const text = await item.textContent();
  // ...
}
```

### 🛠️ Configuración de Test ID

En `playwright.config.ts`:
```typescript
use: {
  testIdAttribute: 'data-testid'   // Valor por defecto, puede cambiarse
}
```

En el HTML:
```html
<button data-testid="submit-button">Submit</button>
```

### 📊 Resumen de Selección por Tipo de Elemento

| Tipo de Elemento | Selector Recomendado | Ejemplo |
|-----------------|----------------------|---------|
| Botones, enlaces | `getByRole('button', { name: '...' })` | `page.getByRole('button', { name: 'Save' })` |
| Campos de formulario | `getByLabel()` o `getByPlaceholder()` | `page.getByLabel('Email')` |
| Elementos no semánticos | `getByTestId()` | `page.getByTestId('spinner')` |
| Texto estático | `getByText()` | `page.getByText('No results')` |
| Filas de tabla | `filter({ hasText: ... })` | `tableRow.filter({ hasText: 'John' })` |

### ✅ Integración con la Pirámide de Pruebas y Etiquetas

Los selectores robustos (basados en rol, label o testId) son especialmente importantes para:
- **Pruebas `@smoke` y `@regression`** – deben ser estables en el tiempo.
- **Pruebas `@a11y`** – los selectores `getByRole` validan indirectamente la accesibilidad.
- **Pruebas `@ui`** – los cambios visuales no deberían romper los selectores si se usan roles y labels.

