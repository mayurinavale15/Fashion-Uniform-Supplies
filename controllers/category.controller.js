import Category from "../models/category.model.js";

export const createCategory = async (req, res) => {
  try {
    const { name, description, image, status } = req.body;

    const existing = await Category.findOne({ name });
    if (existing) {
      return res.status(409).json({ success: false, message: "Category with this name already exists" });
    }

    const category = await Category.create({ name, description, image, status });

    return res.status(201).json({ success: true, message: "Category created successfully", data: category });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to create category", error: error.message });
  }
};

export const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: categories.length, data: categories });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch categories", error: error.message });
  }
};

export const getPublicCategories = async (req, res) => {
  try {
    const categories = await Category.find({ status: "Active" }).sort({ name: 1 });
    return res.status(200).json({ success: true, count: categories.length, data: categories });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch categories", error: error.message });
  }
};

export const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }
    return res.status(200).json({ success: true, data: category });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch category", error: error.message });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }

    if (req.body.name && req.body.name !== category.name) {
      const existing = await Category.findOne({ name: req.body.name });
      if (existing) {
        return res.status(409).json({ success: false, message: "Category with this name already exists" });
      }
    }

    Object.assign(category, req.body);
    await category.save();

    return res.status(200).json({ success: true, message: "Category updated successfully", data: category });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update category", error: error.message });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }
    await category.deleteOne();
    return res.status(200).json({ success: true, message: "Category deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to delete category", error: error.message });
  }
};

// 👇 NAYA FUNCTION — image upload ke liye
export const uploadCategoryImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No image file provided" });
    }

    const imageUrl = `/uploads/categories/${req.file.filename}`;

    return res.status(200).json({
      success: true,
      message: "Image uploaded successfully",
      // data: { imageUrl },
      data: { url: imageUrl },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Upload failed", error: error.message });
  }
};