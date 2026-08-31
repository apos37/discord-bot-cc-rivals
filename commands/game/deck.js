// Imports
const { SlashCommandBuilder } = require('@discordjs/builders');
const { MESSAGE_FOOTER, GDI_COLOR, NOD_COLOR, translateName, sortObjByCost } = require("../../utility.js");
const units = require("../../data/units.js");
const { nodCommanders, gdiCommanders } = require("../../data/commanders.js");
const { createCanvas, loadImage } = require('canvas');

// Name
const commandName = 'deck';

// Single command
module.exports = {
	data: new SlashCommandBuilder()
		.setName(commandName)
		.setDescription(`Get a random Rivals ${commandName}`)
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
			var faction = interaction.options.getString( 'faction' );
			if ( !faction || faction == 'both' ) {
				faction = Math.random() < 0.5 ? 'G' : 'N';
			}
			var language = interaction.options.getString('language');
			if ( !language ) {
				language = 'en';
			}

			// How many units added
			var unitCount = 0;
			var unitKeys = [];

			// Store the deck
			var commander = '';
			var unitsInfantry = [];
			var unitsVehicles = [];
			var unitsAir = [];
			var unitsTech = [];

			// GDI
			if ( faction == 'G' ) {
				
				// Get a random key
				const comKey = Math.floor( Math.random() * gdiCommanders.length );

				// Get the commander
				commander = gdiCommanders[ comKey ];

				// Get the GDI units
				var gdiUnits = [];
				units.forEach( function ( unit ) {
					if ( unit.faction == 'G' ) {
						gdiUnits.push( unit );
					}
				});

				// Run it 6 times
				while ( unitCount < 6 ) {

					// Get a random key
					var unitKey = 0;
					var unique = false;
					while( !unique ) {
						unitKey = Math.floor( Math.random() * gdiUnits.length );
						if ( unitKeys.indexOf( unitKey ) === -1 ) {
							unique = true;
							unitKeys.push( unitKey );
						}
					}

					// Get the unit
					var randomUnit = gdiUnits[ unitKey ];

					// Name
					var unitName = '';
					if ( language != 'en' ) {
						unitName = translateName( 'unit', randomUnit.name, language );
					} else {
						unitName = randomUnit.name;
					}

					// Sort
					var randomUnitValues = { name: unitName, cost: randomUnit.cost, bldg: randomUnit.bldg, card: randomUnit.card };
					if ( randomUnit.bldg == 'Barracks' ) {
						unitsInfantry.push( randomUnitValues );
					} else if ( randomUnit.bldg == 'War Factory' ) {
						unitsVehicles.push( randomUnitValues );
					} else if ( randomUnit.bldg == 'Helipad' ) {
						unitsAir.push( randomUnitValues );
					} else if ( randomUnit.bldg == 'Tech Lab' ) {
						unitsTech.push( randomUnitValues );
					} else {
						console.log( 'No  building found.' );
					}

					// Increase the count
					unitCount++;
				}

			// Nod
			} else {

				// Get a random key
				const comKey = Math.floor( Math.random() * nodCommanders.length );

				// Get the commander
				commander = nodCommanders[ comKey ];

				// Get the GDI units
				var nodUnits = [];
				units.forEach( function ( unit ) {
					if ( unit.faction == 'N' ) {
						nodUnits.push( unit );
					}
				});

				// Run it 6 times
				while ( unitCount < 6 ) {

					// Get a random key
					var unitKey = 0;
					var unique = false;
					while( !unique ) {
						unitKey = Math.floor( Math.random() * nodUnits.length );
						if ( unitKeys.indexOf( unitKey ) === -1 ) {
							unique = true;
							unitKeys.push( unitKey );
						}
					}

					// Get the unit
					var randomUnit = nodUnits[ unitKey ];
					var randomUnitValues = { name: randomUnit.name, cost: randomUnit.cost, bldg: randomUnit.bldg, card: randomUnit.card };
					if ( randomUnit.bldg == 'Hand of Nod' ) {
						unitsInfantry.push( randomUnitValues );
					} else if ( randomUnit.bldg == 'War Factory' ) {
						unitsVehicles.push( randomUnitValues );
					} else if ( randomUnit.bldg == 'Air Tower' ) {
						unitsAir.push( randomUnitValues );
					} else if ( randomUnit.bldg == 'Temple of Nod' ) {
						unitsTech.push( randomUnitValues );
					}

					// Increase the count
					unitCount++;
				}
			}

			// Store the full deck here
			var fullDeck = [];

			// Sort the arrays by cost and add them to the full deck
			if ( unitsInfantry.length > 0 ) {
				unitsInfantry.sort( sortObjByCost );
				fullDeck.push( ...unitsInfantry );
			}
			if ( unitsVehicles.length > 0 ) {
				unitsVehicles.sort( sortObjByCost );
				fullDeck.push( ...unitsVehicles );
			}
			if ( unitsAir.length > 0 ) {
				unitsAir.sort( sortObjByCost );
				fullDeck.push( ...unitsAir );
			}
			if ( unitsTech.length > 0 ) {
				unitsTech.sort( sortObjByCost );
				fullDeck.push( ...unitsTech );
			}

			// Store the names here
			var fullDeckNames = [];
			fullDeck.forEach( function ( unit ) {
				fullDeckNames.push( `${unit.name} (${unit.cost})` );
			});

			// Store the emojis here
			var fullDeckCards = [];
			fullDeck.forEach( function ( unit ) {
				fullDeckCards.push( unit.card );
			});

			// Faction name
			var factionName = '';
			var color = '';
			if ( faction == 'G' ) {
				factionName = 'GDI';
				color = GDI_COLOR;
			} else {
				factionName = 'Nod';
				color = NOD_COLOR;
			}

			// Load the canvas
			const canvas = createCanvas( 700, 170 );
			const context = canvas.getContext( '2d' );

			// Add the background
			const background = await loadImage( './images/deck_wallpaper.png' );
			context.drawImage( background, 0, 0, canvas.width, canvas.height );
			context.strokeStyle = '#313439';
			context.lineJoin = 'bevel';
			context.lineWidth = 20;
			context.strokeRect( 0, 0, canvas.width, canvas.height );
			
			// Sizes
			var leftMargin = 10;
			const topMargin = 45;
			const cardWidth = 83;
			const cardHeight = 100;
			const spacing = leftMargin + cardWidth;

			// console.log( fullDeckCards );

			// Add the commander image
			const commanderCard = await loadImage( commander.card );
			// Left margin, top margin, width, height
			context.drawImage( commanderCard, 25, 25, 89, 120 );

			// Add the unit images
			try {
				leftMargin += spacing + 26;
				const card1 = await loadImage( fullDeckCards[0] );
				context.drawImage( card1, leftMargin, topMargin, cardWidth, cardHeight );
			} catch( error ) {
				console.error( error );
				console.error( fullDeckCards[0] );
			}

			try {
				leftMargin += spacing;
				const card2 = await loadImage( fullDeckCards[1] );
				context.drawImage( card2, leftMargin, topMargin, cardWidth, cardHeight );
			} catch( error ) {
				console.error( error );
				console.error( fullDeckCards[1] );
			}

			try {
				leftMargin += spacing;
				const card3 = await loadImage( fullDeckCards[2] );
				context.drawImage( card3, leftMargin, topMargin, cardWidth, cardHeight );
			} catch( error ) {
				console.error( error );
				console.error( fullDeckCards[2] );
			}

			try {
				leftMargin += spacing;
				const card4 = await loadImage( fullDeckCards[3] );
				context.drawImage( card4, leftMargin, topMargin, cardWidth, cardHeight );
			} catch( error ) {
				console.error( error );
				console.error( fullDeckCards[3] );
			}

			try {
				leftMargin += spacing;
				const card5 = await loadImage( fullDeckCards[4] );
				context.drawImage( card5, leftMargin, topMargin, cardWidth, cardHeight );
			} catch( error ) {
				console.error( error );
				console.error( fullDeckCards[4] );
			}

			try {
				leftMargin += spacing;
				const card6 = await loadImage( fullDeckCards[5] );
				context.drawImage( card6, leftMargin, topMargin, cardWidth, cardHeight );
			} catch( error ) {
				console.error( error );
				console.error( fullDeckCards[5] );
			}

			// The embed
			const embed = {
				color: color,
				title: `*Random ${factionName} Deck*`,
				description: `**${commander.name}**\n${fullDeckNames.join('\n')}`,
				thumbnail: {
					url: 'attachment://ability-image.png',
				},
				image: {
					url: 'attachment://deck-image.png'
				},
				footer: MESSAGE_FOOTER,
			};

			// Reply with what we looked up
			return await interaction.reply({ embeds: [embed], files: [ 
				{ 
					attachment: canvas.toBuffer(), 
					name: 'deck-image.png' 
				},
				{ 
					attachment: commander.ability, 
					name: 'ability-image.png' 
				}
			] });
			
		// Nope
		} catch (e) {
			await interaction.reply(`:x: Failed to fetch ${commandName}!`);
			return console.error(e);
		}
	}
};