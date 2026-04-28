export interface Env {
  DISCORD_PUBLIC_KEY: string;
  DISCORD_APPLICATION_ID: string;
  // Phase 2 additions:
  // SYSTEM_PROMPT: string;
  // API_KEY: string;
  // AI_PROVIDER: string;
}

export interface DiscordInteractionOption {
  name: string;
  value: string | number | boolean;
}

export interface DiscordInteractionData {
  name: string;
  options?: DiscordInteractionOption[];
}

export interface DiscordInteraction {
  type: InteractionType;
  id: string;
  token: string;
  data?: DiscordInteractionData;
}

export const enum InteractionType {
  Ping = 1,
  ApplicationCommand = 2,
}

export const enum InteractionResponseType {
  Pong = 1,
  ChannelMessageWithSource = 4,
}
