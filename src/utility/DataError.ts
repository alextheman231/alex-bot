import type APIError from "src/utility/APIError";
import type { BotErrorCode } from "src/utility/BotErrorCode";

import { DataError as AlexDataError } from "@alextheman/utility/v6";

import InternalServerError from "src/utility/InternalServerError";

class DataError<
  DataType extends object = Record<PropertyKey, unknown>,
  ErrorCode extends BotErrorCode = BotErrorCode,
> extends AlexDataError<DataType, ErrorCode> {
  public toAPIError(): APIError<object> {
    return new InternalServerError();
  }
}

export default DataError;
