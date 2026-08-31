// Imports
const { SlashCommandBuilder } = require('discord.js');
const { servers, isValidInvite, requestNewServer } = require("../../data/servers.js");
const ARISTOCLES_USER_ID = process.env.ARISTOCLES_USER_ID;
const RESOURCE_SERVER_LINK = process.env.RESOURCE_SERVER_LINK;


// Name
const commandName = 'server';

// Single command
module.exports = {
  data: new SlashCommandBuilder()
    .setName(commandName)
    .setDescription(`Look up Rivals Discord server links`)
    .addSubcommand(subcommand =>
      subcommand
        .setName('get')
        .setDescription('Retrieve a server link')
        .addStringOption(option =>
          option.setName('keyword')
            .setDescription('Specify a keyword in the server name or description')
            .setRequired(true)
        ))
    .addSubcommand(subcommand =>
      subcommand
        .setName('add')
        .setDescription('Add a link (BOT DEVELOPER ONLY)')
        .addStringOption(option =>
          option.setName('link')
            .setDescription('What is the link?')
            .setRequired(true))
        .addStringOption(option =>
          option.setName('name')
            .setDescription('Optional name')
            .setRequired(false))
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('update')
        .setDescription('Update a link (BOT DEVELOPER ONLY)')
        .addStringOption(option =>
          option.setName('link')
            .setDescription('What is the current server link?')
            .setRequired(true))
        .addStringOption(option =>
            option.setName('type')
                .setDescription('What do you want to update?')
                .setRequired(true)
                .addChoices(
                    { name: 'Link', value: 'link' },
                    { name: 'Name', value: 'name' },
                    { name: 'Description', value: 'desc' }
                ))
        .addStringOption(option =>
            option.setName('value')
                .setDescription('New value')
                .setRequired(true))
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('remove')
        .setDescription('Remove a link (BOT DEVELOPER ONLY)')
        .addStringOption(option =>
          option.setName('link')
            .setDescription('What is the current server link?')
            .setRequired(true))
    ),
  async execute(interaction) {
    try {

        // Set the link prefix
        const pf = 'https://discord.gg/';

        /************** GET ***************/
        /************** GET ***************/
        /************** GET ***************/
        if (interaction.options.getSubcommand() === 'get') {

            // Get the keyword
            var keyword = interaction.options.getString('keyword');

            // Look for a server
            if ( keyword.includes( pf ) ) {
                keyword = keyword.replace( pf, '' );
            }

            // Get the database
            try {
                var searchResults = '';
                servers( 'get', { keyword: keyword }, async function( result ) {
                    searchResults = result;
                    if ( searchResults == 'No results found' ) {
                        return await interaction.reply({
                            content: `Sorry, no servers found using the keyword \`${keyword}\``,
                            ephemeral: true
                        });
                    } else if ( searchResults.startsWith( 'Error:' ) ) {
                        return await interaction.reply({
                            content: `Oops! Something went wrong with your search. Please contact Aristocles (aka Gandhi) on the C&C Rivals Resources server so he can fix the issue.`,
                            ephemeral: true
                        });
                    }
                    
                    // Parse the json
                    try {
                        // console.log( JSON.parse( searchResults ) );

                        // The result
                        var results = JSON.parse( searchResults );
                        var message = '';
                        var countServers = results.length;

                        // Found only one
                        if ( countServers == 1 ) {
                            message = `_Found one server with the keyword \`${keyword}\`:_\n\n__**${results[0].name}**__`;
                            if ( results[0].description && results[0].description != '' ) {
                                message += `\n${results[0].description}`;
                            }
                            
                            // Add the link
                            message += `\n${pf}${results[0].link}`;

                        // Found multiple
                        } else {

                            // Title
                            message += `_Found ${countServers} servers with keyword \`${keyword}\`:_`;

                            // Let's cap it
                            const cap = 10;
                            var returnServers = countServers;
                            if ( countServers > cap ) {
                                returnServers = cap;
                            }

                            // Iter them
                            for ( var _s = 0; _s < returnServers; _s++ ) {
                                message += `\n\n${results[_s].name}\n<${pf}${results[_s].link}>`;
                            }

                            // Add cap message
                            if ( countServers > cap ) {
                                message += `\n\n_:x: \`Too many results\` _This search only allows 10 results. Please narrow your search if you want to see more._`;
                            }
                        }

                        // Return it
                        try {
                            return await interaction.reply( message );
                        } catch ( err ) {
                            console.log( err );
                            return;
                        }

                    } catch ( err ) {
                        console.log( err );
                        return await interaction.reply({
                            content: `Oops! Something went wrong. Please contact Aristocles (aka Gandhi) on the C&C Rivals Resources server so he can fix the issue.`,
                            ephemeral: true
                        });
                    }
                } );

            } catch ( err ) {
                console.log( err );
                return await interaction.reply({
                    content: `Oops! Something went wrong. Please contact Aristocles (aka Gandhi) on the C&C Rivals Resources server so he can fix the issue.`,
                    ephemeral: true
                });
            }

        /************** ADD ***************/
        /************** ADD ***************/
        /************** ADD ***************/
        } else if (interaction.options.getSubcommand() === 'add') {

            // Allow others to submit it for review
            if ( interaction.user.id != ARISTOCLES_USER_ID ) {

                // Get the link and name
                const link = interaction.options.getString('link');
                var name = interaction.options.getString('name');

                // Make sure the link is a discord link
                if ( !link.startsWith( pf ) ) {
                    return await interaction.reply({
                        content: `The link must start with "<${pf}>"`,
                        ephemeral: true
                    });
                }

                // Check for validation
                var validated = false;
                try {
                    const invite = await isValidInvite( link );
                    if ( invite && invite.message !== undefined ) {
                        if ( invite.message == 429 ) {
                            var retry = invite.retry_after;
                            retry = new Date(retry * 1000).toISOString().slice(11, 19);
                            throw 'Too many requests. You are being rate limited. Please try again later. Retry after: ' + retry;
                        } else {
                            throw 'Error status: ' + invite.message;
                        }
    
                    } else if ( invite ) {

                        // Get guild info
                        const guildId = invite.guild_id;
                        const expires = invite.expires_at;

                        // First check if the server link already exists
                        var linkOnFile = '';
                        servers( 'exists', { guildId: guildId }, async function( result ) {
                            linkOnFile = result;
                            if ( linkOnFile != 'No results found' ) {
                                return await interaction.reply({
                                    content: `A link for this server already exists:\n${pf}${linkOnFile}`,
                                    ephemeral: true
                                });
                            }

                            // Is it a permanent invite?
                            if ( expires != null ) {
                                return await interaction.reply({
                                    content: `Uh oh! The link you provided is only temporary. Please provide a permanent invite link.`,
                                    ephemeral: true
                                });
                            }

                            // Validated
                            validated = true;

                            // Name
                            if ( !name ) {
                                name = invite.guild.name;
                            }
                        } );

                    // Not valid
                    } else {

                        // Reply
                        return await interaction.reply({
                            content: `Unfortunately, the link you provided (${link}) is invalid. Please submit another one.`,
                            ephemeral: true
                        });
                    }
                } catch ( error ) {
                    console.log( error );
                }

                // Make sure we validated
                var validationMsg = '';
                if ( validated ) {
                    validationMsg = 'This link was validated.';
                } else {
                    validationMsg = 'This link was not validated.';
                }

                // Send the request
                requestNewServer( interaction, link, name, validationMsg );

                // The message
                const msg = {
                    content: `Thank you for submitting your Discord link. It is pending review by Aristocles and will be added if it is approved. If you have any questions, feel free to ask in the C&C Rivals Resources server.\n${RESOURCE_SERVER_LINK}`,
                    ephemeral: true
                };

                // Return it
                try {
                    return await interaction.reply( msg );
                } catch ( err ) {
                    console.log( err );
                    return await interaction.channel.send( msg );
                }

            // If bot dev, then submit it
            } else {

                // Get the link
                const link = interaction.options.getString('link');
                var name = interaction.options.getString('name');

                // Make sure the link is a discord link
                if ( !link.startsWith( pf ) ) {
                    return await interaction.reply({
                        content: `The link must start with "<${pf}>"`,
                        ephemeral: true
                    });
                }

                // Check for validation
                const invite = await isValidInvite( link );
                if ( invite && invite.message !== undefined ) {
                    var message;
                    if ( invite.message == 429 ) {
                        var retry = invite.retry_after;
                        retry = new Date(retry * 1000).toISOString().slice(11, 19);
                        message = 'Too many requests. Please try again later. Retry after: ' + retry;
                    } else {
                        message = 'Error status: ' + invite.message;
                    }
                    return await interaction.reply({
                        content: `\n\n:x: \`${message}\``,
                        ephemeral: false
                    });

                } else if ( invite ) {

                    // Get guild info
                    const guildId = invite.guild_id;
                    const code = invite.code;
                    const expires = invite.expires_at;
                    if ( !name ) {
                        name = invite.guild.name;
                    }

                    // First check if the server link already exists
                    var linkOnFile = '';
                    servers( 'exists', { guildId: guildId }, async function( result ) {
                        linkOnFile = result;
                        if ( linkOnFile != 'No results found' ) {
                            return await interaction.reply({
                                content: `A link for this server already exists:\n${pf}${linkOnFile}`,
                                ephemeral: true
                            });
                        }

                        // Is it a permanent invite?
                        if ( expires != null ) {
                            return await interaction.reply({
                                content: `Uh oh! The link you provided is only temporary. Please provide a permanent invite link.`,
                                ephemeral: true
                            });
                        }

                        // Update the database
                        try {

                            // Strip the name to make it safe
                            // name = name.replace( /[^\w\&\-\+\!\@\#\$\%\(\)\_\=\' ]/g, ' ' );

                            // The data
                            var data = {
                                guildId: guildId,
                                link: code,
                                name: name,
                                desc: '',
                                userId: interaction.user.id,
                                pending: false
                            };
                            var added = false;
                            servers( 'add', data, async function( result ) {
                                added = result;
                                if ( added ) {
                                    return await interaction.reply(`Nice! You have added the following server to the bot's database: ${link}`);
                                } else {
                                    return await interaction.reply({
                                        content: `Oops! Something went wrong with the link you provided. Please contact Aristocles (aka Gandhi) on the C&C Rivals Resources server so he can fix the issue.`,
                                        ephemeral: true
                                    });
                                }
                            } );
                            
                        } catch ( err ) {
                            console.log( err );
                            return await interaction.reply({
                                content: `Oops! Something went wrong. Please contact Aristocles (aka Gandhi) on the C&C Rivals Resources server so he can fix the issue.`,
                                ephemeral: true
                            });
                        }
                    } );
                    

                // Not valid
                } else {

                    // Reply
                    return await interaction.reply({
                        content: `Unfortunately, the link you provided (${link}) is invalid. Please submit another one.`,
                        ephemeral: true
                    });
                }
            }

        /************** UPDATE ***************/
        /************** UPDATE ***************/
        /************** UPDATE ***************/
        } else if (interaction.options.getSubcommand() === 'update') {

            // Do not allow others to make edits
            if ( interaction.user.id != ARISTOCLES_USER_ID ) {

                // Reply
                return await interaction.reply({
                    content: `Sorry, but you do not have permission to update a server link. If you want to update a link, submit your request in the C&C Rivals Resources server.\n${RESOURCE_SERVER_LINK}`,
                    ephemeral: true
                });

            // If bot dev, then update it
            } else {

                // Get the info
                const link = interaction.options.getString('link');
                const code = link.replace( pf, '' ).trim();
                const type = interaction.options.getString('type');
                var value = interaction.options.getString('value');

                // Make sure the link is a discord link
                if ( !link.startsWith( pf ) ) {
                    return await interaction.reply({
                        content: `The link must start with "<${pf}>"`,
                        ephemeral: true
                    });
                }

                // Validate the new link
                if ( type == 'link' ) {
                    if ( !value.startsWith( pf ) ) {
                        return await interaction.reply({
                            content: `The new link must start with "<${pf}>"`,
                            ephemeral: true
                        });
                    }

                    // Validate the new link
                    const newInvite = await isValidInvite( value ); // TODO: MARKING
                    if ( newInvite ) {

                        // Check if it expires
                        const expires = newInvite.expires_at;

                        // Is it a permanent invite?
                        if ( expires != null ) {
                            return await interaction.reply({
                                content: `Uh oh! The link you provided is only temporary. Please provide a permanent invite link.`,
                                ephemeral: true
                            });
                        }
                    } else {
                        return await interaction.reply({
                            content: `Unfortunately, the new link you provided (${value}) is invalid. Please submit another one.`,
                            ephemeral: true
                        });
                    }
                }

                // First check if the server link exists
                var linkOnFile = '';
                servers( 'exists', { link: code }, async function( result ) {
                    linkOnFile = result;
                    if ( linkOnFile == 'No results found' ) {
                        return await interaction.reply({
                            content: `A link for this server does not exist in our database:\n${link}`,
                            ephemeral: true
                        });
                    }

                    // Update the database
                    try {
                        if ( type == 'link' ) {
                            value = value.replace( pf, '' ).trim();
                        // } else if ( type == 'name' ) {
                            // value = value.replace( /[^\w\& ]/g, ' ' );
                            // value = value.replace( /[^\w\&\-\+\!\@\#\$\%\(\)\_\=\' ]/g, ' ' );
                        }
                        var updated = '';
                        servers( 'update', { link: code, type: type, value: value }, async function( result ) {
                            updated = result;
                            if ( updated == 'success' ) {
                                // TODO: Show how it should appear with description
                                if ( type == 'link' ) {
                                    link = value;
                                }
                                return await interaction.reply(`You updated the following server link: ${link}`);
                            } else {
                                var inclErr = '';
                                if ( updated.includes( 'ER_TRUNCATED_WRONG_VALUE_FOR_FIELD' ) ) {
                                    inclErr = ' (ERROR: Incorrect String Value)';
                                }
                                return await interaction.reply({
                                    content: `Oops! Something went wrong with the value you provided${inclErr}. Please contact Aristocles (aka Gandhi) on the C&C Rivals Resources server so he can fix the issue.`,
                                    ephemeral: true
                                });
                            }
                        } );
                        
                    } catch ( err ) {
                        console.log( err );
                        return await interaction.reply({
                            content: `Oops! Something went wrong. Please contact Aristocles (aka Gandhi) on the C&C Rivals Resources server so he can fix the issue.`,
                            ephemeral: true
                        });
                    }
                } );
            }

        /************** REMOVE ***************/
        /************** REMOVE ***************/
        /************** REMOVE ***************/
        } else if (interaction.options.getSubcommand() === 'remove') {

            // Do not allow others to remove links
            if (interaction.user.id != ARISTOCLES_USER_ID) {

                // Reply
                return await interaction.reply({
                    content: `Sorry, but you do not have permission to remove a server link. If you want to remove a link, submit your request in the C&C Rivals Resources server.\n${RESOURCE_SERVER_LINK}`,
                    ephemeral: true
                });

            // If bot dev, then remove it
            } else {

                // Get the link
                const link = interaction.options.getString('link');
                const code = link.replace( pf, '' ).trim();

                // Make sure the link is a discord link
                if ( !link.startsWith( pf ) ) {
                    return await interaction.reply({
                        content: `The link must start with "<${pf}>"`,
                        ephemeral: true
                    });
                }

                // First check if the server link already exists
                var linkOnFile = '';
                servers( 'exists', { link: code }, async function( result ) {
                    linkOnFile = result;
                    if ( linkOnFile == 'No results found' ) {
                        return await interaction.reply({
                            content: `Good news! This server invite does not exist in our database:\n${link}`,
                            ephemeral: true
                        });
                    }

                    // Update the database
                    try {
                        var added = false;
                        servers( 'remove', { link: code }, async function( result ) {
                            added = result;
                            if ( added ) {
                                return await interaction.reply(`Aww shucks! You have removed the following server from the bot's database: ${link}`);
                            } else {
                                return await interaction.reply({
                                    content: `Oops! Something went wrong with the link you provided. Please contact Aristocles (aka Gandhi) on the C&C Rivals Resources server so he can fix the issue.`,
                                    ephemeral: true
                                });
                            }
                        } );
                        
                    } catch ( err ) {
                        console.log( err );
                        return await interaction.reply({
                            content: `Oops! Something went wrong. Please contact Aristocles (aka Gandhi) on the C&C Rivals Resources server so he can fix the issue.`,
                            ephemeral: true
                        });
                    }
                } );
            }

        }

        // Command failed
        } catch (e) {
            await interaction.reply(`:x: Failed to fetch ${commandName}!`);
            return console.error(e);
        }
    }
};