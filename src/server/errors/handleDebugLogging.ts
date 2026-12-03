import { parseBoolean } from "@alextheman/utility";

import handleErrorMiddleware from "src/utility/handleErrorMiddleware";
import loadEnvironment from "src/utility/loadEnvironment";

const ENV = loadEnvironment();
const DEBUG = parseBoolean(process.env.DEBUG ?? "false");

const handleDebugLogging = handleErrorMiddleware((error, _request, _response, next) => {
  if (ENV !== "test" || (ENV === "test" && DEBUG)) {
    console.error(error);
  }
  next(error);
});

export default handleDebugLogging;
