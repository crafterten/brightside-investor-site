// Regenerates docs/review/site-text.md and its screenshots (needs the dev server on :3000 or starts one).
import { execSync } from "node:child_process";
execSync("npx playwright test export-text", { stdio: "inherit", env: { ...process.env, EXPORT: "1" } });
