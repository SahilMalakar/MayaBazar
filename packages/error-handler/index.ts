export * from "./AppError";
export * from "./errorMiddleware";


/**
 * ================================
 * 📦 SHARED PACKAGE SETUP CHECKLIST
 * ================================
 *
 * Follow these steps EVERY TIME you create a new package.
 *
 * --------------------------------
 * ✅ STEP 1: Create Package Folder
 * --------------------------------
 * packages/<package-name>/
 *
 * Example:
 * packages/error-handler/
 *
 * --------------------------------
 * ✅ STEP 2: Add Files
 * --------------------------------
 * - index.ts        (ENTRY POINT - REQUIRED)
 * - <feature>.ts    (your actual logic files)
 * - tsconfig.json   (package config)
 *
 * --------------------------------
 * ✅ STEP 3: Export from index.ts
 * --------------------------------
 * ⚠️ IMPORTANT:
 * Only export from index.ts
 * NEVER import internal files directly in apps
 *
 * Example:
 * export * from "./AppError";
 * export * from "./errorMiddleware";
 *
 * --------------------------------
 * ✅ STEP 4: Add tsconfig.json in package
 * --------------------------------
 * {
 *   "extends": "../../tsconfig.base.json",
 *   "compilerOptions": {
 *     "rootDir": ".",
 *     "outDir": "dist",
 *     "composite": true,
 *     "declaration": true
 *   },
 *   "include": ["*.ts"]
 * }
 *
 * --------------------------------
 * ✅ STEP 5: Add Path Mapping (GLOBAL)
 * --------------------------------
 * File: tsconfig.base.json
 *
 * "compilerOptions": {
 *   "baseUrl": ".",
 *   "paths": {
 *     "@repo/<package-name>": ["packages/<package-name>"],
 *     "@repo/*": ["packages/*"]
 *   }
 * }
 *
 * --------------------------------
 * ✅ STEP 6: Add Project Reference (ROOT)
 * --------------------------------
 * File: tsconfig.json
 *
 * "references": [
 *   { "path": "./packages/<package-name>" }
 * ]
 *
 * --------------------------------
 * ✅ STEP 7: Add Reference in App
 * --------------------------------
 * File: apps/<app>/tsconfig.app.json
 *
 * "references": [
 *   { "path": "../../packages/<package-name>" }
 * ]
 *
 * --------------------------------
 * ✅ STEP 8: Import in App (FINAL)
 * --------------------------------
 * ✅ CORRECT:
 * import { something } from "@repo/<package-name>";
 *
 * ❌ WRONG:
 * import { something } from "../../../packages/<package-name>";
 *
 * --------------------------------
 * ✅ STEP 9: Build Project
 * --------------------------------
 * Run from root:
 *
 * pnpm tsc -b
 */



//  ================================
//  COMMON MISTAKES
//  ================================

//  - Do NOT include ../../packages/**/*.ts in app tsconfig
//  - Do NOT use relative imports like ../../../
//  - Do NOT skip index.ts
//  - Do NOT skip project references

//  ================================
//  MENTAL MODEL
//  ================================

//  apps import packages as modules
//  NOT direct file access

//  ================================
 