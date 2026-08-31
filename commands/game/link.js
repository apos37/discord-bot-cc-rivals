// Imports
const { SlashCommandBuilder } = require('@discordjs/builders');
const { sortObjByName } = require("../../utility.js");
const arrayData = require("../../data/links.js");

// Name
const commandName = 'link';

// Export as a module for other files to require()
module.exports = {
  data: new SlashCommandBuilder()
    .setName(commandName)
    .setDescription(`Display a Rival-related ${commandName}`)
    .addStringOption(option =>
      option.setName('keyword')
        .setDescription(`Specify a keyword to search links`)
        .setRequired(true)),
  async execute(interaction) {
    try {
		// Get the keyword
		const keyword = interaction.options.getString('keyword');
		
		// Store the links here
		var links = [];

		// Iter the array directly
		for ( let _j = 0; _j < arrayData.length; _j++ ) {

			// Search the array data directly
			if ( arrayData[_j].name.toLowerCase().includes( keyword.toLowerCase() ) || 
				 arrayData[_j].desc.toLowerCase().includes( keyword.toLowerCase() ) || 
				 arrayData[_j].type.toLowerCase().includes( keyword.toLowerCase() ) ) {
				links.push( arrayData[_j] );
			}
		}

		// Error not found
		if ( links.length == 0 ) {
			return await interaction.reply({
				content: ':x: `No Results` Please try with a different keyword.', 
				ephemeral: true
			});
		}

		// Sort the links
		links.sort( sortObjByName );
		
		// Start the message
		var message = '';

		// If only one
		if ( links.length == 1 ) {

			// Add it
			var desc = '';
			if ( links[0].desc != '' ) {
				desc = `_${links[0].desc}_\n`;
			}

			// URL
			var url = links[0].url;
			if ( links[0].type != 'discord' ) {
				url = `<${url}>`;
			}

			// The message
			message = `_Found one link with the keyword \`${keyword}\`:_\n\n**${links[0].name}**\n${desc}Link Type: \`${links[0].type}\`\n${url}`;
			
		// Many
		} else {

			// Allowed amount
			const max = 10;
			var iterAmount = links.length;
			if ( iterAmount > max ) {
				iterAmount = max;
			}

			// Start the message
			message = `_Found ${links.length} links with the keyword \`${keyword}\`:_\n\n`;

			// Iter up to max amount of found links
			for ( let _f = 0; _f < iterAmount; _f++ ) {

				// Are we adding a description?
				var desc = '';
				if ( links[_f].desc != '' ) {
					desc = `\n${links[_f].desc}`;
				}

				// URL
				var url = links[_f].url;
				if ( links[_f].type != 'discord' ) {
					url = `<${url}>`;
				}

				// Add the link
				message += `**${links[_f].name}**${desc}\nLink Type: \`${links[_f].type}\`\n${url}\n\n`;
			}

			// End the message
			if ( links.length > max ) {
				message += `\n:x: \`Too many results\` _This search only allows 10 results. Please narrow your search if you want to see more._`;
			}
		}

		// Reply with what we looked up
		return await interaction.reply( message );

	// Nope
    } catch (e) {
      await interaction.reply(`:x: Failed to fetch ${commandName}!`);
      return console.error(e);
    }
  }
};
