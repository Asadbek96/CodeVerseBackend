const { Pool } = require('pg');

const pool = new Pool({
  connectionString:
    'postgresql://asadbek_k:VkhYA49l1IxYp3ieIuGAIcPr0T2eDvfQ@dpg-d28b9nogjchc7395du5g-a.oregon-postgres.render.com/nodeapp_db',
  ssl: { rejectUnauthorized: false },
})

module.exports = pool