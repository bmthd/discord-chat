import { Chat } from "chat";
import { createDiscordAdapter } from "@chat-adapter/discord";
import { createMemoryState } from "@chat-adapter/state-memory";
import { chat, type StreamChunk } from "@tanstack/ai";
import { createGeminiChat, type GeminiTextModel } from "@tanstack/ai-gemini";

interface Env {
  DISCORD_PUBLIC_KEY: string;
  DISCORD_APPLICATION_ID: string;
  DISCORD_BOT_TOKEN: string;
  AI_API_KEY: string;
  AI_PROVIDER?: string; // "anthropic" (default) | 将来の拡張用
  AI_MODEL?: string;    // デフォルト: "claude-3-5-haiku-20241022"
}

export default {
  fetch: (request, env, context) =>
    getBot(env).webhooks.discord(request, { waitUntil: context.waitUntil.bind(context) }),
} satisfies ExportedHandler<Env>;

let bot: Chat | null = null;

function getBot(env: Env): Chat {
  if (bot) return bot;

  const discord = createDiscordAdapter({
    publicKey: env.DISCORD_PUBLIC_KEY,
    applicationId: env.DISCORD_APPLICATION_ID,
    botToken: env.DISCORD_BOT_TOKEN,
  });

  bot = new Chat({
    userName: "discord-chat",
    adapters: { discord },
    state: createMemoryState(),
  });

  bot.onSlashCommand("/chat", async (event) => {
    const model = (env.AI_MODEL ?? "gemini-2.0-flash") as GeminiTextModel;
    const adapter = createGeminiChat(model, env.AI_API_KEY);
    const stream = chat({
      adapter,
      messages: [{ role: "user", content: event.text }],
    });
    await event.channel.post(toTextStream(stream));
  });

  return bot;
}

async function* toTextStream(stream: AsyncIterable<StreamChunk>) {
  for await (const chunk of stream) {
    if (chunk.type === "TEXT_MESSAGE_CONTENT" && typeof chunk.delta === "string") {
      yield chunk.delta;
    }
  }
}
