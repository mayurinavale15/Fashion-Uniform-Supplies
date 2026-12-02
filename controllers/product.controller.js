import Product from "../models/product.model.js";
import { buildContactLinks } from "../utils/contactlinks.js";

export const createProduct = async (req, res) => {
  try {
    const { name, brand, category, price, unit, description, image, status } =
      req.body;
    const product = await Product.create({
      name,
      brand,
      category,
      price: price === "" || price === undefined || price === null ? 0 : price,
      unit,
      description,
      image,
      status,
    });
    const populated = await product.populate("category");

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: populated,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create product",
      error: error.message,
    });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const {
      search,
      brand,
      category,
      status,
      minPrice,
      maxPrice,
      page = 1,
      limit = 20,
      sort = "-createdAt",
    } = req.query;

    const filter = {};

    /*
     * Search
     *
     * Uses the Product text index.
     */
    if (search?.trim()) {
      filter.$text = {
        $search: search.trim(),
      };
    }

    /*
     * Brand
     */
    if (brand?.trim()) {
      filter.brand = {
        $regex: brand.trim(),
        $options: "i",
      };
    }

    /*
     * Category
     */
    if (category && category !== "All Categories") {
      filter.category = category;
    }

    /*
     * Status
     */
    if (status) {
      filter.status = status;
    }

    /*
     * Price range
     */
    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = {};

      if (minPrice !== undefined && minPrice !== "") {
        filter.price.$gte = Number(minPrice);
      }

      if (maxPrice !== undefined && maxPrice !== "") {
        filter.price.$lte = Number(maxPrice);
      }

      /*
       * Prevent an empty price object.
       */
      if (Object.keys(filter.price).length === 0) {
        delete filter.price;
      }
    }

    /*
     * Pagination
     *
     * Maximum 20 products per request.
     */
    const pageNum = Math.max(Number(page) || 1, 1);

    const limitNum = Math.min(Math.max(Number(limit) || 20, 1), 20);

    const skip = (pageNum - 1) * limitNum;

    /*
     * Fetch products and total count
     * in parallel.
     */
    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate("category", "name")
        .sort(sort)
        .skip(skip)
        .limit(limitNum),

      Product.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(total / limitNum);

    return res.status(200).json({
      success: true,

      count: products.length,

      total,

      totalPages,

      currentPage: pageNum,

      limit: limitNum,

      data: products,
    });
  } catch (error) {
    console.error("getAllProducts error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch products",
      error: error.message,
    });
  }
};

export const getPublicProducts = async (req, res) => {
  try {
    const { search, brand, category, page = 1, limit = 20 } = req.query;

    const filter = {
      status: "Active",
    };

    // Search
    if (search?.trim()) {
      filter.$text = {
        $search: search.trim(),
      };
    }

    // Brand filter
    if (brand?.trim()) {
      filter.brand = {
        $regex: brand.trim(),
        $options: "i",
      };
    }

    // Category filter
    if (category && category !== "all") {
      filter.category = category;
    }

    // Pagination
    const pageNum = Math.max(Number(page) || 1, 1);

    // Never allow the public API to return more than 20
    const limitNum = Math.min(Math.max(Number(limit) || 20, 1), 20);

    const skip = (pageNum - 1) * limitNum;

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate("category", "name")
        .sort("-createdAt")
        .skip(skip)
        .limit(limitNum),

      Product.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      count: products.length,
      total,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      limit: limitNum,
      data: products,
    });
  } catch (error) {
    console.error("getPublicProducts error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch products",
      error: error.message,
    });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("category");
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    return res.status(200).json({ success: true, data: product });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch product",
      error: error.message,
    });
  }
};

export const getPublicProductById = async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      status: "Active",
    }).populate("category", "name");
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    const contact = buildContactLinks(product);

    return res
      .status(200)
      .json({ success: true, data: { ...product.toObject(), contact } });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch product",
      error: error.message,
    });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    Object.assign(product, req.body);
    await product.save();
    await product.populate("category");

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update product",
      error: error.message,
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    await product.deleteOne();
    return res
      .status(200)
      .json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete product",
      error: error.message,
    });
  }
};
