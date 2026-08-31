const events = [
	{
		name: 'IRON REIGN',
		type: `4 missiles to win. Missile charges 3x faster. Start with 200 Tiberium. 2.5x Tiberium generation.`,
		cap: 5,
		battles: 5,
		retry: '150 credits',
		bonus: '50 credits',
		duration: '2 days and 15 hours',
		maps: 'All Maps',
		image: 'https://i.imgur.com/D9zeCfm.png'
	},
	{
		name: 'CREDITS BLITZ!',
		type: `Normal`,
		cap: 10,
		battles: 5,
		retry: '275 diamonds',
		bonus: '2,800 credits',
		duration: '2 days',
		maps: `_1st event:_ Castaway, Battle Quadrants; _2nd event:_ Three Lanes, Half and Half`,
		image: 'https://i.imgur.com/ULCLEsE.png'
	},
	{
		name: 'SHOWDOWN',
		type: `1 missile to win. Start with 400 Tiberium. No Harvesters, no Scavengers. No natural Tiberium generation. No unit cooldowns. If match lasts up to 2½ minutes, it's declared a draw. Match timeout reduced to 2:30 (down from 8:00).`,
		cap: 5,
		battles: 10,
		retry: '150 credits',
		bonus: '100 credits',
		duration: '2 days and 15 hours',
		maps: 'Open Water, Fortress (both with tiberium fields removed)',
		image: 'https://i.imgur.com/UG0ifvp.png'
	},
	{
		name: 'RESOURCE CHALLENGE',
		type: `Normal`,
		cap: 10,
		battles: 10,
		retry: '275 diamonds',
		bonus: '2,800 credits',
		duration: '2 days and 15 hours',
		maps: `_1st event:_  Slashed Fields, Stonewall; _2nd event:_ Down the River and Flooded Fields`,
		image: 'https://i.imgur.com/iZZmgjk.png'
	},
	{
		name: 'CHAMPIONS',
		type: `Normal`,
		cap: 9,
		battles: 15,
		retry: '275 diamonds',
		bonus: '2,800 credits',
		duration: '2 days',
		maps: `Three Lanes, Half and Half, Open Water`,
		image: 'https://i.imgur.com/hffiRUx.png'
	},
	{
		name: 'CRATE CHALLENGE',
		type: `Normal`,
		cap: 10,
		battles: 10,
		retry: '275 diamonds',
		bonus: '2,800 credits',
		duration: '2 days',
		maps: '_1st event:_ Battlefield; _2nd event:_ Tug of War, Hold the Line',
		image: 'https://i.imgur.com/vcJzYht.png'
	},
	{
		name: 'UNRANKED',
		type: `Normal. It doesn't matter if you win or lose, so long as you play all 10 games, you get all the rewards. Great way to play stress free games and experiment with new decks.`,
		cap: 6,
		battles: 10,
		retry: '100 diamonds',
		bonus: '2,000 credits',
		duration: '2 days',
		maps: 'Orbit, Fighting Pit',
		image: 'https://i.imgur.com/1yCSrM6.png'
	},
];

module.exports = events;