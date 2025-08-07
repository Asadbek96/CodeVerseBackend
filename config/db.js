const { Pool } = require('pg');

const pool = new Pool({
  // user: 'postgres',
  // host: 'localhost',
  // database: 'nodeapp_db',
  // password: 'admin',
  // port: 5432,
  
  connectionString:
    'postgresql://asadbek_e:sni7YuWRFUf5ENO3uppI5OMcZccB7XFr@dpg-d2a9j96uk2gs73akkusg-a.oregon-postgres.render.com/nodeapp_db_knhr',
  ssl: { rejectUnauthorized: false },
})

module.exports = pool