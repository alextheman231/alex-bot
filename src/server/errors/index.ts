import type { Express } from "express";

import handleAPIErrors from "src/server/errors/handleAPIErrors";
import handleDebugLogging from "src/server/errors/handleDebugLogging";
import handleInternalServerErrors from "src/server/errors/handleInternalServerErrors";
import handleDomainErrors from "src/server/errors/handleLexiconBackEndErrors";

function resolveErrors(app: Express) {
  app.use(handleDebugLogging);
  app.use(handleDomainErrors);
  app.use(handleAPIErrors);
  app.use(handleInternalServerErrors);
}

export default resolveErrors;
