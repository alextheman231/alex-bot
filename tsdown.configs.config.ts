import type { UserConfig } from "tsdown";

const config: UserConfig = {
  clean: true,
  deps: {
    neverBundle: ["typescript", "zod"],
  },
  dts: true,
  entry: ["configs/alex-c-line.ts"],
  fixedExtension: false,
  format: ["esm"],
  outDir: "built-configs",
};

export default config;
