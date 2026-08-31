// Imports
const { SlashCommandBuilder, PermissionFlagsBits, userMention } = require('discord.js');
const { MESSAGE_FOOTER } = require("../../utility.js");
const getFlags = require("../../data/public-flags.js");

// Name
const commandName = 'public_flags';

// Command
module.exports = {
  data: new SlashCommandBuilder()
    .setName(`${commandName}`)
    .setDescription(`Get any user's public flags (admin only)`)
    .addUserOption(option =>
      option.setName('member')
        .setDescription('Specify a guild member')
        .setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
    .setDMPermission(false),
  async execute(interaction) {
    try {
      // Get the member
      const member = interaction.options.getUser('member');
      console.log(member);

      // Get the user id
      var _userID = member.id;

      // Get their nickname
      const name = member.displayName ?? member.username;

      // Get avatar
      const avatar = member.avatarURL();

      // Get their flags
      const publicFlags = member.flags;
      const flags = getFlags(publicFlags);

      // Store flags here
      var flagsFound = Array();

      // Iterate
      flags.forEach((f) => {
        var item = '**' + f[0] + '** - ' + f[2] + ': ' + f[3];
        flagsFound.push(item);
      });

      // Message
      var msg = '';
      if (flagsFound.length > 0) {
        msg = flagsFound.join('\n\n');
      } else {
        msg = 'None.';
      }

      // The embed
      const embed = {
        color: (Math.random() * 0xffffff) | 0,
        title: `${name} has the following publicFlags:`,
        description: `${msg}\n\n**User ID:** ${_userID}\n** **`,
        thumbnail: {
          url: avatar,
        },
        timestamp: new Date().toISOString(),
        footer: MESSAGE_FOOTER
      };

      // Reply with what we looked up
      return await interaction.reply({ embeds: [embed] });
    } catch (e) {
      await interaction.reply(`:x: Failed to fetch public flags!`);
      return console.error(e);
    }
  }
};