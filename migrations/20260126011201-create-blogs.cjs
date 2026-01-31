"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("blogs", {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      title: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      content: {
        type: Sequelize.TEXT,
      },
      image_url: {
        type: Sequelize.STRING,
      },
      user_id: {
        type: Sequelize.UUID,
        references: {
          model: { tableName: "users" },
          key: "id",
        },
        allowNull: false,
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      createdAt: Sequelize.DATE,

      updatedAt: Sequelize.DATE,
    });
    // Añadir índice a 'user_id'
    await queryInterface.addIndex("blogs", ["user_id"]);
  },

  async down(queryInterface, Sequelize) {
    // Eliminar la tabla 'blogs'
    await queryInterface.dropTable("blogs");

    // Eliminar el índice (si lo has creado manualmente)
    await queryInterface.sequelize.query(`
      DROP INDEX IF EXISTS idx_user_id;
    `);
  },
};
