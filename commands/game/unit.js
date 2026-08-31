// Imports
const { SlashCommandBuilder } = require('@discordjs/builders');
const { MESSAGE_FOOTER, NOD_COLOR, GDI_COLOR, getUnitTranslations, titleCase, sortObjByName } = require("../../utility.js");
const arrayData = require("../../data/units.js");
const languages = require("../../data/languages.js");

// Name
const commandName = 'unit';

// Export as a module for other files to require()
module.exports = {
  data: new SlashCommandBuilder()
    .setName(commandName)
    .setDescription(`Display a Rivals ${commandName}`)
    .addStringOption(option =>
      option.setName('name')
        .setDescription(`Specify a ${commandName} name (full or partial). Leave blank for random.`)
        .setRequired(false))
    .addStringOption(option =>
      option.setName('language')
        .setDescription('Language. Leave blank for English.')
        .setRequired(false)
        .addChoices(
          { name: 'English', value: 'en' },
          { name: 'Dutch', value: 'nl' },
          { name: 'French', value: 'fr' },
          { name: 'German', value: 'de' },
		  { name: 'Norwegian', value: 'no' },
		  // { name: 'Portuguese', value: 'pt' },
          { name: 'Russian', value: 'ru' },
		  { name: 'Spanish', value: 'es' },		  
          { name: 'Turkish', value: 'tr' },
        )),
  async execute(interaction) {
    try {
		// Get the keyword
		const keyword = interaction.options.getString('name');
		var language = interaction.options.getString('language');
			if ( !language ) {
				language = 'en';
			}

		// Set the vars
		var _i = 0;
		var faction = '';
		var title = '';
		var langArray = [];

      	// If we are not searching english
		if ( keyword && language != 'en' ) {

			// Get the translations
			langArray = getUnitTranslations( language );
			
			// Check if the language array exists
			if ( langArray.length > 0 ) {

				// Found
				var found = false;

				// Iter the language array
				for ( let _l = 0; _l < langArray.length; _l++ ) {

					// Let's check if the keywork is included in the map name
					if ( langArray[_l].name.toLowerCase().includes( keyword.toLowerCase() ) ) {

						// Get the english name
						var englishName = langArray[_l].english;

						// Iter the array Data
						for (let _j = 0; _j < arrayData.length; _j++) {

							// Search the array data directly
							if ( arrayData[_j].name == englishName ) {
								_i = _j;
								title = langArray[_l].name + ' (' + englishName + ')';
								faction = arrayData[_j].faction;
								found = true;
								break;
							}
						}
					}

					// Stop if found
					if ( found ) {
						break;
					}
				}
			}

		// English
		} else if ( keyword && language == 'en' ) {

			// Iter the array directly
			for ( let _j = 0; _j < arrayData.length; _j++ ) {

				// Search the array data directly
				if ( arrayData[_j].name.toLowerCase().includes( keyword.toLowerCase() ) ) {
					_i = _j;
					title = arrayData[_j].name;
					faction = arrayData[_j].faction;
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
			faction = arrayData[randomIndex].faction;
		}

		// Error not found
		if ( title == '' ) {

			// Store the array data here
			let arrayString = [];

			// Switch map list if another language
			if ( keyword && language != 'en' && langArray.length > 0 ) {

				// Sort the array
				langArray.sort( sortObjByName );

				// Iter the array data
				for ( let _j = 0; _j < langArray.length; _j++ ) {
					arrayString.push( langArray[_j].name );
				}
				
			// Or English
			} else {

				// Sort the array
				arrayData.sort( sortObjByName );

				// Iter the array data
				for ( let _j = 0; _j < arrayData.length; _j++ ) {
					arrayString.push( arrayData[_j].name );
				}
			}

			// Reply with names
			return await interaction.reply({
			content: ':x: `' + titleCase( commandName ) + ' Not Found` use one of the following ' + commandName + ' names:\n\n' +
				arrayString.join('\n'), ephemeral: true
			});
		}

		// Color
		var color;
		if (faction == 'N') {
			color = NOD_COLOR;
		} else {
			color = GDI_COLOR;
		}

		// Add language for reference
		var langName = '';
		if ( language != 'en' ) {
			languages.forEach( function( lang ) {
				if ( lang.code == language ) {
					langName = `_Language: ${lang.english}_`;
				}
			});
		}

		// The embed
		const embed = {
			color: color,
			// title: `Rivals Unit`,
			description: `## ${title}\n${langName}`,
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
