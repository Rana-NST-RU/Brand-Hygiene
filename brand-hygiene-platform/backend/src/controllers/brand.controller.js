const brandService = require('../services/brand.service');

exports.onboard = async (req, res, next) => {
  try {
    const brand = await brandService.createBrand(req.body);
    res.status(201).json({ success: true, data: brand });
  } catch (err) {
    next(err);
  }
};

exports.getByName = async (req, res, next) => {
  try {
    const brand = await brandService.getBrandByName(req.params.name);
    if (!brand) return res.status(404).json({ success: false, message: 'Brand not found' });
    res.json({ success: true, data: brand });
  } catch (err) {
    next(err);
  }
};
