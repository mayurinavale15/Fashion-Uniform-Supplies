import { useEffect, useMemo, useState } from "react";
import CategoryHeader from "../../components/admin/category/CategoryHeader";
import CategoryStats from "../../components/admin/category/CategoryStats";
import CategoryFilters from "../../components/admin/category/CategoryFilters";
import CategoryTable from "../../components/admin/category/CategoryTable";
import CategoryModal from "../../components/admin/category/CategoryModal";
import ConfirmModal from "../../components/admin/common/ConfirmModal";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  uploadCategoryImage,
} from "../../api/categoryApi";

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [saving, setSaving] = useState(false);

  const [deleteCategoryItem, setDeleteCategoryItem] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const data = await getCategories();
      const list = Array.isArray(data) ? data : data?.data || [];
      setCategories(list.map((c) => ({ ...c, id: c._id || c.id })));
    } catch (err) {
      console.error("Failed to fetch categories:", err);
      alert(err.response?.data?.message || "Categories load nahi ho payi.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAddCategory = () => {
    setEditingCategory(null);
    setIsModalOpen(true);
  };

  const handleEditCategory = (category) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    if (saving) return;
    setIsModalOpen(false);
    setEditingCategory(null);
  };

  const handleDelete = (category) => {
    setDeleteCategoryItem(category);
  };

  const handleConfirmDelete = async () => {
    if (!deleteCategoryItem?.id) return;

    try {
      setDeleting(true);
      await deleteCategory(deleteCategoryItem.id);
      setCategories((prev) =>
        prev.filter((item) => item.id !== deleteCategoryItem.id),
      );
      setDeleteCategoryItem(null);
    } catch (err) {
      console.error("Delete failed:", err);
      alert(err.response?.data?.message || "Delete nahi ho paya.");
    } finally {
      setDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    if (deleting) return;
    setDeleteCategoryItem(null);
  };

  const handleSaveCategory = async (formData) => {
    try {
      setSaving(true);
      let imageUrl = editingCategory?.image || "";

      if (formData.imageFile) {
        imageUrl = await uploadCategoryImage(formData.imageFile);
      }

      const payload = {
        name: formData.name,
        description: formData.description,
        status: formData.status,
        image: imageUrl,
      };

      if (editingCategory) {
        const updated = await updateCategory(editingCategory.id, payload);
        const updatedData = updated?.data || updated;
        setCategories((prev) =>
          prev.map((cat) =>
            cat.id === editingCategory.id
              ? { ...updatedData, id: updatedData._id || updatedData.id }
              : cat,
          ),
        );
      } else {
        const created = await createCategory(payload);
        const createdData = created?.data || created;
        setCategories((prev) => [
          { ...createdData, id: createdData._id || createdData.id },
          ...prev,
        ]);
      }

      setIsModalOpen(false);
      setEditingCategory(null);
    } catch (err) {
      console.error("Save failed:", err);
      const msg =
        err.response?.data?.errors?.join(", ") ||
        err.response?.data?.message ||
        "Save nahi ho paya.";
      alert(msg);
    } finally {
      setSaving(false);
    }
  };

  const filteredCategories = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return categories.filter((category) => {
      const matchesSearch =
        !searchValue ||
        category.name?.toLowerCase().includes(searchValue) ||
        category.description?.toLowerCase().includes(searchValue);

      const matchesStatus = status === "all" || category.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [categories, search, status]);

  return (
    <div className="min-h-full">
      <div className="mx-auto max-w-[1600px] space-y-6">
        <CategoryHeader onAddCategory={handleAddCategory} />

        <CategoryStats categories={categories} />

        <div className="overflow-hidden rounded-2xl border border-[#E7DDD4] bg-white shadow-[0_4px_16px_rgba(36,24,18,0.06)]">
          <CategoryFilters
            search={search}
            setSearch={setSearch}
            status={status}
            setStatus={setStatus}
          />

          <CategoryTable
            categories={filteredCategories}
            loading={loading}
            onEdit={handleEditCategory}
            onDelete={handleDelete}
          />
        </div>
      </div>

      <CategoryModal
        isOpen={isModalOpen}
        category={editingCategory}
        onClose={handleCloseModal}
        onSave={handleSaveCategory}
        saving={saving}
      />

      <ConfirmModal
        isOpen={Boolean(deleteCategoryItem)}
        title="Delete Category?"
        message={
          deleteCategoryItem
            ? `Are you sure you want to delete "${deleteCategoryItem.name}"? This action cannot be undone.`
            : ""
        }
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        loading={deleting}
      />
    </div>
  );
}
