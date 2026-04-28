import { InteractionType } from "../types";
import type { DiscordInteraction, Env } from "../types";
import { handlePing } from "./ping";
import { handleChat } from "./chat";

export function routeInteraction(
  interaction: DiscordInteraction,
  env: Env
): Response {
  switch (interaction.type) {
    case InteractionType.Ping:
      return handlePing();

    case InteractionType.ApplicationCommand: {
      const commandName = interaction.data?.name;
      switch (commandName) {
        case "chat":
          return handleChat(interaction, env);
        default:
          return new Response("Unknown command", { status: 400 });
      }
    }

    default:
      return new Response("Unknown interaction type", { status: 400 });
  }
}
