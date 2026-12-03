import { createRestManager } from "discordeno";

const gatewayRestManager = createRestManager({
  token: process.env.DISCORD_TOKEN!,
  proxy: {
    baseUrl: process.env.REST_BASE_URL!,
    authorization: process.env.AUTHORIZATION!,
  },
});

export default gatewayRestManager;
