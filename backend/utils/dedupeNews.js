// filepath: backend/utils/dedupeNews.js
require('dotenv').config();
const { sequelize } = require('../models');

(async () => {
  try {
    await sequelize.authenticate();
    console.log('DB connected — running dedupe...');

    const [before] = await sequelize.query(
      `SELECT title, COUNT(*) as cnt FROM News GROUP BY title HAVING cnt > 1;`
    );
    console.log('Duplicate title groups before:', before.length);
    if (before.length > 0) {
      // Delete duplicates keeping the row with the smallest id for each title
      const [result] = await sequelize.query(
        `DELETE n1 FROM News n1
         INNER JOIN News n2
         WHERE n1.id > n2.id
         AND n1.title = n2.title;`
      );
      console.log('Delete query result meta:', result);
    } else {
      console.log('No duplicates found — nothing to delete.');
    }

    const [after] = await sequelize.query(
      `SELECT title, COUNT(*) as cnt FROM News GROUP BY title HAVING cnt > 1;`
    );
    console.log('Duplicate title groups after:', after.length);

    // Show total news count for sanity
    const [total] = await sequelize.query(`SELECT COUNT(*) as total FROM News;`);
    console.log('Total news rows now:', total[0].total);

    await sequelize.close();
    process.exit(0);
  } catch (err) {
    console.error('Dedupe error:', err);
    process.exit(1);
  }
})();

