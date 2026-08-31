// Imports
const mysql = require('mysql');


/** 
 * Update settings and retrieve status
 * data: {
 *  guildId,
 *  welcomeStatus,
 *  welcomeChannelId,
 *  joinLeaveStatus,
 *  roleUpdatesStatus, 
 *  notificationsChannelId, 
 *  userId
 * }
 */
async function settings( setting, data, callback ) {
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

    // Get the current date
    var date = new Date();

    // Are we getting the status or just checking if the record exists?
    var allFields = 'date, guild_id, welcome_status, welcome_channel_id, join_leave_status, role_updates_status, notifications_channel_id, user_id';

    // The query
    let searchQuery = `SELECT ${allFields} FROM rivals_settings WHERE guild_id = "${data.guildId}";`;

    // Search the database
    connection.query( searchQuery, async function( searchError, rows ) {
        if ( searchError ) {
            callback( searchError.toString() );
            connection.end();
        }

        // If it does not exist and we are looking for the status, return false
        if ( rows.length == 0 && setting == 'status' ) {
            callback( 'No results found.' );
            connection.end();

        // If it does exist and we only want the status
        } else if ( rows.length > 0 && setting == 'status' ) {
            var getData = [];
            for( i=0 ; i < rows.length ; i++ ) {
                getData.push( rows[i] );
            }
            callback( JSON.stringify( getData ) );
            connection.end();

        // If it does not exist, then add one
        } else if ( rows.length == 0 ) {

            // Handle null
            if ( setting == 'welcome' ) {
                data.joinLeaveStatus = 0;
                data.roleUpdatesStatus = 0;
                data.notificationsChannelId = 0;
            } else {
                data.welcomeStatus = 0;
                // data.notificationsChannelId = '';
            }

            // Get the data we want
            const tableData = [
                date,
                data.guildId,
                data.welcomeStatus || 0,
                data.welcomeChannelId || 0,
                data.joinLeaveStatus || 0,
                data.roleUpdatesStatus || 0,
                data.notificationsChannelId || 0,
                data.userId
            ];
            // console.log( tableData ); return;

            // The query
            let insertQuery = `INSERT INTO rivals_settings(${allFields}) VALUES (?, ?, ?, ?, ?, ?, ?, ?);`;

            // Insert row
            connection.query( insertQuery, tableData, async function( insertError, rows ) {
                if ( insertError ) {
                    console.log( insertError );
                    callback( insertError.toString() );
                }
                callback( 'success' );
                connection.end();
            });

        // If it exists, update it
        } else {

            // Start a new query to update
            var updateQuery;
            if ( setting == 'welcome' ) {
                updateQuery = `UPDATE rivals_settings SET welcome_status = "${data.welcomeStatus}", welcome_channel_id = "${data.welcomeChannelId}" WHERE guild_id = "${data.guildId}"`;
            } else {
                updateQuery = `UPDATE rivals_settings SET join_leave_status = "${data.joinLeaveStatus}", role_updates_status = "${data.roleUpdatesStatus}", notifications_channel_id = "${data.notificationsChannelId}" WHERE guild_id = "${data.guildId}"`;
            }

            // Count usage from user
            connection.query( updateQuery, async function( updateError, rows ) {
                if ( updateError ) {
                    callback( updateError.toString() );
                }
                callback( 'success' );
                connection.end();
            });
        }
    });
  });

  // We're all done.
  return;
}

/**
 * Check on a single server setting
 * setting = 'welcome' | 'joinLeave' | 'roleUpdates'
 */
async function setting( guildId, setting, callback ) {
    // console.log('Attempting to access database...');

    // Create the connection
    var connection = mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME,
        multipleStatements: true, connectTimeout: 10000 // 10 seconds
    });

    // Connect to the database
    connection.connect(err => {
        if (err) {
            console.error('Error connecting to the database: ' + err.stack);
            // callback('Error connecting to the database');
            callback(JSON.stringify({ error: 'Error connecting to the database' }));
            return;
        }

        // Determine the fields to query
        let fields = '';
        switch (setting) {
            case 'welcome':
                fields = 'guild_id, welcome_status, welcome_channel_id';
                break;
            case 'joinLeave':
                fields = 'guild_id, join_leave_status, notifications_channel_id';
                break;
            case 'roleUpdates':
                fields = 'guild_id, role_updates_status, notifications_channel_id';
                break;
            default:
                fields = 'guild_id, welcome_status, welcome_channel_id, join_leave_status, role_updates_status, notifications_channel_id';
                break;
        }

        // The query
        const searchQuery = `SELECT ${fields} FROM rivals_settings WHERE guild_id = ?`;

        // Query the database
        connection.query(searchQuery, [guildId], (searchError, rows) => {
            connection.end(); // Ensure the connection is closed

            if (searchError) {
                console.error('Error executing query: ' + searchError.stack);
                // callback(searchError.toString());
                callback(JSON.stringify({ error: searchError.toString() }));
                return;
            }

            // No results
            if (rows.length === 0) {
                // callback('No results found.');
                callback(JSON.stringify({ error: 'No results found.' }));
                return;
            }

            // Return results
            callback(JSON.stringify(rows));
        });
    });
}

// Exports
module.exports = {
  settings,
  setting
};