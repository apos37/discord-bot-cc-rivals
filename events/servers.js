// Imports
const { Events } = require('discord.js');
const sendServerUpdate = require("../server-updates.js");

// Fire when bot is live
module.exports = {
  name: Events.ClientReady,
  once: true,
  execute(client) {
    // console.log(`Listening for Server Updates...`);

    // Listen for joining servers
    client.on(Events.GuildCreate, (guild) => {
      const servers = client.guilds.cache.map( guild => guild.name );
      sendServerUpdate( guild, 'add', servers );
      return;
    });

    // Listen for leaving servers
    client.on(Events.GuildDelete, (guild) => {
      const servers = client.guilds.cache.map( guild => guild.name );
      sendServerUpdate( guild, 'remove', servers );
      return;
    });
  },
};