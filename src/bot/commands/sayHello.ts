import type { Command } from "src/utility/Command";

import { ApplicationCommandTypes } from "discordeno";

const sayHello: Command = {
  name: "say-hello",
  description: "Says hello",
  type: ApplicationCommandTypes.ChatInput,
  execute: async (interaction) => {
    await interaction.respond({ content: "Hello." });
  },
};

export default sayHello;
