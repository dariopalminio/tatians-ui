import fs from "fs";
import path from "path";

/** Supported components (each must have a matching directory under dist/templates/). */
const SUPPORTED_COMPONENTS = ["button"] as const;
type SupportedComponent = (typeof SUPPORTED_COMPONENTS)[number];

function isSupportedComponent(name: string): name is SupportedComponent {
  return (SUPPORTED_COMPONENTS as readonly string[]).includes(name);
}

/** Minimum required Node.js major version. */
const MIN_NODE_MAJOR = 18;

/** Validates the current runtime environment. Exits with error if incompatible. */
function checkEnvironment(): void {
  const [major] = process.versions.node.split(".").map(Number);
  if (major < MIN_NODE_MAJOR) {
    console.error(
      `\n[tatians-ui] Error: Node.js >= ${MIN_NODE_MAJOR} is required.\n` +
        `  Current version: ${process.versions.node}\n` +
        `  Please upgrade Node.js and try again.\n`
    );
    process.exit(1);
  }
}

/**
 * Converts any casing format to PascalCase.
 * Examples: "my-card" → "MyCard", "myCard" → "MyCard", "MyCard" → "MyCard"
 */
function toPascalCase(input: string): string {
  return input
    .replace(/[-_\s]+(.)/g, (_, c: string) => c.toUpperCase())
    .replace(/^(.)/, (c: string) => c.toUpperCase());
}

/**
 * Converts PascalCase to kebab-case.
 * Example: "MyCard" → "my-card", "IconButton" → "icon-button"
 */
function toKebabCase(pascal: string): string {
  return pascal
    .replace(/([A-Z])/g, (c: string, _: string, i: number) =>
      i > 0 ? `-${c}` : c
    )
    .toLowerCase();
}

/**
 * Applies string replacements to template content.
 * Uses a single-pass regex to avoid cascading issues when the custom name
 * contains "Button" (e.g. --name IconButton → pascal="IconButton").
 * Longer alternatives are listed first so the regex engine matches them
 * before the shorter "Button" fallback.
 */
function applyReplacements(
  content: string,
  pascal: string,
  kebab: string
): string {
  return content.replace(
    /ButtonProps|ButtonVariant|ButtonSize|Button|ui-button/g,
    (match) => {
      if (match === "ButtonProps") return `${pascal}Props`;
      if (match === "ButtonVariant") return `${pascal}Variant`;
      if (match === "ButtonSize") return `${pascal}Size`;
      if (match === "Button") return pascal;
      /* match === "ui-button" */ return `ui-${kebab}`;
    }
  );
}

/** Options accepted by `addCommand`. */
export interface AddOptions {
  /** Custom component name (any casing format — normalized to PascalCase internally). */
  name?: string;
}

/**
 * Implements the `tatians-ui add <component>` command.
 * Copies AI-friendly component files to ./components/ui/{component}/ in the user's project.
 * Files are only created if they do not already exist (merge strategy).
 * When `options.name` is provided, renames files and replaces "Button" tokens in content.
 */
export function addCommand(component: string, options: AddOptions = {}): void {
  checkEnvironment();

  const componentLower = component.toLowerCase();

  if (!isSupportedComponent(componentLower)) {
    const available = SUPPORTED_COMPONENTS.join(", ");
    console.error(
      `\n[tatians-ui] Unknown component: "${component}"\n` +
        `  Available components: ${available}\n`
    );
    process.exit(1);
  }

  // Derive pascal/kebab from --name, or use defaults ("Button" / "button")
  let pascal = "Button";
  let kebab = "button";

  if (options.name !== undefined) {
    if (options.name.trim() === "") {
      console.error(
        `\n[tatians-ui] Error: --name cannot be empty.\n` +
          `  Example: npx tatians-ui add button --name MyButton\n`
      );
      process.exit(1);
    }

    pascal = toPascalCase(options.name);

    if (!/^[A-Z][a-zA-Z0-9]+$/.test(pascal)) {
      console.error(
        `\n[tatians-ui] Error: Invalid component name "${options.name}".\n` +
          `  The name must produce a valid PascalCase identifier (e.g. MyButton, IconButton).\n` +
          `  Got: "${pascal}"\n`
      );
      process.exit(1);
    }

    kebab = toKebabCase(pascal);
  }

  // Templates are bundled alongside the CLI binary at dist/templates/{component}/
  const templateDir = path.join(__dirname, "templates", componentLower);

  if (!fs.existsSync(templateDir)) {
    console.error(
      `\n[tatians-ui] Template directory not found: ${templateDir}\n` +
        `  Try reinstalling: npm install -g tatians-ui\n`
    );
    process.exit(1);
  }

  const templateFiles = fs.readdirSync(templateDir);

  const targetDir = path.resolve(process.cwd(), "components", "ui", kebab);

  // Create the target directory if it does not exist
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
    console.log(`\n[tatians-ui] Created directory: ${targetDir}`);
  } else {
    console.log(`\n[tatians-ui] Directory already exists: ${targetDir}`);
  }

  const created: string[] = [];
  const skipped: string[] = [];

  // Write each template file — skip if the file already exists (preserve customizations)
  for (const templateFilename of templateFiles) {
    // Rename: "Button.tsx" → "MyCard.tsx" (replace "Button" token in the filename)
    const outputFilename = templateFilename.replaceAll("Button", pascal);
    const filePath = path.join(targetDir, outputFilename);

    if (fs.existsSync(filePath)) {
      skipped.push(outputFilename);
    } else {
      const raw = fs.readFileSync(
        path.join(templateDir, templateFilename),
        "utf8"
      );
      const content =
        options.name !== undefined
          ? applyReplacements(raw, pascal, kebab)
          : raw;
      fs.writeFileSync(filePath, content, "utf8");
      created.push(outputFilename);
    }
  }

  // Report results
  if (created.length > 0) {
    console.log(`\n  Created:`);
    for (const f of created) {
      console.log(`    ✓ components/ui/${kebab}/${f}`);
    }
  }

  if (skipped.length > 0) {
    console.log(
      `\n  Skipped (file already exists — your customizations are preserved):`
    );
    for (const f of skipped) {
      console.log(`    – components/ui/${kebab}/${f}`);
    }
  }

  if (created.length > 0) {
    console.log(
      `\n  Next steps:\n` +
        `    1. Import the component:\n` +
        `       import { ${pascal} } from "./components/ui/${kebab}";\n\n` +
        `    2. Use it:\n` +
        `       <${pascal} variant="primary">Click me</${pascal}>\n\n` +
        `    3. Customize ${pascal}.css or ${pascal}.tsx to fit your project.\n`
    );
  } else {
    console.log(
      `\n  All files already exist. No changes were made.\n` +
        `  To get updated templates, remove the files you want to refresh.\n`
    );
  }
}
