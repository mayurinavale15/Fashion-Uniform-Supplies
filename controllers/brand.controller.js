import Brand from "../models/brand.model.js";

export const createBrand = async (req, res) => {
  try {
    const { name, status } = req.body;

    const existing = await Brand.findOne({ name });
    if (existing) {
      return res.status(409).json({ success: false, message: "Brand with this name already exists" });
    }

    const brand = await Brand.create({ name, status });
    return res.status(201).json({ success: true, message: "Brand created successfully", data: brand });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to create brand", error: error.message });
  }
};

export const getAllBrands = async (req, res) => {
  try {
    const brands = await Brand.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: brands.length, data: brands });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch brands", error: error.message });
  }
};

export const getPublicBrands = async (req, res) => {
  try {
    const brands = await Brand.find({ status: "Active" }).sort({ name: 1 });
    return res.status(200).json({ success: true, count: brands.length, data: brands });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch brands", error: error.message });
  }
};

export const getBrandById = async (req, res) => {
  try {
    const brand = await Brand.findById(req.params.id);
    if (!brand) {
      return res.status(404).json({ success: false, message: "Brand not found" });
    }
    return res.status(200).json({ success: true, data: brand });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch brand", error: error.message });
  }
};

export const updateBrand = async (req, res) => {
  try {
    const brand = await Brand.findById(req.params.id);
    if (!brand) {
      return res.status(404).json({ success: false, message: "Brand not found" });
    }

    if (req.body.name && req.body.name !== brand.name) {
      const existing = await Brand.findOne({ name: req.body.name });
      if (existing) {
        return res.status(409).json({ success: false, message: "Brand with this name already exists" });
      }
    }

    Object.assign(brand, req.body);
    await brand.save();

    return res.status(200).json({ success: true, message: "Brand updated successfully", data: brand });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update brand", error: error.message });
  }
};

export const deleteBrand = async (req, res) => {
  try {
    const brand = await Brand.findById(req.params.id);
    if (!brand) {
      return res.status(404).json({ success: false, message: "Brand not found" });
    }
    await brand.deleteOne();
    return res.status(200).json({ success: true, message: "Brand deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to delete brand", error: error.message });
  }
};