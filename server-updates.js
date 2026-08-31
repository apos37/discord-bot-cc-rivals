// Imports
const fetch = require('node-fetch');
const { MESSAGE_COLOR } = require('./utility.js');

/** 
 * The function used in is to inform Aristocles when a server has added or removed the bot
 */
async function sendServerUpdate(guild, addOrRemove, servers) {
  // Items to include
  const items = [
    `**Server Name:** \`${guild.name}\``,
    `**Server ID:** \`${guild.id}\`\n`,
    `**Server Count:** \`${servers.length}\`\n`,
    `**Servers:**\n${servers.join('\n')}`,
  ];

  // Verbiage
  var title = '';
  if ( addOrRemove == 'add' ) {
    title = 'Added to a New Server';
  } else {
    title = 'Removed from Server';
  }

  // Params
  var params = {
    embeds: [
      {
        "title": "C&C Rivals Bot " + title,
        "description": `${items.join('\n')}`,
        "color": MESSAGE_COLOR,
        "thumbnail": {
          "url": guild.iconURL(),
        }
      }
    ]
  };

  // Webhook URL:
  const url = process.env.BOT_LOG_WEBHOOK;

  // Send the webhook
  try {
    fetch(url, {
      method: "POST",
      headers: {
        'Content-type': 'application/json'
      },
      body: JSON.stringify(params)
    }).then(res => {
      // console.log(res);
      return res;
    })
  } catch (e) {
    console.log(e);
  }

  // All done.
  return;
}

module.exports = sendServerUpdate;