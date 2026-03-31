const Brand = require('../models/brand.model');
const Colors = require('../models/colors.model');

const create = async (data) => {
  const brand = await Brand.create({
    name: data.name,
    logo: data.logo || null,
    icon: data.icon || null,
    avatar: data.avatar || null,
    typography: data.typography || null,
    about_brand: data.about_brand || null,
  });

  if (data.colors) {
    await Colors.create({
      brand_id: brand.id,
      primary_color: data.colors.primary || null,
      secondary_color: data.colors.secondary || null,
      tertiary_color: data.colors.tertiary || null,
    });
  }

  return findById(brand.id);
};

const findById = async (id) => {
  return Brand.findByPk(id, { include: [{ model: Colors, as: 'colors' }] });
};

const findByName = async (name) => {
  return Brand.findOne({ 
    where: { name }, 
    include: [{ model: Colors, as: 'colors' }] 
  });
};

module.exports = { create, findById, findByName };
