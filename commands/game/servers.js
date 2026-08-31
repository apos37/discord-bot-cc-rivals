// Imports
const { SlashCommandBuilder } = require('@discordjs/builders');
const { MESSAGE_FOOTER, MESSAGE_COLOR, titleCase, sortObjByName } = require("../../utility.js");
const { servers } = require("../../data/servers.js");

// Name
const commandName = 'servers';

// List command
module.exports = {
	data: new SlashCommandBuilder()
		.setName(`${commandName}`)
		.setDescription(`Count the number of Discord server links we have in our database.`),
	async execute(interaction) {
		try {
			servers( 'count', {}, async function( result ) {
				if ( result == 'No results found' ) {
					return await interaction.reply({
						content: `No servers found.`,
						ephemeral: true
					});
				} else if ( result.startsWith( 'Error:' ) ) {
					return await interaction.reply({
						content: `Oops! Something went wrong with your search. Please contact Aristocles (aka Gandhi) on the C&C Rivals Resources server so he can fix the issue.`,
						ephemeral: true
					});
				}

				// The count
				const serverCount = result;

				// The embed
				const embed = {
					color: MESSAGE_COLOR,
					description: `### There are ${serverCount} Discord server invites in my database. :scream:`,
					footer: MESSAGE_FOOTER,
				};

				// Reply with what we looked up
				return await interaction.reply({ embeds: [embed] });
			} );

		// Failure
		} catch (e) {
			await interaction.reply(`:x: Failed to fetch ${commandName}!`);
			return console.error(e);
		}
	}
};