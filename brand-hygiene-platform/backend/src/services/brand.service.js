const brandRepository = require('../repositories/brand.repository');

const createBrand = async (data) => {
  return brandRepository.create(data);
};

const getBrandById = async (id) => {
  return brandRepository.findById(id);
};

const getBrandByName = async (name) => {
  return brandRepository.findByName(name);
};

module.exports = { createBrand, getBrandById, getBrandByName };
