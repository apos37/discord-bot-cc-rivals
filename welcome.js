// Imports
const { nodCommandersWebhook, gdiCommandersWebhook } = require("./data/commanders.js");
const welcomeMessages = require("./data/welcome-messages.js");

// Function to send welcome from webhook persons
function welcome( member, faction, channel ) {
  // Get a random person
  var arrayData = [];
  if (faction == 'N') {
    arrayData = nodCommandersWebhook;
  } else {
    arrayData = gdiCommandersWebhook;
  }
  var person = arrayData[(Math.floor(Math.random() * arrayData.length))];

  // Create a new webhook
  channel.createWebhook(person)
    .then(async webhook => {

      // Get a random message
      var welcomeMessage = welcomeMessages[(Math.floor(Math.random() * welcomeMessages.length))];

      // User name
      var userName = `<@${member.id}>`;

      // Replace strings
      if ( welcomeMessage.includes( '{{user}}')) {
        welcomeMessage = welcomeMessage.replace( '{{user}}', userName);
      } else if ( welcomeMessage.includes( '{{user_or_commander}}')) {
        // var nameChoices = [
        //   member.displayName,
        //   'Commander',
        //   'Noob'
        // ];
        // var nameChoice = nameChoices[(Math.floor(Math.random() * nameChoices.length))];
        // welcomeMessage = welcomeMessage.replace( '{{user_or_commander}}', nameChoice);
        welcomeMessage = welcomeMessage.replace( '{{user_or_commander}}', userName );
      }
      
      // Send the message
      await webhook.send(welcomeMessage);
      return webhook;
    })
    .then(async webhook => {

      // Delete the webhook
      await webhook.delete();
      return webhook;
    })
    .catch(console.error);
}

module.exports = welcome;