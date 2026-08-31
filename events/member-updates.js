// Imports
require( 'dotenv' ).config();
const { Events } = require('discord.js');
const botID = process.env.CLIENT_ID;
const welcome = require("../welcome.js");
const { setting } = require("../data/setup.js");

// Fire when bot is live
module.exports = {
  name: Events.ClientReady,
  once: true,
  execute(client) {
    // console.log(`Listening for Member Updates...`);

    /**
     * MEMBER ROLE UPDATES
     */
    client.on( Events.GuildMemberUpdate, (oldMember, newMember) => {
      // First we check if this is a private event
      const guildID = oldMember.guild.id;

      // Update the database
      try {
          setting( guildID, 'roleUpdates', async function( result ) {

              // Parse the data
              const results = JSON.parse(result);

              // Errors
              if (results.error || results.length == 0 ) {
                return;
              }

              // Is this option enabled?
              const enabled = results[0].role_updates_status;
              if ( !enabled ) {
                return;
              }

              // Get the channel
              const channelId = results[0].notifications_channel_id;
              const channel = client.channels.cache.get( channelId );

              // The message
              var msg = '';

              // Removing roles
              const removedRoles = oldMember.roles.cache.filter(role => !newMember.roles.cache.has(role.id));
              if (removedRoles.size > 0) {
                msg += `\n\n**${oldMember.displayName}** has removed the following roles: ${removedRoles.map(r => '<@&' + r.id + '>')}`;
              }

              // Adding roles
              const addedRoles = newMember.roles.cache.filter(role => !oldMember.roles.cache.has(role.id));
              if (addedRoles.size > 0) {
                msg += `\n\n**${oldMember.displayName}** has added the following roles: ${addedRoles.map(r => '<@&' + r.id + '>')}`;
              }

              // Only tell us if roles changed
              if (removedRoles.size > 0 || addedRoles.size > 0) {
                // The embed
                const embed = {
                  color: newMember.displayColor ?? 0,
                  description: msg,
                  timestamp: new Date().toISOString(),
                };

                // Reply
                return channel.send({ embeds: [embed] });
              } else {
                return;
              }
          } );

      } catch ( err ) {
          return console.log( err );
      }
    });


    /**
     * NEW MEMBERS WELCOME MESSAGE
     */
    client.on( Events.GuildMemberAdd, (member) => {
      // Get the guild id
      const guildID = member.guild.id;
      
      // Update the database
      try {
          setting( guildID, 'welcome', async function( result ) {
              // Parse the data
              const results = JSON.parse(result);

              // Errors
              if (results.error || results.length == 0 ) {
                return;
              }

              // Is this option enabled?
              const enabled = results[0].welcome_status;
              if ( !enabled ) {
                return;
              }

              // Get the channel
              const channelId = results[0].welcome_channel_id;
              if ( !channelId || channelId == '' ) {
                return;
              }
              const channel = client.channels.cache.get( channelId );

              // Welcome message
              const faction = Math.random() >= 0.5 ? 'N' : 'G';
              return welcome( member, faction, channel );
          } );

      } catch ( err ) {
          return console.log( err );
      }
    });


    /**
     * NEW MEMBERS JOINING NOTIFICATIONS
     */
    client.on( Events.GuildMemberAdd, (member) => {
      // Get the guild id
      const guildID = member.guild.id;
      
      // Update the database
      try {
          setting( guildID, 'joinLeave', async function( result ) {
              // Parse the data
              const results = JSON.parse(result);

              // Errors
              if (results.error || results.length == 0 ) {
                return;
              }

              // Is this option enabled?
              const enabled = results[0].join_leave_status;
              if ( !enabled ) {
                return;
              }

              // Get the channel
              const channelId = results[0].notifications_channel_id;
              if ( !channelId || channelId == '' ) {
                return;
              }
              const channel = client.channels.cache.get( channelId );

              // Account created at
              var account_created = new Date(
                Number((BigInt(member.user.id) >> BigInt(22)) + BigInt(1420070400000))
              ).toISOString();
              var unix_created = Math.floor(Date.parse(account_created) / 1000);
              var created = `<t:${unix_created}:R> <t:${unix_created}:F>`;

              // Joined at
              var unix = Math.floor(Date.parse(member.joinedAt) / 1000);
              var joined = `<t:${unix}:R> <t:${unix}:F>`;

              // The embed
              const embed = {
                title: `New Member: ${member.displayName}`,
                color: member.displayColor ?? 0,
                description: [
                  `**User ID**: ${member.user.id}`,
                  `**Account Created**: ${created}`,
                  `**Join Date**: ${joined}`,
                ].join('\n'),
                thumbnail: {
                  url: member.displayAvatarURL(),
                },
                timestamp: new Date().toISOString(),
              };

              // Reply
              return channel.send({ embeds: [embed] });
          } );

      } catch ( err ) {
          return console.log( err );
      }
    });


    /**
     * MEMBERS LEAVING NOTIFICATIONS
     */
    client.on( Events.GuildMemberRemove, (member) => {
      // Do not continue if self
      if ( member.user.id == botID ) {
        return;
      }

      // First we check if this is a private event
      const guildID = member.guild.id;

      // Update the database
      try {
          setting( guildID, 'joinLeave', async function( result ) {
              // Parse the data
              const results = JSON.parse(result);

              // Errors
              if (results.error || results.length == 0 ) {
                return;
              }

              // Is this option enabled?
              const enabled = results[0].join_leave_status;
              if ( !enabled ) {
                return;
              }

              // Get the channel
              const channelId = results[0].notifications_channel_id;
              if ( !channelId || channelId == '' ) {
                return;
              }
              const channel = client.channels.cache.get( channelId );

              // Account created at
              var account_created = new Date(
                Number((BigInt(member.user.id) >> BigInt(22)) + BigInt(1420070400000))
              ).toISOString();
              var unix_created = Math.floor(Date.parse(account_created) / 1000);
              var created = `<t:${unix_created}:R> <t:${unix_created}:F>`;

              // Joined at
              var unix = Math.floor(Date.parse(member.joinedAt) / 1000);
              var joined = `<t:${unix}:R> <t:${unix}:F>`;

              // The embed
              const embed = {
                title: `Member Left: ${member.displayName}`,
                color: member.displayColor ?? 0,
                description: [
                  `**User ID**: ${member.user.id}`,
                  `**Account Created**: ${created}`,
                  `**Join Date**: ${joined}`,
                ].join('\n'),
                thumbnail: {
                  url: member.displayAvatarURL(),
                },
                timestamp: new Date().toISOString(),
              };

              // Reply
              return channel.send({ embeds: [embed] });
          } );

      } catch ( err ) {
          return console.log( err );
      }
    });
  },
};