import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const requiredDirs = [
  "apps/web", "apps/android", "apps/desktop", "apps/browser-extension", "apps/api", "apps/mcp-server",
  "crates/foundation", "crates/professional", "crates/recruitment", "crates/intelligence",
  "crates/trust", "crates/communication", "crates/infrastructure", "crates/server", "crates/bindings",
  "packages/api-client-ts", "packages/api-contracts", "packages/design-tokens", "packages/ui-web",
  "packages/config-typescript", "packages/config-eslint",
  "branding/logos", "branding/avatars", "branding/fonts",
  "docs/product", "docs/architecture", "docs/adr", "docs/api", "docs/domain", "docs/security",
  "docs/privacy", "docs/accessibility", "docs/localization", "docs/development", "docs/operations",
  "infrastructure/docker", "infrastructure/deployment", "infrastructure/observability", "infrastructure/environments",
  "scripts/bootstrap", "scripts/codegen", "scripts/checks", "scripts/release",
  "tests/contracts", "tests/integration", "tests/e2e",
  ".github/workflows", ".github/ISSUE_TEMPLATE",
];
const requiredFiles = [
  "AGENTS.md", "README.md", "LICENSE", ".gitignore", ".gitattributes", ".env.example", ".editorconfig",
  "Cargo.toml", "rust-toolchain.toml", "rustfmt.toml", "clippy.toml",
  "package.json", "pnpm-workspace.yaml", "turbo.json", "justfile",
  "CONTRIBUTING.md", "SECURITY.md", "CODE_OF_CONDUCT.md", "THIRD_PARTY_NOTICES.md",
  ".github/pull_request_template.md", ".github/workflows/ci.yml",
  "apps/web/package.json", "apps/browser-extension/package.json",
  "packages/api-client-ts/package.json", "packages/api-contracts/package.json",
  "packages/design-tokens/package.json", "packages/ui-web/package.json",
  "packages/config-typescript/package.json", "packages/config-eslint/package.json",
  "packages/config-typescript/tsconfig.base.json",
];
const jsonFiles = requiredFiles.filter((f) => f.endsWith(".json"));

const missing = [];
for (const dir of requiredDirs) if (!existsSync(join(root, dir))) missing.push(`dir ${dir}`);
for (const file of requiredFiles) if (!existsSync(join(root, file))) missing.push(`file ${file}`);
for (const file of jsonFiles) {
  try { JSON.parse(readFileSync(join(root, file), "utf8")); }
  catch (err) { missing.push(`invalid json ${file}: ${err.message}`); }
}
const cargo = readFileSync(join(root, "Cargo.toml"), "utf8");
if (!cargo.includes('resolver = "2"')) missing.push("Cargo.toml missing resolver = \"2\"");
const workspace = readFileSync(join(root, "pnpm-workspace.yaml"), "utf8");
for (const needle of ["apps/web", "apps/browser-extension", "packages/api-client-ts", "packages/design-tokens"]) {
  if (!workspace.includes(needle)) missing.push(`pnpm-workspace.yaml missing ${needle}`);
}

if (missing.length > 0) {
  console.error("Monorepo structure validation FAILED:");
  for (const item of missing) console.error(` - ${item}`);
  process.exit(1);
}
console.log(`Monorepo structure validation passed (${requiredDirs.length} dirs, ${requiredFiles.length} files).`);
