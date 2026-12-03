import axios from "axios";
import { createGatewayManager, GatewayIntents, logger } from "discordeno";

import gatewayRestManager from "src/server/gateway/restManager";

const gatewayManager = createGatewayManager({
  token: process.env.DISCORD_TOKEN!,
  intents: GatewayIntents.Guilds | GatewayIntents.GuildMessages,
  shardsPerWorker: 500,
  totalWorkers: 10,
  connection: await gatewayRestManager.getSessionInfo(),
});

gatewayManager.tellWorkerToIdentify = async (workerId, shardId) => {
  const url = process.env[`SERVER_URL_${workerId}`];
  if (!url)
    return logger.error(
      `No server URL found for server #${workerId}. Unable to start Shard #${shardId}`,
    );
  try {
    await axios.post(
      url,
      { type: "IDENTIFY_SHARD", shardId },
      {
        headers: {
          authorization: process.env.AUTHORIZATION!,
        },
      },
    );
  } catch (error) {
    logger.error(error);
  }
};

void gatewayManager.spawnShards();

export default gatewayManager;
