import { az } from "@alextheman/utility";
import dotenv from "dotenv";
import express from "express";
import z from "zod";

import gatewayManager from "src/server/gateway/gatewayManager";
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

const RequestType = {
  REQUEST_MEMBERS: "REQUEST_MEMBERS",
} as const;

const bodySchema = z.object({
  type: z.enum(RequestType),
  guildId: z.string(),
  options: z.object({
    limit: z.int(),
  }),
});

app.all(
  "/*",
  handleEndpointMiddleware(async (request) => {
    if (!AUTHORIZATION || AUTHORIZATION !== request.headers.authorization) {
      throw new APIError(401, "INVALID_AUTHORIZATION_KEY", "Invalid authorization key.");
    }

    const data = az.with(bodySchema).parse(request.body);

    switch (data.type) {
      case "REQUEST_MEMBERS": {
        return await gatewayManager.requestMembers(data.guildId, data.options);
      }
      default: {
        throw data.type satisfies never;
      }
    }
  }),
);

export default app;
