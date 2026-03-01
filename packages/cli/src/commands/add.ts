import fs from "fs";
import path from "path";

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

/** Escapes special regex characters in a literal string. */
function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Configuration for a supported component template.
 */
interface ComponentConfig {
  /** PascalCase name used in the template files (the string being replaced). */
  pascal: string;
  /** kebab-case CSS prefix used in BEM class names. */
  kebab: string;
  /**
   * Tokens to match, ordered longest-first to avoid partial collisions.
   * Each token is either a CSS class prefix (ui-xxx) or a PascalCase identifier.
   */
  tokens: string[];
  /** Other CLI component names the user must also install. */
  requires?: string[];
  /** External npm packages required at runtime. */
  externalDeps?: string[];
}

const COMPONENT_CONFIGS: Record<string, ComponentConfig> = {
  button: {
    pascal: "Button",
    kebab: "button",
    tokens: ["ButtonProps", "ButtonVariant", "ButtonSize", "Button", "ui-button"],
  },
  alert: {
    pascal: "Alert",
    kebab: "alert",
    tokens: [
      "AlertColorVariant",
      "AlertVisualVariant",
      "AlertSlotName",
      "AlertSlots",
      "AlertRadius",
      "AlertProps",
      "AlertColor",
      "AlertVariant",
      "Alert",
      "ui-alert",
    ],
  },
  "button-group": {
    pascal: "ButtonGroup",
    kebab: "button-group",
    tokens: ["ButtonGroupProps", "ButtonGroup", "ui-button-group"],
    requires: ["button"],
  },
  checkbox: {
    pascal: "Checkbox",
    kebab: "checkbox",
    tokens: [
      "CheckboxGroupContextValue",
      "CheckboxGroupContext",
      "useCheckboxGroupContext",
      "CheckboxColor",
      "CheckboxSize",
      "CheckboxRadius",
      "CheckboxProps",
      "CHECKBOX_CSS_CLASSES",
      "VALID_SIZES",
      "VALID_COLORS",
      "VALID_RADII",
      "Checkbox",
      "ui-checkbox",
    ],
  },
  "checkbox-group": {
    pascal: "CheckboxGroup",
    kebab: "checkbox-group",
    tokens: [
      "CheckboxGroupContextValue",
      "CheckboxGroupContext",
      "useCheckboxGroupContext",
      "CHECKBOX_GROUP_CSS_CLASSES",
      "CheckboxGroupProps",
      "CheckboxGroup",
      "ui-checkbox-group",
    ],
    requires: ["checkbox"],
  },
  divider: {
    pascal: "Divider",
    kebab: "divider",
    tokens: [
      "DividerOrientation",
      "DividerProps",
      "Divider",
      "ui-divider",
    ],
  },
  input: {
    pascal: "Input",
    kebab: "input",
    tokens: [
      "InputHelperTextProps",
      "InputHelperText",
      "InputLabelPlacement",
      "InputLabelProps",
      "InputLabel",
      "InputVariant",
      "InputRadius",
      "InputSize",
      "InputType",
      "InputProps",
      "Input",
      "ui-input",
    ],
  },
  modal: {
    pascal: "Modal",
    kebab: "modal",
    tokens: [
      "ModalScrollBehavior",
      "ModalPlacement",
      "ModalBackdrop",
      "ModalContentProps",
      "ModalContent",
      "ModalContextValue",
      "ModalContext",
      "ModalHeaderProps",
      "ModalHeader",
      "ModalFooterProps",
      "ModalFooter",
      "ModalBodyProps",
      "ModalBody",
      "ModalProps",
      "ModalSize",
      "UseDisclosureReturn",
      "useDisclosure",
      "useModalContext",
      "Modal",
      "ui-modal",
    ],
    externalDeps: ["focus-trap-react"],
  },
  "theme-provider": {
    pascal: "ThemeProvider",
    kebab: "theme-provider",
    tokens: [
      "ThemeProviderProps",
      "ThemeProvider",
      "ui-theme-provider",
    ],
  },
  "theme-toggle": {
    pascal: "ThemeToggle",
    kebab: "theme-toggle",
    tokens: ["ThemeToggleProps", "ThemeToggle", "ui-theme-toggle"],
    requires: ["theme-provider"],
  },
  "close-icon": {
    pascal: "CloseIcon",
    kebab: "close-icon",
    tokens: ["CloseIconProps", "CloseIcon", "ui-close-icon"],
  },
  "add-icon": {
    pascal: "AddIcon",
    kebab: "add-icon",
    tokens: ["AddIconProps", "AddIcon", "ui-add-icon"],
  },
  "edit-icon": {
    pascal: "EditIcon",
    kebab: "edit-icon",
    tokens: ["EditIconProps", "EditIcon", "ui-edit-icon"],
  },
  "trash-icon": {
    pascal: "TrashIcon",
    kebab: "trash-icon",
    tokens: ["TrashIconProps", "TrashIcon", "ui-trash-icon"],
  },
  "menu-bar-icon": {
    pascal: "MenuBarIcon",
    kebab: "menu-bar-icon",
    tokens: ["MenuBarIconProps", "MenuBarIcon", "ui-menu-bar-icon"],
  },
};

