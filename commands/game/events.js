// Imports
const { SlashCommandBuilder } = require('@discordjs/builders');
const { MESSAGE_FOOTER, MESSAGE_COLOR, titleCase, sortObjByName } = require("../../utility.js");
const arrayData = require("../../data/events.js");

// Name
const commandName = 'events';

// List command
module.exports = {
	data: new SlashCommandBuilder()
		.setName(`${commandName}`)
		.setDescription(`Display a list of Rivals ${commandName}`),
	async execute(interaction) {
		try {

			// Store the names here
			var arrayString = [];

			// Sort the array
			arrayData.sort( sortObjByName );

			// Iter the array directly
			for ( let _j = 0; _j < arrayData.length; _j++ ) {
				arrayString.push( arrayData[_j].name );
			}

			// The embed
			const embed = {
				color: MESSAGE_COLOR,
				author: {
					name: `C&C Rivals ${titleCase(commandName)}`,
					icon_url: 'https://i.imgur.com/6HklAMb.png',
				},
				description: arrayString.join('\n'),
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