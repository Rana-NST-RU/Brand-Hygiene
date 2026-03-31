const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Brand = sequelize.define('Brand', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  logo: { type: DataTypes.TEXT, allowNull: true },
  icon: { type: DataTypes.TEXT, allowNull: true },
  avatar: { type: DataTypes.TEXT, allowNull: true },
  typography: { type: DataTypes.STRING, allowNull: true },
  about_brand: { type: DataTypes.TEXT, allowNull: true },
}, {
  tableName: 'brands',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

module.exports = Brand;
