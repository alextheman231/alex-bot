import type { CreateApplicationCommand } from "discordeno";

import type { Interaction } from "src/clients/bot/types";

export type Command = CreateApplicationCommand & {
  execute(interaction: Interaction, args: Record<string, any>): Promise<unknown>;
};
