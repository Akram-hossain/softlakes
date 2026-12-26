/** Lets Node run the TypeScript sources directly: "@/x" is src/x, and endings may be left out. */
import { existsSync, statSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const src = new URL("../src/", import.meta.url);
registerHooks({
  resolve(name, context, next) {
    if (!/^(@\/|\.)/.test(name)) return next(name, context);
    const base = fileURLToPath(name.startsWith("@/") ? new URL(name.slice(2), src) : new URL(name, context.parentURL));
    const file = [base, `${base}.ts`, `${base}.tsx`, `${base}/index.ts`].find((f) => existsSync(f) && statSync(f).isFile());
    return next(file ? pathToFileURL(file).href : name, context);
  },
});
