import axios from "axios";
import { Collection, DiscordenoShard, logger } from "discordeno";
import dotenv from "dotenv";

import { parentPort, workerData } from "worker_threads";

import CodeError from "src/utility/CodeError";

dotenv.config();

if (!parentPort) {
  throw new CodeError("NULL_PARENT_PORT", "Parent port is null");
}

const shards = new Collection<number, DiscordenoShard>();

interface CreateShardData {
  shardId: number;
  compress: boolean;
  intents: number;
  properties: {
    os: string;
    browser: string;
    device: string;
  };
  token: string;
  totalShards: number;
  url: string;
  version: number;
}

function getUrlFromShardId(totalShards: number, shardId: number) {
  const urls = process.env.EVENT_HANDLER_URLS?.split(",") ?? [];
  const index = totalShards % shardId;

  return urls[index] ?? urls[0];
}

parentPort.on("message", async (data) => {
  try {
    switch (data.type) {
      // Identify A Shard
      case "IDENTIFY_SHARD": {
        logger.info(
          `[Sharding Worker #${workerData.workerId}] identifying ${
            shards.has(data.shardId) ? "existing" : "new"
          } shard (${data.shardId})`,
        );

        const shard = shards.get(data.shardId) ?? createShard(data);

        shards.set(shard.id, shard);

        await shard.identify();
        break;
      }
      default:
        logger.error(
          `[Sharding Worker #${
            workerData.workerId
          }] Unknown request received. ${JSON.stringify(data)}`,
        );
    }
  } catch (error: any) {
    console.error(error);
  }
});

console.info(`[Sharding Worker #${workerData.workerId}] Sharding Worker Started.`);

function createShard(data: CreateShardData) {
  const shard = new DiscordenoShard({
    id: data.shardId,
    connection: {
      transportCompression: null,
      compress: data.compress,
      intents: data.intents,
      properties: data.properties,
      token: data.token,
      totalShards: data.totalShards,
      url: data.url,
      version: data.version,
    },
    events: {
      async message(shard, payload) {
        try {
          await axios.post(
            getUrlFromShardId(data.totalShards, shard.id),
            { payload, shardId: shard.id },
            {
              headers: {
                authorization: process.env.AUTHORIZATION!,
              },
            },
          );
        } catch (error) {
          logger.error(error);
        }
      },
    },
  });

  shard.forwardToBot = function (packet) {
    this.events.message?.(this, packet);
  };

  return shard;
}
