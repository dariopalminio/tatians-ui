/**
 * tatians-ui CLI
 * ==============
 * Usage: npx tatians-ui@latest add <component> [--name <ComponentName>]
 *
 * Commands:
 *   add <component>   Copy an AI-friendly component into ./components/ui/{component}/
 *
 * Supported components:
 *   button            AI-friendly stateless Button (variant, size, loading, disabled)
 */

import { addCommand } from "./commands/add";

const args = process.argv.slice(2);
const [action, component, ...rest] = args;

if (!action || action === "--help" || action === "-h") {
  printHelp();
  process.exit(0);
}

if (action === "--version" || action === "-v") {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { version } = require("../package.json") as { version: string };
  console.log(version);
  process.exit(0);
}

if (action === "add") {
  if (!component) {
    console.error(
      "\n[tatians-ui] Error: Missing component name.\n" +
        "  Usage: npx tatians-ui add <component>\n" +
        "  Example: npx tatians-ui add button\n"
    );
    process.exit(1);
  }

  const nameIdx = rest.indexOf("--name");
  const customName = nameIdx !== -1 ? rest[nameIdx + 1] : undefined;

  addCommand(component, { name: customName });
} else {
  console.error(
    `\n[tatians-ui] Unknown command: "${action}"\n` +
      "  Run npx tatians-ui --help to see available commands.\n"
  );
  process.exit(1);
}

function printHelp(): void {
  console.log(`
tatians-ui — AI-friendly UI component generator

USAGE
  npx tatians-ui@latest <command> [args]

COMMANDS
  add <component> [--name <Name>]
                    Copy a component into ./components/ui/{component}/
                    Files are only created if they don't already exist.
                    Existing files are preserved (safe to re-run).

OPTIONS
  --name <Name>     Custom component name (any casing). Renames files and
                    replaces "Button" tokens in the output. Default: "Button".

COMPONENTS
  button            Stateless Button with variant, size, loading, disabled

EXAMPLES
  npx tatians-ui add button
  npx tatians-ui add button --name MyButton
  npx tatians-ui add button --name IconButton
  npx tatians-ui --help
  npx tatians-ui --version
`);
}
