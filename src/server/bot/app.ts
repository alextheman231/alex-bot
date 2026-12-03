import { az } from "@alextheman/utility";
import dotenv from "dotenv";
import express from "express";
import z from "zod";

import discordBot from "src/clients/bot";
import APIError from "src/utility/APIError";
import handleEndpointMiddleware from "src/utility/handleEndpointMiddleware";

dotenv.config();

const AUTHORIZATION = process.env.AUTHORIZATION as string;

const app = express();

app.use(
  express.urlencoded({
    extended: true,
  }),
);

app.use(express.json());

const bodySchema = z.object({
  payload: z.object({
    t: z.keyof(z.object(discordBot.handlers)),
    op: z.number(),
    d: z.string(),
    s: z.number(),
  }),
  shardId: z.number(),
});

app.all(
  "/*",
  handleEndpointMiddleware(async (request, response) => {
    if (!AUTHORIZATION || AUTHORIZATION !== request.headers.authorization) {
      throw new APIError(401, "INVALID_AUTHORIZATION_KEY", "Invalid authorization key.");
    }

    const data = az.with(bodySchema).parse(request.body);
    discordBot.events.raw?.(data.payload, data.shardId);

    if (data.payload.t) {
      const handler = discordBot.handlers[data.payload.t];
      await handler(discordBot, data.payload, data.shardId);
    }
    response.status(200).send({ success: true });
  }),
);
