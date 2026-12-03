import type { RequestMethods } from "discordeno";

import dotenv from "dotenv";
import express from "express";

import resolveErrors from "src/server/errors";
import appRestManager from "src/server/rest/restManager";
import APIError from "src/utility/APIError";
import handleEndpointMiddleware from "src/utility/handleEndpointMiddleware";

dotenv.config();

const { AUTHORIZATION } = process.env;

const app = express();

app.use(
  express.urlencoded({
    extended: true,
  }),
);

app.use(express.json());

app.all(
  "/*",
  handleEndpointMiddleware(async (request, response) => {
    if (!AUTHORIZATION || AUTHORIZATION !== request.headers.authorization) {
      throw new APIError(401, "INVALID_AUTHORIZATION_KEY", "Invalid authorization key.");
    }

    const result = await appRestManager.makeRequest(
      request.method as RequestMethods,
      request.url.substring(4),
      {
        body: request.method !== "DELETE" && request.method !== "GET" ? request.body : undefined,
      },
    );

    if (result) {
      response.status(200).send(result);
    } else {
      response.status(204).send();
    }
  }),
);

resolveErrors(app);

export default app;
