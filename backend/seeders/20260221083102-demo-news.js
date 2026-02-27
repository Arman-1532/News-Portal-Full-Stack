'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Dynamically find user IDs to handle auto-increment changes between seed runs
    const users = await queryInterface.sequelize.query(
      `SELECT id, email FROM Users;`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    // Fallbacks just in case Users aren't found
    const adminUser = users.find(u => u.email === 'admin@newsportal.com');
    const editorUser = users.find(u => u.email === 'editor@newsportal.com');

    const author1Id = adminUser ? adminUser.id : 1;
    const author2Id = editorUser ? editorUser.id : 2;

    return queryInterface.bulkInsert('News', [
      {
        title: 'Quantum Supremacy Achieved Locally',
        content: 'Researchers at the local tech hub have reportedly run an algorithm on a quantum machine in mere seconds, a task that would take classical supercomputers millennia.\n\nThis breakthrough is expected to revolutionize everything from cryptography to advanced material science, paving the way for a tech boom in the region.',
        category: 'Technology',
        image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80',
        authorId: author1Id, // Abdullah
        createdAt: new Date(Date.now() - 86400000 * 2),
        updatedAt: new Date(Date.now() - 86400000 * 2)
      },
      {
        title: 'Global Markets Rally on AI Optimism',
        content: 'Major indices hit record highs today as investors poured capital into artificial intelligence startups.\n\nAnalysts predict that the next five years will see unprecedented growth in automation vectors, heavily influencing both tech blue chips and emerging market funds.',
        category: 'Business',
        image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80',
        authorId: author2Id, // Arman
        createdAt: new Date(Date.now() - 86400000 * 1),
        updatedAt: new Date(Date.now() - 86400000 * 1)
      },
      {
        title: 'City Marathon Sees Record Turnout',
        content: 'Over 50,000 runners participated in the annual City Marathon this crisp Sunday morning. The event not only promoted fitness but also raised over $2 million for local charities.\n\nThe winner finished with an astounding time of 2:08:45.',
        category: 'Sports',
        image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&q=80',
        authorId: author1Id, // Abdullah
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], { ignoreDuplicates: true }); // prevent inserting duplicates if seeder is run multiple times
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete('News', null, {});
  }
};
