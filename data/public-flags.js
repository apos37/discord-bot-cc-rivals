function getFlags(publicFlags) {
  const flags = Array(
    [1, 1 << 0, 'DISCORD_EMPLOYEE', 'Discord Employee', true],
    [2, 1 << 1, 'DISCORD_PARTNER', 'Discord Partner', true],
    [4, 1 << 2, 'HYPESQUAD_EVENTS', 'HypeSquad Events', true],
    [8, 1 << 3, 'BUG_HUNTER_LEVEL_1', 'Bug Hunter Level 1', true],
    [16, 1 << 4, 'MFA_SMS', 'SMS recovery for 2FA enabled', false],
    [32, 1 << 5, 'PREMIUM_PROMO_DISMISSED', 'Dismissed Nitro promotion', false],
    [64, 1 << 6, 'HOUSE_BRAVERY', 'HypeSquad Online House Bravery', true],
    [
      128,
      1 << 7,
      'HOUSE_BRILLIANCE',
      'HypeSquad Online House Brilliance',
      true,
    ],
    [256, 1 << 8, 'HOUSE_BALANCE', 'HypeSquad Online House Balance', true],
    [512, 1 << 9, 'EARLY_SUPPORTER', 'Early Supporter', true],
    [1024, 1 << 10, 'TEAM_PSEUDO_USER', 'Team User', true],
    [
      2048,
      1 << 11,
      'INTERNAL_APPLICATION',
      'Relates to partner/verification applications.',
      false,
    ],
    [4096, 1 << 12, 'SYSTEM', 'System User', true],
    [
      8192,
      1 << 13,
      'HAS_UNREAD_URGENT_MESSAGES',
      'Has an unread system message',
      false,
    ],
    [16384, 1 << 14, 'BUG_HUNTER_LEVEL_2', 'Bug Hunter Level 2', true],
    [
      32768,
      1 << 15,
      'UNDERAGE_DELETED',
      'Pending deletion for being underage in DOB prompt',
      false,
    ],
    [65536, 1 << 16, 'VERIFIED_BOT', 'Verified Bot', true],
    [
      131072,
      1 << 17,
      'VERIFIED_BOT_DEVELOPER',
      'Early Verified Bot Developer',
      true,
    ],
    [
      262144,
      1 << 18,
      'CERTIFIED_MODERATOR',
      'Discord Certified Moderator',
      true,
    ],
    [
      524288,
      1 << 19,
      'BOT_HTTP_INTERACTIONS',
      'Bot has set an interactions endpoint url',
      true,
    ],
    [
      1048576,
      Math.pow(2, 20),
      'SPAMMER',
      'User is disabled for being a spammer',
      true,
    ],
    [
      2097152,
      Math.pow(2, 21),
      'DISABLE_PREMIUM',
      'Disables Nitro Features',
      false,
    ],
    [
      4194304,
      1 << 22,
      'UNKNOWN_FLAG_22',
      'This flag is currently not known but is potentially used.',
      false,
    ],
    [
      8388608,
      1 << 23,
      'UNKNOWN_FLAG_23',
      'This flag is currently not known but is potentially used.',
      false,
    ],
    [
      16777216,
      1 << 24,
      'UNKNOWN_FLAG_24',
      'This flag is currently not known but is potentially used.',
      false,
    ],
    [
      33554432,
      1 << 25,
      'UNKNOWN_FLAG_25',
      'This flag is currently not known but is potentially used.',
      false,
    ],
    [
      67108864,
      1 << 26,
      'UNKNOWN_FLAG_26',
      'This flag is currently not known but is potentially used.',
      false,
    ],
    [
      134217728,
      1 << 27,
      'UNKNOWN_FLAG_27',
      'This flag is currently not known but is potentially used.',
      false,
    ],
    [
      268435456,
      1 << 28,
      'UNKNOWN_FLAG_28',
      'This flag is currently not known but is potentially used.',
      false,
    ],
    [
      536870912,
      1 << 29,
      'UNKNOWN_FLAG_29',
      'This flag is currently not known but is potentially used.',
      false,
    ],
    [
      1073741824,
      1 << 30,
      'UNKNOWN_FLAG_30',
      'This flag is currently not known but is potentially used.',
      false,
    ],
    [
      2147483648,
      1 << 31,
      'UNKNOWN_FLAG_31',
      'This flag is currently not known but is potentially used.',
      false,
    ],
    [
      4294967296,
      1 << 32,
      'UNKNOWN_FLAG_32',
      'This flag is currently not known but is potentially used.',
      false,
    ],
    [
      8589934592,
      1 << 33,
      'UNKNOWN_FLAG_33',
      'This flag is currently not known but is potentially used.',
      false,
    ],
    [
      17179869184,
      1 << 34,
      'UNKNOWN_FLAG_34',
      'This flag is currently not known but is potentially used.',
      false,
    ],
    [
      34359738368,
      1 << 35,
      'UNKNOWN_FLAG_35',
      'This flag is currently not known but is potentially used.',
      false,
    ],
    [
      68719476736,
      1 << 36,
      'UNKNOWN_FLAG_36',
      'This flag is currently not known but is potentially used.',
      false,
    ],
    [
      137438953472,
      Math.pow(2, 37),
      'PREMIUM_DISCRIMINATOR',
      'User has a premium discriminator.',
      false,
    ],
    [
      274877906944,
      Math.pow(2, 38),
      'USED_DESKTOP_CLIENT',
      'User has used the desktop client.',
      false,
    ],
    [
      549755813888,
      Math.pow(2, 39),
      'USED_WEB_CLIENT',
      'User has used the web client.',
      false,
    ],
    [
      1099511627776,
      Math.pow(2, 40),
      'USED_MOBILE_CLIENT',
      'User has used the mobile client.',
      false,
    ],
    [
      2199023255552,
      Math.pow(2, 41),
      'DISABLED',
      'User is currently temporarily or permanently disabled.',
      false,
    ],
    [
      4398046511104,
      1 << 42,
      'UNKNOWN_FLAG_42',
      'This flag is currently not known but is potentially used.',
      false,
    ],
    [
      8796093022208,
      Math.pow(2, 43),
      'VERIFIED_EMAIL',
      'User has a verified email.',
      false,
    ],
    [
      17592186044416,
      1 << 44,
      'QUARANTINED',
      'User account is quarantined.',
      false,
    ]
  );

  // Find them
  let flagsFound = Array();
  for (let f = 0; f < flags.length; f++) {
    // console.log(flags[f][1]);
    if (publicFlags & flags[f][1]) {
      flagsFound.push(flags[f]);
    }
  }

  // Or else return nothing
  return flagsFound;
}

module.exports = getFlags;