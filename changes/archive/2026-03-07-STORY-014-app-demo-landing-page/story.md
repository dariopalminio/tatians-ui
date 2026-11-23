---
alwaysApply: false
type: story
id: STORY-014
slug: STORY-014-app-demo-landing-page
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-03-07
---

# Feature Specification: App Demo Landing Page

**Feature Branch**: `feat/022-app-demo-landing-page`  
**Created**: 2026-03-07  
**Status**: Completed  
**Input**: Cración de una landing page como home del sitio de la app demo, con secciones de hero, principios core de la librería, features, AI-Friendly by Design y call to action.

## Clarifications

### Session 2026-03-07

- Q: ¿Qué nivel de implementación debe tener la sección de IA? → A: Opción A (solo visual/mock, sin ejecución real).
- Q: ¿Cuál es el destino de los CTAs principales? → A: Opción B (CTAs de inicio/showcase a rutas internas y documentación a enlace externo).
- Q: ¿Dónde deben alojarse los componentes nuevos de la landing dentro de la demo? → A: Opción A (en `apps/demo/src/components`).
- Q: ¿Qué estándar de accesibilidad aplica a la landing? → A: Opción A (cumplimiento WCAG 2.2 AA).
- Q: ¿Cuál es el idioma del contenido de la landing? → A: Opción A (inglés únicamente).

## User Scenarios & Testing *(mandatory)*

### User Story 1. Propuesta de Valor (Sección Hero)

**Como** desarrollador interesado, 
**quiero** ver en la aplicación de demostración de la librería una introducción impactante y clara,
**para** entender de inmediato qué ofrece Tatians y cómo puede ayudarme en mis proyectos.

**Criterios de Aceptación**:
Debe haber un titular principal (h1) con tipografía moderna y de gran tamaño.
Debe incluir un subtítulo descriptivo que explique la facilidad de uso de la librería.
Debe presentar botones de acción clara ("Get Started" y "View Components").
"Get Started" y "View Components" deben navegar a rutas internas de la app demo.
Visualmente debe incluir un elemento gráfico o imagen que refuerce la estética de la marca.

### User Story 2. Demostración de Componentes (Showcase)

**Como** diseñador o programador, 
**quiero** ver en la aplicación de demostración de la librería ejemplos reales de los componentes (botones, tarjetas, alertas),
**para** evaluar la calidad visual y funcional de la librería antes de instalarla.

**Criterios de Aceptación**:
Debe existir una sección de "Crafted Components" que muestre diferentes categorías.
Sección de Buttons: Mostrar variantes (Primary, Secondary, Success, Ghost).
Sección de Cards: Mostrar una tarjeta completa con imagen, cabecera, cuerpo y pie.
Sección de Feedback: Mostrar estados de éxito y advertencia con iconos descriptivos.

### User Story 3. Integración con IA (AI Section)

**Como** usuario avanzado, 
**quiero** ver en la aplicación de demostración de la librería las capacidades de IA de la plataforma,
**para** entender cómo puedo automatizar la creación de interfaces.

**Criterios de Aceptación**:
Debe haber una sección dedicada a la "IA-Powered Generation".
Debe incluir una representación visual de un "Prompt" o entrada de texto.
Debe mostrar una previsualización de código o componentes generados dinámicamente.

### User Story 4. Principios de Diseño y Características

**Como** arquitecto de software, 
**quiero** ver en la aplicación de demostración de la librería los principios técnicos y características clave,
**para** asegurarme de que la librería es performante, accesible y fácil de mantener.

**Criterios de Aceptación**:
Sección de Features: Listar beneficios como "Type Safety", "Performance" y "Customization" (sin usar librerías externas ni iconos de Lucide)
Sección de Principles: Explicar la filosofía detrás del diseño (ej. "Simplicity", "Consistency").

### User Story 5. Conversión Final (CTA Section)

**Como** usuario convencido, 
**quiero** ver en la aplicación de demostración de la librería un punto de contacto final claro al final de la página,
**para** comenzar a usar la herramienta sin tener que volver arriba.

**Criterios de Aceptación**:
Una sección de "Call to Action" con un diseño destacado (fondo oscuro o degradado).
Botones grandes y claros para "Get Started Now" y "Read Documentation".
"Read Documentation" debe abrir la documentación oficial en un enlace externo.

### User Story 6. Pie de Página Informativo (Footer)

**Como** usuario recurrente, 
**quiero** ver en la aplicación de demostración de la librería enlaces sociales y legales al final de la página,
**para** conectar con la comunidad o revisar términos de uso.

