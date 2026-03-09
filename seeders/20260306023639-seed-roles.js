'use strict';

module.exports = {
  async up(queryInterface) {

    await queryInterface.bulkInsert('role', [

      {
        name: "super_admin",
        createdAt: new Date(),
        updatedAt: new Date()
      },

      {
        name: "admin",
        createdAt: new Date(),
        updatedAt: new Date()
      },

      {
        name: "guru",
        createdAt: new Date(),
        updatedAt: new Date()
      },

      {
        name: "siswa",
        createdAt: new Date(),
        updatedAt: new Date()
      }

    ]);

  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('role', null, {});
  }
};