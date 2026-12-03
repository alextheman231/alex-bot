import type { Env } from "@alextheman/utility";

import { parseEnv } from "@alextheman/utility";

function loadEnvironment(): Env {
  return parseEnv(process.env.NODE_ENV ?? "development");
}

export default loadEnvironment;
