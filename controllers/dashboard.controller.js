import Product from "../models/product.model.js";
import Category from "../models/category.model.js";

export const getDashboardStats = async (req, res) => {
  try {
    const [
      totalProducts,
      activeProducts,
      inactiveProducts,
      totalCategories,
      recentProducts,
      productsByCategoryAgg,
      priceAgg,
      cheapestProduct,
      costliestProduct,
    ] = await Promise.all([
      Product.countDocuments(),
      Product.countDocuments({ status: "Active" }),
      Product.countDocuments({ status: "Inactive" }),
      Category.countDocuments(),
      Product.find().sort({ createdAt: -1 }).limit(5).populate("category", "name"),
      Product.aggregate([
        { $group: { _id: "$category", count: { $sum: 1 } } },
        { $lookup: { from: "categories", localField: "_id", foreignField: "_id", as: "category" } },
        { $unwind: "$category" },
        { $project: { _id: 0, category: "$category.name", count: 1 } },
        { $sort: { count: -1 } },
      ]),
      Product.aggregate([{ $group: { _id: null, avgPrice: { $avg: "$price" } } }]),
      Product.findOne().sort({ price: 1 }).select("name price"),
      Product.findOne().sort({ price: -1 }).select("name price"),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        totalProducts,
        activeProducts,
        inactiveProducts,
        totalCategories,
        avgPrice: priceAgg[0]?.avgPrice ? Math.round(priceAgg[0].avgPrice) : 0,
        productsByCategory: productsByCategoryAgg,
        recentProducts,
        priceInsights: { cheapest: cheapestProduct, costliest: costliestProduct },
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch dashboard stats", error: error.message });
  }
};