// filepath: backend/migrations/20260222120000-add-unique-title-to-news.js
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Add a unique index on title to prevent duplicates in future
    await queryInterface.addIndex('News', ['title'], {
      unique: true,
      name: 'news_title_unique_idx'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeIndex('News', 'news_title_unique_idx');
  }
};

