// Require necessary files
require( 'dotenv' ).config();
// const keep_alive = require("./keep-alive.js");
// require("./deploy-commands.js"); // Only run once when re-deploying, comment out and restart afterwards
const fs = require('node:fs');
const path = require('node:path');
const { Client, Collection, ActivityType, GatewayIntentBits, Partials } = require('discord.js');

// New client instance with specified intents
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildPresences,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.MessageContent
  ],
  partials: [
    Partials.Channel,
    Partials.Message
  ]
});

// Read slash commands
client.commands = new Collection();
const foldersPath = path.join(__dirname, 'commands');
const commandFolders = fs.readdirSync(foldersPath);

for (const folder of commandFolders) {
  const commandsPath = path.join(foldersPath, folder);
  const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
  for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const command = require(filePath);
    if ('data' in command && 'execute' in command) {
      client.commands.set(command.data.name, command);
    } else {
      console.log(`[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`);
    }
  }
}

// Read events
const eventsPath = path.join(__dirname, 'events');
const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

for (const file of eventFiles) {
  const filePath = path.join(eventsPath, file);
  const event = require(filePath);
  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args));
  } else {
    client.on(event.name, (...args) => event.execute(...args));
  }
}

// Acitivity and Presence
client.on("ready", () => {

  // Activity
  // const playingGame = {
  //   type: ActivityType.Playing,
  //   name: 'C&C Rivals'
  // };
  // const streaming = {
  //   type: ActivityType.Streaming,
  //   name: 'C&C Rivals',
  //   url: 'https://youtube.com/xxx' // Must be Youtube or Twitch URL
  // };
  const customActivity = {
    type: ActivityType.Custom,
    name: 'C&C Rivals Resources',
    state: 'Game Resources'
  };

  // Presence
  client.user.setPresence({
    activities: [customActivity],
    status: 'online'
  });

  // Log what servers the bot is in
  // console.log( 'The C&C Rivals bot is in the following servers:' );
  // console.log( client.guilds.cache.map( guild => `${guild.id} (${guild.name})` ) );
});

// Log the bot into Discord
client.login(process.env.TOKEN);