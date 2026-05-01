// Stub for discord.js - Gateway features are never used in webhook-only mode.
// @chat-adapter/discord imports these at module level, but only calls them
// inside startGatewayListener() which we never invoke.

export class Client {
  on() { return this; }
  login() { return Promise.resolve(""); }
  destroy() {}
}

export const Events = {
  ClientReady: "ready",
  Error: "error",
  MessageCreate: "messageCreate",
  MessageReactionAdd: "messageReactionAdd",
  MessageReactionRemove: "messageReactionRemove",
};

export const GatewayIntentBits = {
  Guilds: 1,
  GuildMessages: 512,
  MessageContent: 32768,
  DirectMessages: 4096,
  GuildMessageReactions: 1024,
  DirectMessageReactions: 8192,
};

export const Partials = {
  Channel: "CHANNEL",
  Message: "MESSAGE",
  Reaction: "REACTION",
};
