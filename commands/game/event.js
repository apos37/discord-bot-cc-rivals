// Imports
const { SlashCommandBuilder } = require('@discordjs/builders');
const { MESSAGE_FOOTER, MESSAGE_COLOR, titleCase, sortObjByName } = require("../../utility.js");
const arrayData = require("../../data/events.js");

// Name
const commandName = 'event';

// Export as a module for other files to require()
module.exports = {
  data: new SlashCommandBuilder()
    .setName(commandName)
    .setDescription(`Display a Rivals ${commandName}`)
    .addStringOption(option =>
      option.setName('name')
        .setDescription(`Specify a ${commandName} name (full or partial). Leave blank for random.`)
        .setRequired(false)),
  async execute(interaction) {
    try {
		// Get the keyword
		const keyword = interaction.options.getString('name');
		
		// Until we add translations
		var language = 'en';

		// Set the vars that might need to be translated later
		var _i = 0;
		var title = '';

		// Choice
		if ( keyword && language == 'en' ) {

			// Iter the array directly
			for ( let _j = 0; _j < arrayData.length; _j++ ) {

				// Search the array data directly
				if ( arrayData[_j].name.toLowerCase().includes( keyword.toLowerCase() ) ) {
					_i = _j;
					title = arrayData[_j].name;
					break;
				}
			}

		// Random
		} else {

			// Get a random index
			const randomIndex = Math.floor( Math.random() * arrayData.length );

			// Get the title
			_i = randomIndex;
			title = arrayData[randomIndex].name;
		}

		// Error not found
		if ( title == '' ) {

			// Store the array data here
			let arrayString = [];

			// Sort the array
			arrayData.sort( sortObjByName );

			// Iter the array data
			for ( let _j = 0; _j < arrayData.length; _j++ ) {
				arrayString.push( arrayData[_j].name );
			}

			// Reply with names
			return await interaction.reply({
			content: ':x: `' + titleCase( commandName ) + ' Not Found` use one of the following ' + commandName + ' names:\n\n' +
				arrayString.join('\n'), ephemeral: true
			});
		}

		// The embed
		const embed = {
			color: MESSAGE_COLOR,
			title: title,
			url: 'https://cnc.fandom.com/wiki/Rivals_events',
			author: {
				name: 'Event Information',
				icon_url: 'https://i.imgur.com/6HklAMb.png',
			},
			description: `Type of Game Play: **${arrayData[_i].type}**\n\nMaps: **${arrayData[_i].maps}**\n\nUnit Level Cap: **${arrayData[_i].cap}**\nNumber of Battles: **${arrayData[_i].battles}**\nRetry Cost: **${arrayData[_i].retry}**\nBonus Reward for Retrying: **${arrayData[_i].bonus}**\nDuration: **${arrayData[_i].duration}**`,
			image: {
				url: arrayData[_i].image,
			},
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
