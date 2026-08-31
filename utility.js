// Imports
// const maps = require("./data/maps.js");
const mapTranslations = require("./data/maps_lang.js");
// const units = require("./data/units.js");
const unitTranslations = require("./data/units_lang.js");

// Embed footer
const MESSAGE_FOOTER = {
	text: `C&C Rivals Resource Server: \nhttps://discord.gg/KYqvSvtHfF`,
	iconUrl: 'https://i.imgur.com/ctF1Dj3.png',
};

// Embed color
const MESSAGE_COLOR = 0x66E650;
const NOD_COLOR = 0xB31514;
const GDI_COLOR = 0x0F72EA;

// Get map translations array
function getMapTranslations( l ) {
	var a = [];
	if ( l == 'nl' ) {
		a = mapTranslations.maps_nl; // Dutch
	} else if ( l == 'fr' ) {
		a = mapTranslations.maps_fr; // French
	} else if ( l == 'de' ) {
		a = mapTranslations.maps_de; // German
	} else if ( l == 'no' ) {
		a = mapTranslations.maps_no; // Norwegian
	} else if ( l == 'pt' ) {
		a = mapTranslations.maps_pt; // Portuguese
	} else if ( l == 'ru' ) {
		a = mapTranslations.maps_ru; // Russian
	} else if ( l == 'es' ) {
		a = mapTranslations.maps_es; // Spanish
	} else if ( l == 'tr' ) {
		a = mapTranslations.maps_tr; // Turkish
	}
	return a;
}

// Get unit translations array
function getUnitTranslations( l ) {
	var a = [];
	if ( l == 'nl' ) {
		a = unitTranslations.units_nl; // Dutch
	} else if ( l == 'fr' ) {
		a = unitTranslations.units_fr; // French
	} else if ( l == 'de' ) {
		a = unitTranslations.units_de; // German
	} else if ( l == 'no' ) {
		a = unitTranslations.units_no; // Norwegian
	// } else if ( l == 'pt' ) {
	// 	a = unitTranslations.units_pt; // Portuguese
	} else if ( l == 'ru' ) {
		a = unitTranslations.units_ru; // Russian
	} else if ( l == 'es' ) {
		a = unitTranslations.units_es; // Spanish
	} else if ( l == 'tr' ) {
		a = unitTranslations.units_tr; // Turkish
	}
	return a;
}

// Translate unit name
function translateName( type, englishName, language ) {
	// First check if it's english
	if ( language == 'en' ) {
		return englishName;
	}

	// Store the language array here
	var translations = [];
	if ( type == 'map' ) {
		translations = getMapTranslations( language );
	} else if ( type == 'unit' ) {
		translations = getUnitTranslations( language );
	}
	
	// Get the translation if it exists
	if ( translations.length > 0 ) {
		for ( let _l = 0; _l < translations.length; _l++ ) {
			if ( translations[_l].english == englishName ) {
				return translations[_l].name;
			}
		}
	}
	console.log( 'Could not find a translation for ' + englishName );

	// Else revert back to english
	return englishName;
}

// Convert string to title case
function titleCase(str) {
	const arr = str.split(" ");
	for (var i = 0; i < arr.length; i++) {
		arr[i] = arr[i].charAt(0).toUpperCase() + arr[i].slice(1);
	}
	const str2 = arr.join(" ");
	return str2;
}

// Sort array in ascending order
function ascendingOrder(arr) {
	return arr.sort(function(a, b) {
		return a - b;
	});
}

// Sort array of objects by property
function sortObjByName( a, b ) {
	if ( a.name < b.name ){
		return -1;
	}
	if ( a.name > b.name ){
		return 1;
	}
	return 0;
}

// Sort array of objects by property
function sortObjByCost( a, b ) {
	if ( a.cost < b.cost ){
		return -1;
	}
	if ( a.cost > b.cost ){
		return 1;
	}
	return 0;
}

// Exports
module.exports = {
  MESSAGE_FOOTER,
  MESSAGE_COLOR,
  NOD_COLOR,
  GDI_COLOR,
  getMapTranslations,
  getUnitTranslations,
  translateName,
  titleCase,
  ascendingOrder,
  sortObjByName,
  sortObjByCost,
  getUserFromMention
};