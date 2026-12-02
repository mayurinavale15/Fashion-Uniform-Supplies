import { useEffect, useState, useRef } from "react";
import { X, Camera } from "lucide-react";

const emptyForm = {
  name: "",
  description: "",
  image: "",
  imageFile: null, // 👈 naya field — raw file track karne ke liye
  status: "Active",
};

const CategoryModal = ({ isOpen, category, onClose, onSave, saving }) => {
  const [form, setForm] = useState(emptyForm);
  const [imagePreview, setImagePreview] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (category) {
      setForm({
        name: category.name || "",
        description: category.description || "",
        image: category.image || "",
        imageFile: null,
        status: category.status || "Active",
      });
      setImagePreview(category.image || "");
    } else {
      setForm(emptyForm);
      setImagePreview("");
    }
  }, [category, isOpen]);

  if (!isOpen) return null;

  const isEdit = Boolean(category);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);
    setForm((prev) => ({ ...prev, imageFile: file })); // 👈 raw file save karo, image (URL) nahi
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSave({
      ...form,
      name: form.name.trim(),
      description: form.description.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[370px] bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Compact Header */}
        <div className="bg-[#682414] text-white px-5 py-3 flex items-center justify-between">
          <h2 className="text-sm font-bold tracking-wide">
            {isEdit ? "Edit Category" : "Add New Category"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-white/80 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-4 space-y-3">
          {/* Compact Image Upload */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#735F54] mb-1">
              Category Image
            </label>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-[#E3D4C7] bg-[#FCFAF8] rounded-xl p-2.5 flex flex-col items-center justify-center cursor-pointer hover:border-[#964B00] transition group"
            >
              {imagePreview ? (
                <div className="relative w-full h-20 rounded-lg overflow-hidden">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-[11px] font-semibold transition">
                    Change Image
                  </div>
                </div>
              ) : (
                <div className="text-center py-1 flex flex-col items-center">
                  <Camera className="w-5 h-5 text-[#5C4538] mb-1 stroke-[1.75]" />
                  <span className="text-[11px] font-medium text-[#735F54]">
                    Click to upload
                  </span>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#735F54] mb-1">
              Category Name *
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Garments"
              required
              className="w-full bg-white border border-[#E3D4C7] rounded-lg px-3 py-1.5 text-xs text-[#2D1B13] placeholder-[#A69B95] outline-none focus:border-[#964B00] focus:ring-1 focus:ring-[#964B00] transition"
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#735F54] mb-1">
              Status
            </label>
            <div className="relative">
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full bg-white border border-[#E3D4C7] rounded-lg px-3 py-1.5 text-xs text-[#2D1B13] outline-none focus:border-[#964B00] focus:ring-1 focus:ring-[#964B00] appearance-none transition cursor-pointer"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-xs text-[#735F54]">
                ▾
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#735F54] mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Enter category description..."
              rows={2}
              className="w-full bg-white border border-[#E3D4C7] rounded-lg px-3 py-1.5 text-xs text-[#2D1B13] placeholder-[#A69B95] outline-none focus:border-[#964B00] focus:ring-1 focus:ring-[#964B00] transition resize-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-[#964B00] hover:bg-[#7D3E00] text-white py-2 rounded-xl text-xs font-bold transition shadow-xs active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {saving ? "Saving..." : isEdit ? "Save Changes" : "Add Category"}
            </button>

            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="flex-1 bg-[#EFE5DC] hover:bg-[#E5D7CA] text-[#6E5A4E] py-2 rounded-xl text-xs font-bold transition active:scale-[0.98] disabled:opacity-60"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CategoryModal;