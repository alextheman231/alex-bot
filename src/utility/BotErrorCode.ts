import type { ObjectValue } from "@alextheman/utility";

import { APIErrorCode } from "src/utility/APIError";

export const BotErrorCode = {
  ...APIErrorCode,
  INVALID_AUTHORIZATION_KEY: "INVALID_AUTHORIZATION_KEY",
  NULL_PARENT_PORT: "NULL_PARENT_PORT",
} as const;
export type BotErrorCode = ObjectValue<typeof BotErrorCode>;
