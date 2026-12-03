import type { UserConfig } from "tsdown";

const config: Array<UserConfig> = [
  {
    clean: true,
    dts: true,
    entry: ["src/bot/index.ts"],
    fixedExtension: false,
    format: ["esm"],
  },
];

export default config;
