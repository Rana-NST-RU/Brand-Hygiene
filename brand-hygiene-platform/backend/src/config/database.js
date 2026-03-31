const { Sequelize } = require('sequelize');
const env = require('./env');

let sequelize;

if (env.databaseUrl) {
  // Use connection URL if provided (PostgreSQL)
  sequelize = new Sequelize(env.databaseUrl, {
    dialect: 'postgres',
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    },
    logging: false,
  });
} else {
  // Fallback to individual vars if needed
  sequelize = new Sequelize(
    env.db.name,
    env.db.user,
    env.db.password,
    {
      host: env.db.host || 'localhost',
      port: env.db.port || 3306,
      dialect: 'mysql',
      logging: false,
    }
  );
}

module.exports = sequelize;
