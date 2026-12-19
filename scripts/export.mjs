// Builds a static copy of the site into ./out (works on Windows, macOS and Linux).
import { execSync } from "node:child_process";

execSync("npx next build", {
  stdio: "inherit",
  env: { ...process.env, STATIC_EXPORT: "1" },
});
console.log("\nStatic site written to ./out - preview it with: npm run serve:static");
