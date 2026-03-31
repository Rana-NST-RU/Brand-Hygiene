const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Brand = require('./brand.model');

const Colors = sequelize.define('Colors', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  brand_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'brands', key: 'id' } },
  primary_color: { type: DataTypes.STRING, allowNull: true },
  secondary_color: { type: DataTypes.STRING, allowNull: true },
  tertiary_color: { type: DataTypes.STRING, allowNull: true },
}, {
  tableName: 'colors',
  timestamps: false,
});

Brand.hasOne(Colors, { foreignKey: 'brand_id', as: 'colors' });
Colors.belongsTo(Brand, { foreignKey: 'brand_id' });

module.exports = Colors;
