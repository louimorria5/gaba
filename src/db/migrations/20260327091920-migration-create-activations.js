'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('activations', {
            id: {
                type: Sequelize.UUID,
                allowNull: false,
                unique: true,
                primaryKey: true,
                defaultValue: Sequelize.UUIDV4,
            },
            promo_code_id: {
                type: Sequelize.UUID,
                allowNull: false,
                references: {
                    model: {
                        tableName: 'promo_codes',
                    },
                    key: 'id',
                    onDelete: 'CASCADE',
                    onUpdate: 'CASCADE',
                },
            },
            email: {
                type: Sequelize.STRING,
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

        await queryInterface.addIndex(
            'activations',
            ['promo_code_id', 'email'],
            {
                unique: true,
                name: 'unique_promo_code_email',
            },
        );
    },

    async down(queryInterface) {
        await queryInterface.dropTable('activations');
    },
};
