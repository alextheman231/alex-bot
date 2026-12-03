import CodeError from "src/utility/CodeError";
import DataError from "src/utility/DataError";
import handleErrorMiddleware from "src/utility/handleErrorMiddleware";

const handleDomainErrors = handleErrorMiddleware((error, _request, _response, next) => {
  if (error instanceof CodeError || error instanceof DataError) {
    next(error.toAPIError());
  } else {
    next(error);
  }
});

export default handleDomainErrors;
