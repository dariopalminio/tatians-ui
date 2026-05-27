# BDD Test Architecture with Cucumber + POM


## BDD Test Architecture Diagram

The following PlantUML diagram shows the architecture of five main components (files) for implementing BDD with Cucumber and Page Object Model, following best practices.

```plantuml
@startuml
!theme plain

title **BDD Test Architecture with Cucumber + POM**

' Components
package "1. Feature File (*.feature)" as FEATURE #LightBlue
package "2. Page Object (POM)" as POM #LightGreen
package "3. Step Definitions" as STEPS #LightYellow
package "4. World (Context)" as WORLD #LightCoral
package "5. Hooks (Setup/Teardown)" as HOOKS #LightGray

' Relationships
FEATURE --> STEPS : "describes scenarios (Gherkin)"
STEPS --> POM : "use high-level methods"
STEPS --> WORLD : "access page/driver via World"
WORLD --> POM : "instantiates Page Objects"
HOOKS --> WORLD : "initializes/cleans up World"

' Explanatory notes
note right of FEATURE
  **Example:** login.feature
  Contains scenarios in
  Given/When/Then format. It is the
  executable specification.
end note

note right of POM
  **Example:** LoginPage.ts
  Encapsulates locators and
  page actions.
  Methods like `loginWithValidCredentials()`
end note

note right of STEPS
  **Example:** login.steps.ts
  Maps each Gherkin step to
  an action on the Page Object.
  Delegates UI logic.
end note

note right of WORLD
  **Example:** world.ts
  Shared context between steps.
  Stores `page`, `browser`,
  Page Object instances.
end note

note right of HOOKS
  **Example:** hooks.ts
  Defines `@Before` and `@After`.
  Initializes World (driver, page)
  and cleans up after each scenario.
end note

' Execution flow
note bottom of HOOKS
  **Flow:**
  1. Hooks run `@Before` → create World.
  2. Cucumber reads Feature and executes Steps.
  3. Steps use World and Page Objects.
  4. On completion, `@After` releases resources.
end note

@enduml
```

## Feature creation process


- **Step 1 – Feature file**
features/login.feature
Write the behavior specification in Gherkin. Describe the feature, background (if needed), and scenario(s) using Given/When/Then. Use declarative style and tags like @happy.

- **Step 2 – Page Object**
pages/LoginPage.ts
Create a class that encapsulates locators and high‑level actions for the page. Methods like goto() and loginWithValidCredentials() hide UI details.

- **Step 3 – Step Definitions**
step_definitions/login.steps.ts
Map each Gherkin step to an action on the Page Object. Keep steps thin – delegate all UI interaction to the Page Object and obtain shared context (e.g., page) from the World.

- **Step 4 – World (shared context)**
support/world.ts
Define a custom World class that holds the browser, page, Page Object instances, and any other data shared across step definitions. Each scenario gets a fresh World.

- **Step 5 – Hooks (setup/teardown)**
support/hooks.ts
Implement Before to initialize the World (launch browser, create page) and After to clean up resources (close browser). This ensures isolation between scenarios.

**Summary:** The first time a feature is created (with its first scenario), steps 1 through 5 are completed (feature, page object, step definitions, world, hooks). To add more scenarios to the same feature, you only need to: Edit the .feature file (step 1). Optionally, extend the Page Object (step 2) and the step definitions (step 3) if the new steps don't already exist.

**Example:** The architecture requires 5 components for a one-button component feature:

1. Feature File:	tests/e2e/features/components/button.feature
2. Page Object:	tests/e2e/pages/ButtonPage.ts
3. Step Definitions:	tests/e2e/step_definitions/components/button.steps.ts
4. World:	tests/e2e/support/world.ts
5. Hooks:	tests/e2e/support/hooks.ts

