import React, { useEffect, useRef, useState } from "react";

const CategoryForm = ({ category, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "Active",
    image: null,
  });

  const [preview, setPreview] = useState(null);

  const fileInputRef = useRef(null);

  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name || "",
        description: category.description || "",
        status: category.status || "Active",
        image: null,
      });

      setPreview(category.image || null);
    } else {
      setFormData({
        name: "",
        description: "",
        status: "Active",
        image: null,
      });

      setPreview(null);
    }
  }, [category]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setFormData((prev) => ({
      ...prev,
      image: file,
    }));

    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.name.trim()) {
      alert("Category name is required.");
      return;
    }

    onSubmit(formData);
  };

  return (
    <form className="category-form" onSubmit={handleSubmit}>
      {/* Image */}
      <div className="category-form-group">
        <label>Category Image</label>

        <div
          className="category-upload"
          onClick={() => fileInputRef.current?.click()}
        >
          {preview ? (
            <img src={preview} alt="Category preview" />
          ) : (
            <>
              <div className="category-upload-icon">↑</div>

              <strong>Click to upload</strong>

              <span>PNG, JPG or WEBP</span>
            </>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleImageChange}
            hidden
          />
        </div>
      </div>

      {/* Name */}
      <div className="category-form-group">
        <label>
          Category Name <span>*</span>
        </label>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g. Electronics"
        />
      </div>

      {/* Description */}
      <div className="category-form-group">
        <label>Description</label>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter category description..."
          rows="4"
        />
      </div>

      {/* Status */}
      <div className="category-form-group">
        <label>Status</label>

        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* Buttons */}
      <div className="category-form-actions">
        <button
          type="button"
          className="admin-secondary-btn"
          onClick={onCancel}
        >
          Cancel
        </button>

        <button type="submit" className="admin-primary-btn">
          {category ? "Save Changes" : "Add Category"}
        </button>
      </div>
    </form>
  );
};

export default CategoryForm;
