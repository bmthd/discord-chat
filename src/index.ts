import { Chat } from "chat";
import { createDiscordAdapter } from "@chat-adapter/discord";
import { createMemoryState } from "@chat-adapter/state-memory";

interface Env {
  DISCORD_PUBLIC_KEY: string;
  DISCORD_APPLICATION_ID: string;
  DISCORD_BOT_TOKEN: string;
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
    // Phase 2: AI プロバイダー呼び出しに置き換える
    await event.channel.post("Hello! AI responses coming soon.");
  });

  return bot;
}

