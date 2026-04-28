import { InteractionResponseType } from "../types";
import type { DiscordInteraction, Env } from "../types";

export function handleChat(
  _interaction: DiscordInteraction,
  _env: Env
): Response {
  // Phase 2: replace with AI provider call using _env.API_KEY, _env.AI_PROVIDER, _env.SYSTEM_PROMPT
  return Response.json({
    type: InteractionResponseType.ChannelMessageWithSource,
    data: {
      content: "Hello! AI responses coming soon.",
    },
  });
}
