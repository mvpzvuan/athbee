const config = require('../../config');
const providers = config.providers;
const crypto = require('crypto');
const bcrypt = require('bcrypt');
const moment = require('moment');

module.exports = function(sequelize, DataTypes) {
  const raw_sources = sequelize.define(
    'raw_sources',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

source_name: {
        type: DataTypes.TEXT,

      },

url: {
        type: DataTypes.TEXT,

      },

published_at: {
        type: DataTypes.DATE,

      },

      importHash: {
        type: DataTypes.STRING(255),
        allowNull: true,
        unique: true,
      },
    },
    {
      timestamps: true,
      paranoid: true,
      freezeTableName: true,
    },
  );

  raw_sources.associate = (db) => {

    db.raw_sources.belongsTo(db.users, {
      as: 'createdBy',
    });

    db.raw_sources.belongsTo(db.users, {
      as: 'updatedBy',
    });
  };

  return raw_sources;
};

