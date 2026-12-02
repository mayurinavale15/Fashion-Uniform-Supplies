import { useEffect, useState } from "react";

const emptyForm = {
  name: "",
  brand: "",
  price: "",
  category: "",
  unit: "Per Piece",
  description: "",
  image: "",
  imageFile: null,
  status: "Active",
};

// Helper function to resolve backend relative paths
const getImageUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http") || path.startsWith("blob:")) return path;

  const baseUrl = import.meta.env.VITE_API_URL
    ? import.meta.env.VITE_API_URL.replace("/api/v1", "")
    : "http://localhost:5000"; // Fallback URL if env is missing

  return `${baseUrl}${path}`;
};

const ProductModal = ({
  isOpen,
  product,
  categories,
  onClose,
  onSave,
  saving,
}) => {
  const [form, setForm] = useState(emptyForm);
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || "",
        brand:
          typeof product.brand === "string"
            ? product.brand
            : product.brand?.name || "",
        price: product.price || "",
        category: product.category?._id || product.category || "",
        unit: product.unit || "Per Piece",
        description: product.description || "",
        image: product.image || "",
        imageFile: null,
        status: product.status || "Active",
      });
      // Wrap product.image with getImageUrl helper
      setImagePreview(product.image ? getImageUrl(product.image) : "");
    } else {
      setForm({
        ...emptyForm,
        category: categories[0]?._id || "",
      });
      setImagePreview("");
    }
  }, [product, isOpen, categories]);

  if (!isOpen) {
    return null;
  }

  const isEdit = Boolean(product);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);
    setForm((previous) => ({ ...previous, imageFile: file }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.description.trim() || !form.category) {
      return;
    }

    onSave({
      ...form,
      name: form.name.trim(),
      brand: form.brand.trim(),
      description: form.description.trim(),
      price:
        form.price === "" || form.price === null || form.price === undefined
          ? 0
          : Number(form.price),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#211711]/55 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-[0_20px_50px_rgba(36,24,18,0.12)]">
        {/* Modal Header */}
        <div className="flex items-center justify-between bg-[#6A1F13] px-6 py-4 rounded-t-2xl">
          <h2 className="text-base font-bold text-white">
            {isEdit ? "Edit Product" : "Add New Product"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-6 w-6 items-center justify-center rounded-full text-lg text-white/80 transition hover:bg-white/10 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {/* Product Image */}
          <div>
            <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#655B56]">
              PRODUCT IMAGE
            </label>
            <label className="group flex cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-[#E7DDD4] bg-white transition hover:border-[#9A5303]">
              {imagePreview ? (
                <div className="relative h-28 w-full">
                  <img
                    src={imagePreview}
                    alt="Product preview"
                    className="h-full w-full object-contain"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#211711]/40 opacity-0 transition group-hover:opacity-100">
                    <span className="text-xs font-semibold text-white">
                      Change Image
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex h-24 flex-col items-center justify-center">
                  <span className="text-2xl">📷</span>
                  <span className="mt-1 text-xs font-medium text-[#655B56]">
                    Click to upload
                  </span>
                </div>
              )}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          </div>

          {/* Product Name */}
          <div>
            <label
              htmlFor="product-name"
              className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#655B56]"
            >
              PRODUCT NAME *
            </label>
            <input
              id="product-name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Cotton Shirt"
              required
              className="w-full rounded-xl border border-[#E7DDD4] px-3.5 py-2 text-xs text-[#211711] outline-none transition placeholder:text-[#A0938C] focus:border-[#9A5303]"
            />
          </div>

          {/* Price & Category Row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="product-price"
                className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#655B56]"
              >
                PRICE (₹)
              </label>
              <input
                id="product-price"
                name="price"
                type="number"
                min="0"
                value={form.price}
                onChange={handleChange}
                placeholder="0"
                className="w-full rounded-xl border border-[#E7DDD4] px-3.5 py-2 text-xs text-[#211711] outline-none transition placeholder:text-[#A0938C] focus:border-[#9A5303]"
              />
            </div>

            <div>
              <label
                htmlFor="product-category"
                className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#655B56]"
              >
                CATEGORY
              </label>
              <select
                id="product-category"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-[#E7DDD4] bg-white px-3.5 py-2 text-xs text-[#211711] outline-none transition focus:border-[#9A5303]"
              >
                <option value="" disabled>
                  Select category
                </option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Brand & Unit Row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="product-brand"
                className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#655B56]"
              >
                BRAND
              </label>
              <input
                id="product-brand"
                name="brand"
                value={form.brand}
                onChange={handleChange}
                placeholder="e.g. LocalWeave"
                className="w-full rounded-xl border border-[#E7DDD4] px-3.5 py-2 text-xs text-[#211711] outline-none transition placeholder:text-[#A0938C] focus:border-[#9A5303]"
              />
            </div>

            <div>
              <label
                htmlFor="product-unit"
                className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#655B56]"
              >
                UNIT
              </label>
              <select
                id="product-unit"
                name="unit"
                value={form.unit}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#E7DDD4] bg-white px-3.5 py-2 text-xs text-[#211711] outline-none transition focus:border-[#9A5303]"
              >
                <option value="Per Piece">Per Piece</option>
                <option value="Per Pack">Per Pack</option>
                <option value="Per Box">Per Box</option>
                <option value="Per Set">Per Set</option>
                <option value="Per Kg">Per Kg</option>
                <option value="Per Litre">Per Litre</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="product-description"
              className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#655B56]"
            >
              DESCRIPTION *
            </label>
            <textarea
              id="product-description"
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              required
              placeholder="Detailed product description..."
              className="w-full resize-none rounded-xl border border-[#E7DDD4] px-3.5 py-2 text-xs text-[#211711] outline-none transition placeholder:text-[#A0938C] focus:border-[#9A5303]"
            />
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#9A5303] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#804402] disabled:opacity-60"
            >
              {saving ? "Saving..." : isEdit ? "Save Changes" : "Add Product"}
            </button>

            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-xl bg-[#F0ECE7] px-4 py-2.5 text-xs font-semibold text-[#655B56] transition hover:bg-[#E5DFD7] disabled:opacity-60"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
