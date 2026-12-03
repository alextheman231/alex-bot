import { createRestManager } from "discordeno";

const appRestManager = createRestManager({
  token: process.env.DISCORD_TOKEN!,
});

export default appRestManager;
