// Imports
const { SlashCommandBuilder } = require('@discordjs/builders');
const { MESSAGE_FOOTER, MESSAGE_COLOR } = require("../../utility.js");

// Name
const commandName = 'top50';

// Single command
module.exports = {
	data: new SlashCommandBuilder()
		.setName(commandName)
		.setDescription(`Retrieve the top 50 decks used by top players`),
	async execute(interaction) {
		try {

			// Get the top 50 channel
			const client = interaction.client;
			var channel = client.channels.cache.get( process.env.TOP50_CHANNEL_ID );

			// Store the link here
			var url = '';
			var timestamp = '';

			// Try to fetch it
			try {

				// Fetch the last 2 messages
				await channel.messages.fetch( { limit: 2 } ).then( messages => {

					// Get the last message (which is skipping the bot)
					const lastMessage = messages.last();
					// console.log( lastMessage );
					
					// Get the content
					const content = lastMessage.content;

					// Extract the link
					url = content.match(/https?:\/\/[^\s]+/)[0];

					// And lastly, get the timestamp
					timestamp = lastMessage.createdTimestamp;
				})
				.catch( console.error );
			} catch ( error ) {
				console.log( error );
			}

			// Validate
			var msg = '';
			if ( url != '' ) {
				timestamp = `<t:${Math.round(timestamp / 1000)}>`;
				msg = `_Courtesy of Bart_\n\nLast Updated:\n${timestamp}\n\n<${url}>`;
			} else {
				msg = `Uh oh! I couldn't find it. :(`;
			}

			// The embed
			const embed = {
				color: MESSAGE_COLOR,
				title: `Top 50 Decks Used by Rivals Top Players`,
				description: msg,
				// image: {
				// 	url: 'image.png',
				// },
				footer: MESSAGE_FOOTER,
			};

			// Reply with what we looked up
			return await interaction.reply({ embeds: [embed] });

		// Nope
		} catch (e) {
			await interaction.reply(`:x: Failed to fetch ${commandName}!`);
			return console.error(e);
		}
	}
};