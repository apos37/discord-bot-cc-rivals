// Imports
const { SlashCommandBuilder, PermissionFlagsBits, ChannelType, hyperlink } = require('discord.js');
const { settings } = require("../../data/setup.js");
const { MESSAGE_COLOR } = require("../../utility.js");

// Name
const commandName = 'setup';

// Single command
module.exports = {
  data: new SlashCommandBuilder()
    .setName(commandName)
    .setDescription(`Bot setup`)
    .addSubcommand(subcommand =>
      subcommand
        .setName('welcome')
        .setDescription('Welcome messages')
        .addBooleanOption(option =>
          option.setName('status')
            .setDescription('Do you want to enable welcome messages?')
            .setRequired(true))
        .addChannelOption(option =>
          option.setName('channel')
            .setDescription('Which channel should welcome messages be sent?')
            .setRequired(false)
            .addChannelTypes(ChannelType.GuildText))
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('notifications')
        .setDescription('Admin notifications')
        .addBooleanOption(option =>
          option.setName('join_leave')
            .setDescription('Do you want to enable join/leave notifications?')
            .setRequired(true))
        .addBooleanOption(option =>
          option.setName('role_updates')
            .setDescription('Do you want to enable role update notifications?')
            .setRequired(true))
        .addChannelOption(option =>
          option.setName('channel')
            .setDescription('Which channel should notifications be sent?')
            .setRequired(false)
            .addChannelTypes(ChannelType.GuildText))
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('status')
        .setDescription('Get the current status of your bot settings')
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('help')
        .setDescription('Learn more about all of the bot settings')
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
    .setDMPermission(false),
  async execute(interaction) {
    try {

        // Set the link prefix
        const guildId = interaction.guildId;
        const userId = interaction.user.id;

        /************** WELCOME MESSAGES ***************/
        /************** WELCOME MESSAGES ***************/
        /************** WELCOME MESSAGES ***************/
        if (interaction.options.getSubcommand() === 'welcome') {

            // Get the args
            var enableWelcomeMessages = interaction.options.getBoolean('status');
            if ( enableWelcomeMessages ) {
              enableWelcomeMessages = 1;
            } else {
              enableWelcomeMessages = 0;
            }
            const channel = interaction.options.getChannel('channel');
            var channelId = '';
            if ( channel ) {
              channelId = channel.id;
            }

            // Make sure a channelId is set if enabled
            if ( enableWelcomeMessages && !channel ) {
              return await interaction.reply({
                  content: `:x: You must include a channel if you are enabling welcome messages.`,
                  ephemeral: true
              });
            }

            // Update the database
            try {
                const data = { 
                  guildId: guildId, 
                  welcomeStatus: enableWelcomeMessages, 
                  welcomeChannelId: channelId, 
                  userId: userId 
                };
                settings( 'welcome', data, async function( result ) {
                    if ( result.startsWith( 'Error:' ) ) {
                        return await interaction.reply({
                            content: `:x: Oops! Something went wrong. Please contact Aristocles (aka Gandhi) on the C&C Rivals Resources server so he can fix the issue.`,
                            ephemeral: true
                        });
                    }

                    // Message back
                    var message = '';
                    if ( enableWelcomeMessages ) {
                      message = `Great! Welcome messages are enabled, and will be shown in the <#${channelId}> channel when new members join your server.`;
                    } else {
                      message = 'Okay. Welcome messages are disabled.';
                    }

                    // Reply
                    return await interaction.reply( message );
                } );

            } catch ( err ) {
                console.log( err );
                return await interaction.reply({
                    content: `Oops! Something went wrong. Please contact Aristocles (aka Gandhi) on the C&C Rivals Resources server so he can fix the issue.`,
                    ephemeral: true
                });
            }

        /************** NOTIFICATIONS ***************/
        /************** NOTIFICATIONS ***************/
        /************** NOTIFICATIONS ***************/
        } else if (interaction.options.getSubcommand() === 'notifications') {

            // Get the args
            var enableJoinLeave = interaction.options.getBoolean('join_leave');
            if ( enableJoinLeave ) {
              enableJoinLeave = 1;
            } else {
              enableJoinLeave = 0;
            }
            var enableRoleUpdates = interaction.options.getBoolean('role_updates');
            if ( enableRoleUpdates ) {
              enableRoleUpdates = 1;
            } else {
              enableRoleUpdates = 0;
            }
            const channel = interaction.options.getChannel('channel');
            var channelId = '';
            if ( channel ) {
              channelId = channel.id;
            }

            // Make sure a channelId is set if enabled
            if ( ( enableJoinLeave || enableRoleUpdates ) && !channelId ) {
              return await interaction.reply({
                  content: `:x: You must include a channel if you are enabling either of these settings.`,
                  ephemeral: true
              });
            }

            // Update the database
            try {
                const data = { 
                  guildId: guildId, 
                  joinLeaveStatus: enableJoinLeave, 
                  roleUpdatesStatus: enableRoleUpdates, 
                  notificationsChannelId: channelId, 
                  userId: userId
                };
                // console.log( data );
                settings( 'notifications', data, async function( result ) {
                    if ( result.startsWith( 'Error:' ) ) {
                        return await interaction.reply({
                            content: `:x: Oops! Something went wrong. Please contact Aristocles (aka Gandhi) on the C&C Rivals Resources server so he can fix the issue.`,
                            ephemeral: true
                        });
                    }

                    // Message back
                    var message = '';
                    if ( enableJoinLeave && enableRoleUpdates ) {
                      message = `Great! Join/Leave Notifications and Role Update Notifications are both enabled, and will be shown in the <#${channelId}> channel.`;
                    } else if ( enableJoinLeave ) {
                      message = `Great! Join/Leave Notifications are enabled, and will be shown in the <#${channelId}> channel when new members join and leave your server. Role Update Notifications are disabled.`;
                    } else if ( enableRoleUpdates ) {
                      message = `Great! Role Update Notifications are enabled, and will be shown in the <#${channelId}> channel when member roles have been updated. Join/Leave Notifications are disabled.`;
                    } else {
                      message = 'Okay. All notifications are disabled.';
                    }

                    // Reply
                    return await interaction.reply( message );
                } );

            } catch ( err ) {
                console.log( err );
                return await interaction.reply({
                    content: `Oops! Something went wrong. Please contact Aristocles (aka Gandhi) on the C&C Rivals Resources server so he can fix the issue.`,
                    ephemeral: true
                });
            }

        /************** STATUS ***************/
        /************** STATUS ***************/
        /************** STATUS ***************/
        } else if (interaction.options.getSubcommand() === 'status') {

            // Update the database
            try {
                const data = { 
                  guildId: guildId 
                };
                settings( 'status', data, async function( result ) {
                    if ( result.startsWith( 'Error:' ) ) {
                        return await interaction.reply({
                            content: `:x: Oops! Something went wrong. Please contact Aristocles (aka Gandhi) on the C&C Rivals Resources server so he can fix the issue.`,
                            ephemeral: true
                        });
                    }

                    // Results
                    var lastUpdated = 'Never';
                    var welcomeStatus = 'Disabled';
                    var welcomeChannelId = '`N/A`';
                    var joinLeaveStatus = 'Disabled';
                    var roleUpdatesStatus = 'Disabled';
                    var notificationsChannelId = '`N/A`';
                    
                    // No results
                    if ( result != 'No results found.' ) {
                      var results = JSON.parse( result );
                      if ( results.length > 0 ) {
                        const dateString = results[0].date;
                        const timestamp = new Date( dateString ).getTime();
                        lastUpdated = `<t:${Math.round(timestamp / 1000)}>`;
                        if ( results[0].welcome_status == 1 ) {
                          welcomeStatus = 'Enabled';
                        }
                        if ( results[0].welcome_channel_id != '' ) {
                          welcomeChannelId = `<#${results[0].welcome_channel_id}>`;
                        }
                        if ( results[0].join_leave_status == 1 ) {
                          joinLeaveStatus = 'Enabled';
                        }
                        if ( results[0].role_updates_status == 1 ) {
                          roleUpdatesStatus = 'Enabled';
                        }
                        if ( results[0].notifications_channel_id != '' ) {
                          notificationsChannelId = `<#${results[0].notifications_channel_id}>`;
                        }
                      }
                    }

                    // The embed
                    const embed = {
                      color: MESSAGE_COLOR,
                      title: `**C&C Rivals Bot Setup Status**`,
                      description: `** **\n**Welcome Messages:** \`${welcomeStatus}\`\n**Welcome Channel:** ${welcomeChannelId}\n\n**Join/Leave Notifications:** \`${joinLeaveStatus}\`\n**Role Update Notifications:** \`${roleUpdatesStatus}\`\n**Admin Notification Channel:** ${notificationsChannelId}\n\n_Last Updated: ${lastUpdated}_`,
                    };

                    // Reply with what we looked up
                    return await interaction.reply({ embeds: [embed], ephemeral: false });
                } );

            } catch ( err ) {
                console.log( err );
                return await interaction.reply({
                    content: `Oops! Something went wrong. Please contact Aristocles (aka Gandhi) on the C&C Rivals Resources server so he can fix the issue.`,
                    ephemeral: true
                });
            }

        /************** HELP ***************/
        /************** HELP ***************/
        /************** HELP ***************/
        } else if (interaction.options.getSubcommand() === 'help') {

            // Items to address
            const items = [
              `We're so excited you added the C&C Rivals bot to your server, commander! Let's get started.`,
              `Most of the features of the bot use Slash Commands. With Slash Commands, all you have to do is type \` / \` and choose the command that the bot has to offer. To see a list of all commands with descriptions, use the \`/help\` command. Other features can be setup using the following setup commands:`,
              `\`/setup welcome\` - Enable/disable **Welcome Messages** that automatically send a random welcome message from one of the Rivals commanders into the channel of your choice when a new member joins. See example image below.`,
              `\`/setup notifications\` - Enable/disable admin notifications.\n\n**Join/Leave Notifications** notify you when a member joins or leaves the server.\n\n**Role Update Notifications** that notify you when a member's roles change.`
            ];

            // The embed
            const embed = {
              color: MESSAGE_COLOR,
              title: `**C&C Rivals Bot Setup Help**`,
              description: `** **\n${items.join('\n\n')}\n\n\n**Support Server:**\nJoin the ${hyperlink('C&C Rivals Resources Discord Server', 'https://discord.gg/KYqvSvtHfF')} and speak to Aristocles (aka Gandhi) for any help, updates, feature requests, or if you have any questions.\n\n_Developed by Aristocles for Command & Conquer Rivals._`,
              image: {
                url: 'attachment://example_welcome_messages.png'
              }
            };

            // Reply with what we looked up
            return await interaction.reply({ 
              embeds: [embed], 
              files: [
                { 
                  attachment: './images/example_welcome_messages.png', 
                  name: 'example_welcome_messages.png'
                }
              ], 
              ephemeral: true 
            });
        }

        // Command failed
        } catch (e) {
            await interaction.reply(`:x: Failed to fetch ${commandName}!`);
            return console.error(e);
        }
    }
};