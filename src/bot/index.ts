import commands from "src/bot/commands";
import discordBot from "src/clients/bot";
import loadEnvironment from "src/utility/loadEnvironment";

void (async () => {
  const ENV = loadEnvironment();

  switch (ENV) {
    case "test": {
      // I don't expect there to be any automated tests for the Discord bot itself, so do nothing for now.
      break;
    }
    case "development": {
      const guildIds = process.env.GUILD_IDS!.split(",");
      for (const guildId of guildIds) {
        await discordBot.rest.upsertGuildApplicationCommands(guildId, Object.values(commands));
      }
      break;
    }
    case "production": {
      await discordBot.rest.upsertGlobalApplicationCommands(Object.values(commands));
      break;
    }
    default: {
      throw ENV satisfies never;
    }
  }

  await discordBot.start();
})();
