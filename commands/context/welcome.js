// Imports
const { ContextMenuCommandBuilder, ApplicationCommandType, PermissionFlagsBits } = require('discord.js');
const welcome = require("../../welcome.js");

// Name
const commandName = 'Welcome';

// Export as a module for other files to require()
module.exports = {
  data: new ContextMenuCommandBuilder()
    .setName(commandName)
    .setType(ApplicationCommandType.User),
    // .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
    // .setDMPermission(false),
  async execute(interaction, client) {
    try {

      // Get the params
      const user = interaction.targetUser;

      // Get the channel
      const channel = interaction.channel;

      // Randomly choose a faction
      const faction = Math.random() >= 0.5 ? 'N' : 'G';
      
      // Send the welcome message
      welcome( user, faction, channel );
      return await interaction.reply({ content: 'Informing a commander now...', ephemeral: true }).then(msg => setTimeout(() => msg.delete(), 3000));
    } catch (e) {
      return console.error(e);
    }
  }
};
