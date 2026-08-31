// Imports
require( 'dotenv' ).config();
const { Events } = require('discord.js');
const { MESSAGE_COLOR } = require('../utility.js');

// Fire when bot is live
module.exports = {
	name: Events.ClientReady,
	once: true,
	async execute(client) {
		// console.log(`Listening for Direct Messages...`);

		// Listen for messages
		client.on( Events.MessageCreate, async ( message ) => {

			// Aristocles only
			const ariOnly = true;

			// Make sure there is no guild, and it's not from a bot
			if ( !message.guild && !message.author.bot ) {

				// The embed
				const embed = {
					color: MESSAGE_COLOR,
					author: {
						name: `${message.author.globalName} (${message.author.username})`,
						icon_url: message.author.displayAvatarURL(),
					},
					title: `Direct Message:`,
					description: `${message.content}\n\n** **`,
					thumbnail: {
					  	url: message.author.displayAvatarURL(),
					},
					footer: {
						text: message.channelId,
					}
				};

				// Send the message
				const channel = client.channels.cache.get( process.env.BOT_DMS_CHANNEL_ID );
				channel.send( { embeds: [embed] } );

				// Now get the attachments
				var attachments = message.attachments;
				if ( attachments ) {

					// Send the attachments
					attachments = Array.from( attachments );

					// Iter the users
					attachments.forEach( function ( att ) {

						// Check if they mentioned the bot
						const attachment = att[1];
						channel.send( attachment.url );
					} );
				} 

			// And if in guild, then listen for replies from me
			} else if ( ( ( ariOnly && message.author.id == process.env.ARISTOCLES_USER_ID ) || !ariOnly ) && message.mentions.repliedUser && message.mentions.repliedUser.id == process.env.CLIENT_ID ) {
				try {

					// Get the replied message
					const rMsgId = message.reference.messageId;
					await message.channel.messages.fetch( rMsgId )
						.then( rMsg => {

							// Get the replied message info
							rMsg.embeds.forEach( ( embed ) => {

								// Check if the title matches
								if ( embed.title == `Direct Message:` ) {

									// Get the channel id to send a message back
									const rChannelId = embed.footer.text;

									// Now send the message back
									const rChannel = client.channels.cache.get( rChannelId );
									if ( rChannel ) {
										rChannel.send( message.content );

										// Now get the attachments
										var attachments = message.attachments;
										if ( attachments ) {

											// Send the attachments
											attachments = Array.from( attachments );

											// Iter the users
											attachments.forEach( function ( att ) {

												// Check if they mentioned the bot
												const attachment = att[1];
												rChannel.send( attachment.url );
											} );
										} 
									}
									
								}
							} );
						} )
						.catch( console.error);

				} catch ( error ) {
					console.error( error );
				}
			}
			return;
		});
	},
};