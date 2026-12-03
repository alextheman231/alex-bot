import axios from "axios";
import { createBot } from "discordeno";
import dotenv from "dotenv";

import events from "src/events";

dotenv.config();

const discordBot = createBot({
  token: process.env.DISCORD_TOKEN!,
  rest: {
    proxy: {
      baseUrl: process.env.REST_BASE_URL!,
      authorization: process.env.AUTHORIZATION!,
    },
  },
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
});

discordBot.events = events;

discordBot.gateway.requestMembers = async (guildId, options) => {
  return await axios.post(
    process.env.GATEWAY_MANAGER_BASE_URL!,
    { type: "REQUEST_MEMBERS", guildId, options },
    {
      headers: {
        Authorization: process.env.AUTHORIZATION,
      },
    },
  );
};

export default discordBot;
