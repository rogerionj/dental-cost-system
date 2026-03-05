const sequelize = require('../config/sequelize');

// Models will be imported here as they are created
// Example: const Procedure = require('./Procedure');

const db = {
  sequelize,
};

module.exports = db;
