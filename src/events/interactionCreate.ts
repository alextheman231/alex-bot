import type { InteractionCreate } from "src/clients/bot/types";

import { kebabToCamel } from "@alextheman/utility";
import { commandOptionsParser, InteractionTypes } from "discordeno";

import commands from "src/bot/commands";

// oxlint-disable-next-line func-style -- We need to declare it this way to make use of the type annotation.
const interactionCreate: InteractionCreate = async (interaction) => {
  if (interaction.type === InteractionTypes.ApplicationCommand) {
    if (!interaction.data) {
      return;
    }

    const command = commands[kebabToCamel(interaction.data.name)];

    await command.execute(interaction, commandOptionsParser(interaction));
  }
};

export default interactionCreate;
