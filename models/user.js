'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {

  class User extends Model {

    static associate(models) {

      User.belongsTo(models.Role, {
        foreignKey: "role_id"
      });

      User.belongsTo(models.School, {
        foreignKey: "school_id"
      });

    }

  }

  User.init({
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    password: DataTypes.STRING,
    role_id: DataTypes.INTEGER,
    school_id: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'User',
    tableName: "user"
  });

  return User;
};