/** Supported components (each must have a matching directory under dist/templates/). */
const SUPPORTED_COMPONENTS = Object.keys(COMPONENT_CONFIGS) as (keyof typeof COMPONENT_CONFIGS)[];

function isSupportedComponent(name: string): name is string {
  return SUPPORTED_COMPONENTS.includes(name as string);
}

/**
 * Applies token replacements to template content in a single pass.
 * Tokens are matched longest-first to avoid partial-match collisions.
 *
 * For CSS class tokens (starting with `ui-{config.kebab}`):
 *   replaces the kebab prefix only: "ui-modal--open" → "ui-dialog--open"
 *
 * For identifier tokens (everything else):
 *   replaces the pascal prefix only: "ModalHeader" → "DialogHeader"
 */
function applyReplacements(
  content: string,
  config: ComponentConfig,
  pascal: string,
  kebab: string
): string {
  const pattern = config.tokens.map(escapeRegExp).join("|");
  const regex = new RegExp(pattern, "g");
  return content.replace(regex, (match) => {
    if (match.startsWith(`ui-${config.kebab}`)) {
      return match.replace(`ui-${config.kebab}`, `ui-${kebab}`);
    }
    return match.replace(config.pascal, pascal);
  });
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
 * When `options.name` is provided, renames files and replaces tokens in content.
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

  const config = COMPONENT_CONFIGS[componentLower];

  // Derive pascal/kebab from --name, or use template defaults
  let pascal = config.pascal;
  let kebab = config.kebab;

  if (options.name !== undefined) {
    if (options.name.trim() === "") {
      console.error(
        `\n[tatians-ui] Error: --name cannot be empty.\n` +
          `  Example: npx tatians-ui add ${componentLower} --name My${config.pascal}\n`
      );
      process.exit(1);
    }

    pascal = toPascalCase(options.name);

    if (!/^[A-Z][a-zA-Z0-9]+$/.test(pascal)) {
      console.error(
        `\n[tatians-ui] Error: Invalid component name "${options.name}".\n` +
          `  The name must produce a valid PascalCase identifier (e.g. My${config.pascal}).\n` +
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
    // Rename: "Modal.tsx" → "Dialog.tsx", "ModalHeader.tsx" → "DialogHeader.tsx"
    const outputFilename = templateFilename.replaceAll(config.pascal, pascal);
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
          ? applyReplacements(raw, config, pascal, kebab)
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
        `    2. Customize ${pascal}.css or ${pascal}.tsx to fit your project.\n`
    );
  } else {
    console.log(
      `\n  All files already exist. No changes were made.\n` +
        `  To get updated templates, remove the files you want to refresh.\n`
    );
  }

  // Warn about component dependencies
  if (config.requires && config.requires.length > 0) {
    for (const dep of config.requires) {
      console.log(
        `\n  ⚠  ${config.pascal} requires ${COMPONENT_CONFIGS[dep]?.pascal ?? dep}. Install it with:\n` +
          `     npx tatians-ui add ${dep}\n`
      );
    }
  }

  // Warn about external npm dependencies
  if (config.externalDeps && config.externalDeps.length > 0) {
    for (const dep of config.externalDeps) {
      console.log(
        `\n  ⚠  ${config.pascal} requires the npm package "${dep}". Install it with:\n` +
          `     npm install ${dep}\n`
      );
    }
  }
}
