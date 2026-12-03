import { az } from "@alextheman/utility";
import { Collection } from "discordeno";
import dotenv from "dotenv";
import express from "express";
import z from "zod";

import { Worker } from "worker_threads";

import APIError from "src/utility/APIError";
import handleEndpointMiddleware from "src/utility/handleEndpointMiddleware";

dotenv.config();

const AUTHORIZATION = process.env.AUTHORIZATION as string;

// Create workers
const WORKERS = new Collection<number, Worker>();

const app = express();

app.use(
  express.urlencoded({
    extended: true,
  }),
);

app.use(express.json());

const RequestType = {
  IDENTIFY_SHARD: "IDENTIFY_SHARD",
} as const;

const bodySchema = z.object({
  type: z.enum(RequestType),
  shardId: z.number(),
});

app.all(
  "/*",
  handleEndpointMiddleware(async (request, response) => {
    if (!AUTHORIZATION || AUTHORIZATION !== request.headers.authorization) {
      throw new APIError(401, "INVALID_AUTHORIZATION_KEY", "Invalid authorization key.");
    }

    const data = az.with(bodySchema).parse(request.body);

    switch (data.type) {
      case "IDENTIFY_SHARD": {
        const workerId = Math.floor(data.shardId / 10);
        let worker = WORKERS.get(workerId);

        if (!worker) {
          worker = new Worker("./worker.ts", { workerData: { workerId } });

          WORKERS.set(workerId, worker);
        }

        /*
        oxlint-disable-next-line unicorn/require-post-message-target-origin -- If targetOrigin is meant to be the second argument, adding it doesn't seem to pass type checks for some reason because `Error: Argument of type 'string' is not assignable to parameter of type 'readonly Transferable[]'.`
        This occurs when I use `process.env.SHARD_BASE_URL!`. 
        */
        worker.postMessage(data);

        return response.status(200).send();
      }
      default: {
        throw data.type satisfies never;
      }
    }
  }),
);

export default app;
