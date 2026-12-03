import type { BotErrorCode } from "src/utility/BotErrorCode";

import { CodeError, DataError } from "@alextheman/utility/v6";

import APIError from "src/utility/APIError";
import handleErrorMiddleware from "src/utility/handleErrorMiddleware";

const handleAPIErrors = handleErrorMiddleware((error, _request, response, next) => {
  if (APIError.check<Record<PropertyKey, unknown>, BotErrorCode>(error)) {
    if (error.data !== undefined && error.data !== null) {
      const serialisedError = new DataError(error.data, error.code, error.message).toJSON();
      response.status(error.status).send({ error: serialisedError });
    } else {
      const serialisedError = new CodeError(error.code, error.message).toJSON();
      response.status(error.status).send({ error: serialisedError });
    }
    return;
  }
  next(error);
});

export default handleAPIErrors;