**Criterios de Aceptación**:
Debe incluir el logo y una breve descripción de la marca.
Debe organizar los enlaces en columnas (Product, Community, Legal).
Debe incluir iconos sociales (Twitter, GitHub, Discord).
Debe mostrar el aviso de copyright actualizado.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**:
La aplicación de demostración MUST incluir una sección Hero con un titular (h1), subtítulo, botones de acción y un elemento gráfico.  
- **FR-002**: La aplicación de demostración MUST incluir una sección de Showcase que muestre ejemplos de componentes (Buttons, Cards, Feedback) con variantes visuales.  
- **FR-003**: La aplicación de demostración MUST incluir una sección dedicada a las capacidades de IA, con representación visual de prompts y previsualización de componentes generados en formato mock/estático (sin ejecución real ni llamadas a APIs externas).  
- **FR-004**: La aplicación de demostración MUST incluir una sección de Features y Principles que explique los beneficios técnicos y la filosofía de diseño de la librería.  
- **FR-005**: La aplicación de demostración MUST incluir una sección de Call to Action con botones destacados; los CTAs de inicio/showcase deben navegar a rutas internas de la app demo y el CTA de documentación debe abrir un enlace externo a la documentación oficial.  
- **FR-006**: La aplicación de demostración MUST incluir un Footer con enlaces sociales, legales y una breve descripción de la marca.
- **FR-007**: Los estilos de colores, tipografía y diseño de la aplicación de demostración MUST seguir la identidad visual definida para la marca, utilizando elementos gráficos que refuercen la estética y el mensaje de la librería.
- **FR-008**: Los estilos de colores y tipografía debe reusarse los ya provistos en la librería como también así la paleta de colores de la librería (se debe respetar el theme).
- **FR-009**: Se deben usar los componentes que ya existen en la librería (Button, etc.) y si no existen en la librería (Card, Code, Link, etc.) crear nuevos componentes alojados dentro de la aplicación demostración en `apps/demo/src/components`.
- **FR-010**: La aplicación de demostración MUST tener en su topbar un logo y el nombre de la marca (en color primario) para reforzar la identidad visual en cada sección de la página.
- **FR-011**: La aplicación de demostración MUST ser responsive y adaptarse a diferentes tamaños de pantalla, asegurando una experiencia de usuario óptima tanto en dispositivos móviles como en escritorio.
- **FR-012**: La aplicación de demostración MUST soportar y adaptarse al tema claro/oscuro según el modo en que esté.
- **FR-013**: La aplicación de demostración NO MUST incluir librerías externas extras para UI (NO usar Tailwind NI USAR lucide-react).
- **FR-014**: Todos los iconos deben provenir de la librería Tatians para mantener la consistencia visual y si hay que crear iconos nuevos, provisoriamente se crean en formato svg dentro de la app demostración (archivo icons.tsx) para luego, posteriormente, pasarlos a que formen parte de la librería como componentes (packages\ui\src\components\icons).
- **FR-015**: La aplicación de demostración NO MUST tener su archivo de estilos main.css limpio de estilos y clases que no se usen.
- **FR-016**: La landing MUST cumplir WCAG 2.2 nivel AA, incluyendo contraste suficiente, foco visible, navegación por teclado y estructura semántica correcta en secciones y encabezados.
- **FR-017**: Todo el contenido visible de la landing (titulares, subtítulos, labels y CTAs) MUST estar en inglés.
- **FR-018**: Separar claramente la definición de clases CSS de “librería” vs “demo”:

    Qué sí debe vivir en ui:

    * Tokens primitivos y semánticos (--ui-palette-*, --ui-bg-*, --ui-fg-*, etc.).
    *   Estilos base de componentes reales de la librería (Button, Card, Input, etc.).
    *   Tokens de sistema que cualquier consumidor esperaría: tipografía base, radios, sombras, spacing scale.
    *   Opcional: reset mínimo si forma parte del contrato del package (si no, mejor documentarlo).
    *   Si una clase/token se usa para implementar un componente exportado de @tatians-react-ui-lib/ui, va en librería.

    Qué NO debe vivir en ui:

    *   Clases utilitarias de layout de landing: .max-w-7xl, .py-24, .grid-cols-3, .mt-12, etc.
    *   Clases de marketing/demo específicas: .glass-card, .gradient-text, animaciones del hero.
    *   Clases “ad hoc” que no usa ningún componente público de la librería.
    *   Regla práctica para decidir
    *     Si una clase/token se usa para maquetar páginas de demo o storytelling, va en demo.

