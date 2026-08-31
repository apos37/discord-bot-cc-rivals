// Imports
const { SlashCommandBuilder } = require('@discordjs/builders');
const { MESSAGE_FOOTER, MESSAGE_COLOR, NOD_COLOR, GDI_COLOR, getUnitTranslations, titleCase, sortObjByName } = require("../../utility.js");
const arrayData = require("../../data/units.js");

// Name
const commandName = 'units';

// List command
module.exports = {
  data: new SlashCommandBuilder()
    .setName(`${commandName}`)
    .setDescription(`Display a list of Rivals ${commandName}`)
    .addStringOption(option =>
      option.setName('faction')
        .setDescription('Which faction? Leave blank for both.')
        .setRequired(false)
        .addChoices(
          { name: 'GDI', value: 'G' },
          { name: 'Nod', value: 'N' },
          { name: 'Both', value: 'both' },
        ))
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

      // Get the faction
      const faction = interaction.options.getString('faction');

      // Get the language
      var language = interaction.options.getString('language');
			if ( !language ) {
				language = 'en';
			}

      // Store the names here
      var arrayString = [];
      var langArray = [];

      // If we are not searching english
			if ( language != 'en' ) {

        // Get the translations
			  langArray = getUnitTranslations( language );  

        // Check if the language array exists
				if ( langArray.length > 0 ) {

          // Sort the array
					langArray.sort( sortObjByName );

					// Iter the array data
					for ( let _j = 0; _j < langArray.length; _j++ ) {

            // Are we filtering by faction?
            if ( faction == 'N' || faction == 'G' ) {

              // Get the English name
              var englishName = langArray[_j].english;

              // Iter the arrayData to get the faction
              for ( let _a = 0; _a < arrayData.length; _a++ ) {

                // Check the faction
                if ( arrayData[_a].name == englishName && arrayData[_a].faction == faction ) {
                  arrayString.push( langArray[_j].name );
                }
              }

            // No filter
            } else {
              arrayString.push( langArray[_j].name );
            }
					}
        }

      // English
      } else {

        // Sort the array
        arrayData.sort( sortObjByName );

        // Iter the array directly
        for (let _j = 0; _j < arrayData.length; _j++) {

          // Are we only including faction?
          if ( faction == 'N' && arrayData[_j].faction == 'N' ||
               faction == 'G' && arrayData[_j].faction == 'G' || 
               faction == 'both' || !faction ) {
            arrayString.push(arrayData[_j].name);
          }
        }
      }

      // Color
      var color = MESSAGE_COLOR;
      var factionName = '';
      if (faction == 'N') {
        color = NOD_COLOR;
        factionName = ' Nod';
      } else if (faction == 'G') {
        color = GDI_COLOR;
        factionName = ' GDI';
      }

      // The embed
      const embed = {
        color: color,
        title: `*C&C Rivals${factionName} ${titleCase(commandName)}*`,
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