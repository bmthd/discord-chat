const APPLICATION_ID = process.env.DISCORD_APPLICATION_ID;
const BOT_TOKEN = process.env.DISCORD_BOT_TOKEN;

if (!APPLICATION_ID || !BOT_TOKEN) {
  console.error(
    "Required env vars: DISCORD_APPLICATION_ID, DISCORD_BOT_TOKEN"
  );
  process.exit(1);
}

const commands = [
  {
    name: "chat",
    description: "Chat with the AI assistant",
    options: [
      {
        name: "message",
        description: "Your message to the AI",
        type: 3, // STRING
        required: true,
      },
    ],
  },
];

async function registerCommands() {
  // Use guild-scoped URL for instant propagation during development:
  // `https://discord.com/api/v10/applications/${APPLICATION_ID}/guilds/${GUILD_ID}/commands`
  const url = `https://discord.com/api/v10/applications/${APPLICATION_ID}/commands`;

  const response = await fetch(url, {
    method: "PUT",
    headers: {
      Authorization: `Bot ${BOT_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commands),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Failed to register commands: ${response.status} ${text}`);
  }

  const registered = await response.json();
  console.log("Registered commands:", JSON.stringify(registered, null, 2));
}

registerCommands().catch((err) => {
  console.error(err);
  process.exit(1);
});
