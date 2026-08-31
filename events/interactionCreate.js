const { Events } = require('discord.js');
const log = require("../logger.js");

module.exports = {
	name: Events.InteractionCreate,
	async execute(interaction, client) {
		// Text input commands
		if (interaction.isChatInputCommand()) {
			const command = interaction.client.commands.get(interaction.commandName);
	
			if (!command) {
				console.error(`No command matching ${interaction.commandName} was found.`);
				return;
			}
	
			try {
				var subCommand = '';
				if ( interaction.commandName == 'server' || interaction.commandName == 'setup' ) {
					subCommand = ' ' + interaction.options.getSubcommand();
				}
				console.log( `C&C Rivals Bot Slash Command Used: /${interaction.commandName}${subCommand}` );
				await command.execute(interaction);
				log(interaction);
			} catch (error) {
				console.error(`Error executing ${interaction.commandName}`);
				console.error(error);
			}

		// User Context Menu Command
		} else if (interaction.isContextMenuCommand()) {
			const command = interaction.client.commands.get(interaction.commandName);
	
			if (!command) {
				console.error(`No command matching ${interaction.commandName} was found.`);
				return;
			}
	
			try {
				console.log( `C&C Rivals Bot Context Menu Command Used: ${interaction.commandName}` );
				await command.execute(interaction);
			} catch (error) {
				console.error(`Error executing ${interaction.commandName}`);
				console.error(error);
			}
  
		// Buttons
		} else if (interaction.isButton()) {
			  // respond to the button
  
	  	// Select menus
		} else if (interaction.isStringSelectMenu()) {
			// respond to the select menu
		}
	},
};