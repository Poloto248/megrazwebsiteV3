const { Client } = require('pg');

const client = new Client({
  host: 'localhost',
  user: 'postgres',
  password: '1',
  database: 'megraz',
  port: 5432
});

client.connect()
  .then(async () => {
    const res = await client.query("SELECT * FROM tickets WHERE id = '#۷۲۹۷۲' OR id = '#72972' OR id LIKE '%72972%'");
    console.log('TICKETS RESULT:', JSON.stringify(res.rows, null, 2));
    
    const msgs = await client.query("SELECT * FROM ticket_messages WHERE ticket_id = '#۷۲۹۷۲' OR ticket_id = '#72972' OR ticket_id LIKE '%72972%'");
    console.log('MESSAGES RESULT:', JSON.stringify(msgs.rows, null, 2));
    
    client.end();
  })
  .catch(err => {
    console.error('DB Connection Error:', err);
  });
