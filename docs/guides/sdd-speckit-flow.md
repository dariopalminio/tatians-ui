## 📋 Desarrollo con Spec-Driven Development (SDD) con GitHub Spec Kit

GitHub Spec Kit no es solo una herramienta de automatización; es un marco de trabajo que convierte tus especificaciones ("qué" quieres construir) en código ejecutable ("cómo" se construye), actuando como un control de versiones para tus decisiones técnicas.

Este proyecto utiliza **Spec-Driven Development** para garantizar calidad y consistencia.

### Requisitos Previos

Antes de instalar, asegúrate de tener lo siguiente en tu sistema:
* Sistema Operativo: Windows, macOS, o Linux.
* Python: Versión 3.11 o superior.
* Git: Instalado y configurado.
* Package Manager: uv (Recomendado por su velocidad y gestión de entornos aislados).
* Agente de IA: Acceso a GitHub Copilot, Claude, Gemini, u otro agente compatible en tu IDE (VS Code, Cursor) o Terminal.

### Instalación Permanente (Specify CLI) 

Esto instala la herramienta globalmente para usarla en cualquier proyecto.

```bash
uv tool install specify-cli --from git+https://github.com/github/spec-kit.git
```
Para verificar la instalación: 
```bash
specify check
```

### Instalación de un solo uso (Specify remoto)

Si solo quieres probarlo sin instalar nada, ejecutar specify dentro de tu proyecto directamente desde el repositorio sin necesidad de instalarla permanentemente:

```bash
uvx --from git+https://github.com/github/spec-kit.git specify init --here
```

Equivalente a:

```bash
python -m uvx --from git+https://github.com/github/spec-kit.git specify init NOMBRE_PROYECTO
```

### 🏗️ Inicialización del Proyecto

Para un Proyecto Nuevo ("Greenfield")
Crea una carpeta nueva con toda la estructura lista:

```bash
specify init NOMBRE_PROYECTO --ai copilot
```

(Reemplaza copilot por claude, cursor-agent, gemini, etc., según lo que uses).

Para un Proyecto Existente ("Brownfield")
Si ya tienes un repositorio (como tu caso actual con Scrum), usa la bandera --here dentro de tu carpeta raíz:

```bash
cd NOMBRE_PROYECTO
specify init --here --ai copilot
```

El sistema detectará si usas Windows (PowerShell) o Mac/Linux (Shell) y descargará los scripts adecuados.
Resultado: Verás una nueva carpeta oculta .specify en la raíz. No la borres, aquí viven tus templates y la memoria del proyecto

### 🔧 Inicializar un nuevo feature

```bash
# 1. Crear rama
git checkout -b feat/xxx-feature
```

### 🔄 Flujo de Trabajo: Los "Slash Commands"

El flujo de trabajo con SDD es el siguiente:
```
📝 SPEC (qué)      →  🧠 PLAN (cómo)    →  ✅ TASKS (desglose)    →  💻 IMPLEMENTACIÓN
     ↑                      ↑                        ↑                          ↑
     └── Tú escribes        └── IA planifica        └── IA desglosa            └── IA ejecuta
    (historias + escenarios)    (arquitectura)          (tareas atómicas)          (código + testing)
```
Una vez inicializado, abrirás tu chat de IA (ej. GitHub Copilot Chat en VS Code) y usarás los siguientes comandos en orden.
GitHub Spec Kit guarda los artefactos de cada cambio en `.specify/specs/`. Las especificaciones vivas del producto se mantienen en `specs/`.

**Paso 1**: Definir las Reglas (/speckit.constitution)
Establece los principios no negociables (tu "Definition of Done").
* Comando: /speckit.constitution
* Prompt: "Define que usamos TypeScript estricto, no permitimos any, no usamos Tailwind CSS para estilos y requerimos 80% de cobertura de tests."
* Resultado: Crea .specify/memory/constitution.md. La IA leerá esto antes de escribir cualquier línea de código futura.
⚠️ Nota: Este paso es crítico para evitar que la IA tome atajos o escriba código que no cumpla con tus estándares. Es tu "Constitución" para el proyecto. Asegurate de editarlo y colocar la visión del proyecto, principios de programación, reglas de codificación, estándares de calidad, Definition of Done,etc. Cuanto más detallado, mejor.

**Paso 2**: Crear la Especificación (/speckit.specify)
Describe el "Qué" y el "Por qué" (User Story), sin detalles técnicos.
* Comando: /speckit.specify o /speckit.specify  idioma=es 
* Prompt: Escribe la historia de usuario que quieres contruir, por ejemplo: "Como desarrollador, quiero un componente Button que soporte un modo icon-only para interfaces compactas, para mejorar la usabilidad en dispositivos móviles."
* Resultado: Crea una carpeta nueva (ej. .specify/specs/002-button-component/spec.md) con historias de usuario y criterios de aceptación.

**Paso 3**: Aclarar Ambigüedades (/speckit.clarify) (Crítico)
La IA analiza tu spec y te hace preguntas (Edge Cases).
* Comando: /speckit.clarify
* Acción: La IA te preguntará: "¿El input debe soportar iconos a la derecha? ¿Qué pasa con el autocompletado del navegador?". Responde a estas preguntas en el chat.
* Resultado: Actualiza el spec.md con tus respuestas, reduciendo errores futuros.

**Paso 4**: Plan Técnico (/speckit.plan)
Define el "Cómo" (Stack tecnológico).
* Comando: /speckit.plan
* Prompt: "Usa React con hooks, Tailwind para los estilos y exporta el componente como default."
* Resultado: Genera plan.md, data-model.md (si aplica) y research.md en la misma carpeta.

**Paso 5**: Generar Tareas (/speckit.tasks)
Desglosa el plan en pasos atómicos de implementación.
* Comando: /speckit.tasks
* Resultado: Genera tasks.md. Aquí verás pasos como "Crear archivo X", "Escribir Test Y", "Implementar Z". Busca tareas marcadas con [P] que indican que se pueden hacer en paralelo.

**Paso 6**: Análisis de Calidad (/speckit.analyze) (Opcional pero recomendado)
Verifica la consistencia entre Spec, Plan y Tasks antes de codificar.
* Comando: /speckit.analyze
* Acción: Si encuentra discrepancias (ej. "El plan menciona Tests pero no hay tareas de testing"), te pedirá corregirlas.

**Paso 7**: Implementación (/speckit.implement)
La IA escribe el código.
* Comando: /speckit.implement
* Acción: La IA leerá tasks.md y ejecutará los comandos en tu terminal (crear archivos, instalar dependencias) y escribirá el código.
* Consejo: Mantén el archivo tasks.md abierto en el editor para dar contexto a Copilot

