import type APIError from "src/utility/APIError";
import type { BotErrorCode } from "src/utility/BotErrorCode";

import { CodeError as AlexCodeError } from "@alextheman/utility/v6";

import InternalServerError from "src/utility/InternalServerError";

class CodeError<ErrorCode extends BotErrorCode = BotErrorCode> extends AlexCodeError<ErrorCode> {
  public toAPIError(): APIError {
    return new InternalServerError();
  }
}

export default CodeError;
