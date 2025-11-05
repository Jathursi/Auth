const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',           // Changed from 'postgres'
    port: process.env.DB_PORT || 3306,
    logging: false,
    dialectOptions: {
      // XAMPP MySQL sometimes needs this
      connectTimeout: 10000,
    },
  }
);

module.exports = sequelize;