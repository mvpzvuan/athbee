const config = require('../../config');
const providers = config.providers;
const crypto = require('crypto');
const bcrypt = require('bcrypt');
const moment = require('moment');

module.exports = function(sequelize, DataTypes) {
  const news_items = sequelize.define(
    'news_items',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

title: {
        type: DataTypes.TEXT,

      },

url: {
        type: DataTypes.TEXT,

      },

source: {
        type: DataTypes.TEXT,

      },

source_type: {
        type: DataTypes.ENUM,

        values: [

"marketaux",

"gnews",

"rss"

        ],

      },

published_at: {
        type: DataTypes.DATE,

      },

category: {
        type: DataTypes.ENUM,

        values: [

"CentralBank",

"Earnings",

"Macro",

"Company",

"Markets",

"Policy",

"Other"

        ],

      },

priority: {
        type: DataTypes.ENUM,

        values: [

"High",

"Medium",

"Low"

        ],

      },

urgency_reason: {
        type: DataTypes.TEXT,

      },

summary: {
        type: DataTypes.TEXT,

      },

bullets: {
        type: DataTypes.TEXT,

      },

sentiment: {
        type: DataTypes.ENUM,

        values: [

"positive",

"negative",

"neutral"

        ],

      },

impact_score: {
        type: DataTypes.INTEGER,

      },

confidence: {
        type: DataTypes.DECIMAL,

      },

language: {
        type: DataTypes.TEXT,

      },

translation_note: {
        type: DataTypes.TEXT,

      },

duplicates_cluster_id: {
        type: DataTypes.TEXT,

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

  news_items.associate = (db) => {

    db.news_items.belongsTo(db.users, {
      as: 'createdBy',
    });

    db.news_items.belongsTo(db.users, {
      as: 'updatedBy',
    });
  };

  return news_items;
};

