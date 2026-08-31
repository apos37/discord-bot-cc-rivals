// Imports
const { ContextMenuCommandBuilder, ApplicationCommandType } = require('discord.js');
const { MESSAGE_FOOTER, MESSAGE_COLOR } = require("../../utility.js");

// Name
const commandName = 'Avatar';

// Single command
module.exports = {
  data: new ContextMenuCommandBuilder()
    .setName(commandName)
    .setType(ApplicationCommandType.User),
  async execute(interaction, client) {
    try {
      // Get the keyword
      const member = interaction.targetUser;

      // The embed
      const embed = {
        color: MESSAGE_COLOR,
        title: `*${member.displayName}*`,
        image: {
          url: member.displayAvatarURL({ size: 2048, dynamic: true }),
        },
        footer: MESSAGE_FOOTER,
      };

      // Reply with what we looked up
      return await interaction.reply({ embeds: [embed] });
    } catch (e) {
      await interaction.reply(`:x: Failed to fetch ${commandName}!`);
      return console.error(e);
    }
  }
};