/*
 * Copyright (c) 2026 Abyssal Fragments & Code Contributors
 * SPDX-License-Identifier: MIT
 */

import { defineConfig } from "tsdown";

export default defineConfig({
  exports: true,
  clean: true,
  entry: {
    index: "./src/index.ts",
    "plugins/*": "./src/plugins/*.ts",
  },
});
