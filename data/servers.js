// Imports
const mysql = require('mysql');
const fetch = require('node-fetch');


/** 
 * Server Data
 * data: {
 *  keywords, 
 *  guildId, 
 *  link, 
 *  name, 
 *  desc, 
 *  userId, 
 *  pending
 * }
 */
async function servers( action, data, callback ) {
  // console.log('Attempting to access database...');

  // Create the connection
  var connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    multipleStatements: true
  });

  // Connect to the database
  connection.connect( async function( err ) {
    if ( err ) {
      console.error( 'error connecting: ' + err.stack) ;
      return;
    }

    // Log connected
    // console.log( 'Connected as id ' + connection.threadId );

    /************** COUNT ***************/
    /************** COUNT ***************/
    /************** COUNT ***************/
    if ( action == 'count' ) {

      // Start a new query to count usage
      let countQuery = `SELECT COUNT(*) AS serverCount FROM rivals_servers`;

      // Count usage from user
      connection.query( countQuery, [], async function( countError, rows ) {
        if ( countError ) {
          console.log( countError.toString() );
          callback( countError.toString() );
        }
        // console.log( rows );
        callback( rows[0].serverCount.toString() );
        connection.end();
      });

    /************** EXISTS ***************/
    /************** EXISTS ***************/
    /************** EXISTS ***************/
    } else if ( action == 'exists' ) {

      // The query
      var existsQuery;
      if ( data.guildId != undefined ) {
        existsQuery = `SELECT guild_id, link FROM rivals_servers WHERE guild_id = "${data.guildId}";`;
      } else {
        existsQuery = `SELECT link FROM rivals_servers WHERE link = "${data.link}";`;
      }

      // Insert row
      connection.query( existsQuery, async function( existsError, rows ) {
        if ( existsError ) {
          console.log( existsError );
          callback( false );
        }
        if ( rows.length > 0 ) {
          callback( rows[0].link );
        } else {
          callback( 'No results found' );
        }
        connection.end();
      });

    /************** GET ***************/
    /************** GET ***************/
    /************** GET ***************/
    } else if ( action == 'get' ) {

      // The query
      let getQuery = `SELECT guild_id, link, name, description FROM rivals_servers WHERE guild_id = "${data.keyword}" OR link = "${data.keyword}" OR name LIKE "%${data.keyword}%" OR description LIKE "%${data.keyword}%";`;

      // Insert row
      connection.query( getQuery, async function( getError, rows ) {
        if ( getError ) {
          callback( getError.toString() );
        }
        if ( rows.length > 0 ) {
          var getData = [];
          for( i=0 ; i < rows.length ; i++ ) {
            getData.push( rows[i] );
          }
          callback( JSON.stringify( getData ) );
        } else {
          callback( 'No results found' );
        }
        connection.end();
      });

    /************** ADD ***************/
    /************** ADD ***************/
    /************** ADD ***************/
    } else if ( action == 'add' ) {

      // Get the data we want
      var date = new Date();
      const tableData = [
        date,
        data.guildId,
        data.link,
        data.name,
        data.desc,
        data.userId,
        data.pending
      ];

      // The query
      let insertQuery = `INSERT INTO rivals_servers(date, guild_id, link, name, description, user_id, pending) VALUES (?, ?, ?, ?, ?, ?, ?);`;

      // Insert row
      connection.query( insertQuery, tableData, async function( insertError, rows ) {
        if ( insertError ) {
          console.log( insertError );
          callback( false );
        }
        callback( true );
        connection.end();
      });

    /************** UPDATE ***************/
    /************** UPDATE ***************/
    /************** UPDATE ***************/
    } else if ( action == 'update' ) {

      // Start a new query to update
      var updateQuery;
      if ( data.type == 'link' ) {
        updateQuery = `UPDATE rivals_servers SET link = "${data.value}" WHERE link = "${data.link}"`;
      } else if ( data.type == 'name' ) {
        updateQuery = `UPDATE rivals_servers SET name = "${data.value}" WHERE link = "${data.link}"`;
      } else {
        updateQuery = `UPDATE rivals_servers SET description = "${data.value}" WHERE link = "${data.link}"`;
      }

      // Count usage from user
      connection.query( updateQuery, async function( updateError, rows ) {
        if ( updateError ) {
          callback( updateError.toString() );
        }
        callback( 'success' );
        connection.end();
      });

    /************** REMOVE ***************/
    /************** REMOVE ***************/
    /************** REMOVE ***************/
    } else if ( action == 'remove' ) {

      // The query
      let deleteQuery = `DELETE FROM rivals_servers WHERE link = "${data.link}";`;

      // Insert row
      connection.query( deleteQuery, async function( deleteError, rows ) {
        if ( deleteError ) {
			    console.log( deleteError );
			    callback( false );
        }
        callback( true );
        connection.end();
      });
    }
  });

  // We're all done.
  return;
}


/**
 * Check if a link is valid
 */
async function isValidInvite( link ) {
  // Log usage
  // console.log( 'Using isValidInvite()...' );

  // Discord prefix
  const pf = 'https://discord.gg/';

  // Get the link code
  const code = link.replace( pf, '' );

  // Store the json here
  var invite;

  // Get the link info
  await fetch( `https://discordapp.com/api/invite/${code}` )
      .then( ( res ) => {
        if ( res.ok ) {
          // console.log( 'Response ok for isValidInvite()' );
          return res.json();
        } else {
          // console.log( 'Bad response for isValidInvite()' );
          // console.log( res.status );
          // console.log( 'headers: ' );
          // console.log( res.headers.get( 'retry-after' ) );
          return { message: res.status, retry_after: res.headers.get('retry-after') };
        }
      } )
      .then( ( data ) => {
        // console.log( 'data: ' );
        // console.log( data );
        if ( data.message === 'Unknown Invite' ) {
           	invite = false;
        } else {
           	invite = data;
        }
      }
  );

  // Sucks to be you
  return invite;
}


/** 
 * The function used to request a new server be added
 */
async function requestNewServer( interaction, link, name, validationMsg ) {
	// Webhook URL:
	const url = process.env.REQUEST_TO_ADD_SERVER_WEBHOOK;

	// The user's name
	var userName = interaction.user.username;

  // name
  var optionalName = '';
  if ( name && name != '' ) {
    optionalName = `Name: ${name}\n`;
  }

	// Params
	var params = {
		content: `**New Server Request**\n\nThe user \`${userName}\` has requested a new server be added to the bot. ${validationMsg}\n\n${optionalName}${link}`
	};

	// Send the webhook
	try {
		fetch( url, {
			method: 'POST',
			headers: {
				'Content-type': 'application/json'
			},
			body: JSON.stringify( params )
		} ).then( res => {
			// console.log(res);
			return res;
		} )
	} catch (e) {
		console.log(e);
	}

	// All done.
	return;
}


// Exports
module.exports = {
  servers,
  isValidInvite,
  requestNewServer
};