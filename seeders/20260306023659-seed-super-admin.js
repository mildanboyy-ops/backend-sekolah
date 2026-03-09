'use strict';

const bcrypt = require('bcrypt');

module.exports = {
  async up(queryInterface) {

    const password = await bcrypt.hash("123456", 10);

    await queryInterface.bulkInsert('user', [

      {
        name: "Super Admin",
        email: "superadmin@gmail.com",
        password: password,
        role_id: 1,
        school_id: null,
        createdAt: new Date(),
        updatedAt: new Date()
      }

    ]);

  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('user', null, {});
  }
};