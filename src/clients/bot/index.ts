import { createBot } from "discordeno";
import dotenv from "dotenv";

import events from "src/events";

dotenv.config();

const discordBot = createBot({
  token: process.env.DISCORD_TOKEN!,
  desiredProperties: {
    user: {
      id: true,
      username: true,
      globalName: true,
    },
    interaction: {
      id: true,
      data: true,
      type: true,
      token: true,
      channelId: true,
    },
  },
  events: {
    ready: ({ shardId, user }) => {
      console.info(`Shard ${shardId} ready, user ID: ${user.id}`);
    },
  },
});

discordBot.events = events;

export default discordBot;
