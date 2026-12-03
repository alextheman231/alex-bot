import { oxlintConfigBase } from "@alextheman/configs/oxlint";

export default oxlintConfigBase({
  denyRelativeImportsInFiles: "{src,configs}/**/*.{ts,tsx}",
});
