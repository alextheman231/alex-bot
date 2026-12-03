import commands from "src/bot/commands";
import discordBot from "src/clients/bot";

void (async () => {
  // TODO: Dynamically determine the guild IDs so that the bot can be added to multiple guilds,
  await discordBot.rest.upsertGuildApplicationCommands(
    process.env.GUILD_ID!,
    Object.values(commands),
  );
  await discordBot.start();
})();
