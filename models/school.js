'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {

  class School extends Model {

    static associate(models) {
      School.hasMany(models.User, {
        foreignKey: "school_id"
      });
    }

  }

  School.init({
    name: DataTypes.STRING,
    address: DataTypes.STRING,
    created_by: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'School',
    tableName: "school"
  });

  return School;
};