const maps = [
  {
    name: `Battle Quadrants`,
    pads: 2,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/7/74/CNCRiv_Battle_Quadrants_map.png'
  },
  {
    name: `Battlefield`,
    pads: 2,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/5/5d/CNCRiv_Battlefield_map.png'
  },
  {
    name: `Blindspot`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/5/5d/CNCRiv_Blindspot_map.png'
  },
  {
    name: `Broken Mesa`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/d/db/CNCRiv_Broken_Mesa_map.png'
  },
  {
    name: `Caged In`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/1/1e/CNCRiv_Caged_In_map.png'
  },
  {
    name: `Canal Row`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/d/d9/CNCRiv_Canal_Row_map.jpg'
  },
  {
    name: `Castaway`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/e/e3/CNCRiv_Castaway_map.jpg'
  },
  {
    name: `Center Rally`,
    pads: 2,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/d/dc/CNCRiv_Center_Rally_map.png/revision/latest/scale-to-width-down/800?cb=20200512195808'
  },
  {
    name: `Cracked Ice`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/e/e2/CNCRiv_Cracked_Ice_map.png/revision/latest/scale-to-width-down/800?cb=20200512200022'
  },
  {
    name: `Down the Middle`,
    pads: 2,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/b/b8/CNCRiv_Down_the_Middle_map.jpg/revision/latest/scale-to-width-down/800?cb=20200512200111'
  },
  {
    name: `Down the River`,
    pads: 2,
    image:
      ' https://static.wikia.nocookie.net/cnc_gamepedia_en/images/b/bb/CNCRiv_Down_the_River_map.png'
  },
  {
    name: `Eruption`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/8/8e/CNCRiv_Eruption_map.png'
  },
  {
    name: `Fertile Basin`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/2/25/CNCRiv_Fertile_Basin_map.png'
  },
  {
    name: `Fighting Pit`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/7/7c/CNCRiv_Fighting_Pit_map.jpg'
  },
  {
    name: `Flooded Fields`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/4/4f/CNCRiv_Flooded_Fields_map.png'
  },
  {
    name: `Fortress`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/e/e9/CNCRiv_Fortress_map.png'
  },
  {
    name: `Frozen Road`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/6/65/CNCRiv_Frozen_Road_map.png'
  },
  {
    name: `Great Divide`,
    pads: 2,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/6/63/CNCRiv_Great_Divide_map.png'
  },
  {
    name: `Half and Half`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/3/3d/CNCRiv_Half_and_Half_map.png/revision/latest/scale-to-width-down/800?cb=20200512200821'
  },
  {
    name: `Hidden Gems`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/0/03/CNCRiv_Hidden_Gems_map.png/revision/latest/scale-to-width-down/800?cb=20200512200847'
  },
  {
    name: `Hold the Line`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/b/ba/CNCRiv_Hold_the_Line_map.png/revision/latest/scale-to-width-down/800?cb=20200512200917'
  },
  {
    name: `Hot Zone`,
    pads: 2,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/6/60/CNCRiv_Hot_Zone_map.jpg/revision/latest/scale-to-width-down/800?cb=20200512200942'
  },
  {
    name: `Lone Spire`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/8/8f/CNCRiv_Lone_Spire_map.png/revision/latest/scale-to-width-down/800?cb=20200512201001'
  },
  {
    name: `Middle Oasis`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/f/f0/CNCRiv_Middle_Oasis_map.png/revision/latest/scale-to-width-down/800?cb=20200512201029'
  },
  {
    name: `Neutral Zone`,
    pads: 2,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/1/1d/CNCRiv_Neutral_Zone_map.png/revision/latest/scale-to-width-down/800?cb=20200512201108'
  },
  {
    name: `Open Prairie`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/3/34/CNCRiv_Open_Prairie_map.png/revision/latest/scale-to-width-down/800?cb=20200512201135'
  },
  {
    name: `Open Water`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/1/14/CNCRiv_Open_Water_map.png/revision/latest/scale-to-width-down/800?cb=20200512201203'
  },
  {
    name: `Orbit`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/d/d3/CNCRiv_Orbit_map.png/revision/latest/scale-to-width-down/800?cb=20200512201231'
  },
  {
    name: `Peaks and Valleys`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/3/39/CNCRiv_Peaks_and_Valleys_map.png/revision/latest/scale-to-width-down/800?cb=20200512201302'
  },
  {
    name: `Pillbox`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/c/c7/CNCRiv_Pillbox_map.png/revision/latest/scale-to-width-down/800?cb=20200512201333'
  },
  {
    name: `Rorschach`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/2/22/CNCRiv_Rorschach_map.jpg/revision/latest/scale-to-width-down/800?cb=20200512201357'
  },
  {
    name: `Rush In`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/6/63/CNCRiv_Rush_In_map.png/revision/latest/scale-to-width-down/800?cb=20200512201416'
  },
  {
    name: `Sand Bar`,
    pads: 2,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/2/28/CNCRiv_Sand_Bar_map.jpg/revision/latest/scale-to-width-down/800?cb=20200512201438'
  },
  {
    name: `Scorpion Tail`,
    pads: 2,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/6/66/CNCRiv_Scorpion_Tail_map.png/revision/latest/scale-to-width-down/799?cb=20200512201648'
  },
  {
    name: `Side by Side`,
    pads: 2,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/0/00/CNCRiv_Side_by_Side_map.png/revision/latest/scale-to-width-down/800?cb=20200512201712'
  },
  {
    name: `Slashed Fields`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/e/e9/CNCRiv_Slashed_Fields_map.png/revision/latest/scale-to-width-down/800?cb=20200512201738'
  },
  {
    name: `Slot Canyon`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/9/9c/CNCRiv_Slot_Canyon_map.png/revision/latest/scale-to-width-down/800?cb=20200512201803'
  },
  {
    name: `Stonewall`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/0/04/CNCRiv_Stonewall_map.png/revision/latest/scale-to-width-down/800?cb=20200512201847'
  },
  {
    name: `The Bullseye`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/5/5c/CNCRiv_The_Bullseye_map.png/revision/latest/scale-to-width-down/800?cb=20200512201920'
  },
  {
    name: `The Cauldron`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/1/1f/CNCRiv_The_Cauldron_map.png/revision/latest/scale-to-width-down/800?cb=20200512201946'
  },
  {
    name: `The Needle`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/8/8b/CNCRiv_The_Needle_map.png/revision/latest/scale-to-width-down/800?cb=20200512202012'
  },
  {
    name: `Three Lanes`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/0/02/CNCRiv_Three_Lanes_map.jpg/revision/latest/scale-to-width-down/800?cb=20200512202035'
  },
  {
    name: `Three Sentinels`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/3/33/CNCRiv_Three_Sentinels_map.jpg/revision/latest/scale-to-width-down/800?cb=20200512202143'
  },
  {
    name: `Tiberium Stripes`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/d/d1/CNCRiv_Tiberium_Stripes_map.png/revision/latest/scale-to-width-down/800?cb=20200512202209'
  },
  {
    name: `Tide Pools`,
    pads: 2,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/b/b5/CNCRiv_Tide_Pools_map.jpg/revision/latest/scale-to-width-down/800?cb=20200512202235'
  },
  {
    name: `Tug of War`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/b/b4/CNCRiv_Tug_of_War_map.png/revision/latest/scale-to-width-down/800?cb=20200512202254'
  },
  {
    name: `Twin Pillars`,
    pads: 3,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/d/d4/CNCRiv_Twin_Pillars_map.png/revision/latest/scale-to-width-down/800?cb=20200512202326'
  },
  {
    name: `Two Fuses`,
    pads: 2,
    image:
      'https://static.wikia.nocookie.net/cnc_gamepedia_en/images/b/b2/CNCRiv_Two_Fuses_map.png/revision/latest/scale-to-width-down/800?cb=20200512202355'
  }
];

module.exports = maps;