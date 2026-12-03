import type discordBot from "src/clients/bot";

export type User = typeof discordBot.transformers.$inferredTypes.user;
export type Interaction = typeof discordBot.transformers.$inferredTypes.interaction;
export type InteractionCreate = typeof discordBot.events.interactionCreate;
export type Ready = typeof discordBot.events.ready;
