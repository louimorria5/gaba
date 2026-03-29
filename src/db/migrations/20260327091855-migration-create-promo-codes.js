'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('promo_codes', {
            id: {
                type: Sequelize.UUID,
                allowNull: false,
                unique: true,
                primaryKey: true,
                defaultValue: Sequelize.UUIDV4,
            },
            code: {
                type: Sequelize.STRING(10),
                allowNull: false,
                unique: true,
            },
            discount: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            activation_limit: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            expires_at: {
                type: Sequelize.DATE,
                allowNull: false,
            },
            created_at: {
                allowNull: false,
                type: Sequelize.DATE,
                defaultValue: Sequelize.NOW,
            },
            updated_at: {
                allowNull: false,
                type: Sequelize.DATE,
                defaultValue: Sequelize.NOW,
            },
        });
    },

    async down(queryInterface) {
        await queryInterface.dropTable('promo_codes');
    },
};
