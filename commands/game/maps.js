// Imports
const { SlashCommandBuilder } = require('@discordjs/builders');
const { MESSAGE_FOOTER, MESSAGE_COLOR, getMapTranslations, titleCase, sortObjByName } = require("../../utility.js");
const arrayData = require("../../data/maps.js");

// Name
const commandName = 'maps';

// List command
module.exports = {
  data: new SlashCommandBuilder()
    .setName(`${commandName}`)
    .setDescription(`Display a list of Rivals ${commandName}`)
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
          { name: 'Portuguese', value: 'pt' },
          { name: 'Russian', value: 'ru' },
          { name: 'Spanish', value: 'es' },
          { name: 'Turkish', value: 'tr' },
        )),
  async execute(interaction) {
    try {

      // Get the language
      var language = interaction.options.getString('language');
			if ( !language ) {
				language = 'en';
			}

      // Store the names here
      let arrayString = [];
      var langArray = [];

      // If we are not searching english
			if ( language != 'en' ) {

				// Get the translations
				langArray = getMapTranslations( language );

        // Check if the language array exists
				if ( langArray.length > 0 ) {

          // Sort the array
					langArray.sort( sortObjByName );

					// Iter the array data
					for ( let _j = 0; _j < langArray.length; _j++ ) {
						arrayString.push( langArray[_j].name );
					}
        }

      // English
      } else {

        // Iter the array directly
        for (let _j = 0; _j < arrayData.length; _j++) {
          arrayString.push(arrayData[_j].name);
        }
      }

      // The embed
      const embed = {
        color: MESSAGE_COLOR,
        title: `*C&C Rivals ${titleCase(commandName)}*`,
        description: `${arrayString.join('\n')}\n\n_There are ${arrayString.length} ${commandName}._ ** ** :scream:`,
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