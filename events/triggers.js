// Imports
require( 'dotenv' ).config();
const { Events } = require('discord.js');

// Fire when bot is live
module.exports = {
	name: Events.ClientReady,
	once: true,
	async execute(client) {
		// console.log(`Listening for New Messages...`);

		// Listen for messages
		client.on( Events.MessageCreate, async ( message ) => {

			// Stop if not in a guild
			if ( !message.guild ) {
				return;
			}

			// Trigger for when people say rivals bot
			if ( message.content.toLowerCase().includes( 'rivals bot' ) ) {

				// Emojis
				const emojis = [ '😄', '👀', '👊', '🤔', '💪', '🙂', '👋', '☝️', '👍' ];

				// Get a random one
				const randomEmoji = emojis[ ( Math.floor( Math.random() * emojis.length ) ) ];

				// React
				return message.react( randomEmoji );

			// Trigger for sharing resource link
			} else if ( message.content.toLowerCase().includes( 'resource' ) && 
						message.content.toLowerCase().includes( 'server' ) &&
						message.content.toLowerCase().includes( 'link' ) ) {

				// React
				return message.reply( process.env.RESOURCE_SERVER_LINK );
			}
			return;
		});
	},
};