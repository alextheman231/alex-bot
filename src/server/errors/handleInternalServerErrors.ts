import CodeError from "src/utility/CodeError";
import handleErrorMiddleware from "src/utility/handleErrorMiddleware";
import InternalServerError from "src/utility/InternalServerError";
import loadEnvironment from "src/utility/loadEnvironment";

const ENV = loadEnvironment();

const handleInternalServerErrors = handleErrorMiddleware((error, _request, response) => {
  if (
    ENV !== "test" ||
    (ENV === "test" &&
      (!CodeError.check(error) || (CodeError.check(error) && error.code !== "TEST_ERROR")))
  ) {
    console.error(error);
  }
  const serverError = new InternalServerError();
  response.status(serverError.status).send({
    error: new CodeError(serverError.code, serverError.message).toJSON(),
  });
});

export default handleInternalServerErrors;
