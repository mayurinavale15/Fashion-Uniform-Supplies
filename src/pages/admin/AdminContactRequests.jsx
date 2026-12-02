import { useEffect, useMemo, useState } from "react";

import {
  getContactRequests,
  updateContactRequestStatus,
  deleteContactRequest,
} from "../../api/contactRequestApi";

import ContactRequestHeader from "../../components/admin/contact/ContactRequestHeader";
import ContactRequestStats from "../../components/admin/contact/ContactRequestStats";
import ContactRequestFilters from "../../components/admin/contact/ContactRequestFilters";
import ContactRequestTable from "../../components/admin/contact/ContactRequestTable";
import ContactRequestModal from "../../components/admin/contact/ContactRequestModal";
import ConfirmModal from "../../components/admin/common/ConfirmModal";

export default function AdminContactRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const [selectedRequest, setSelectedRequest] = useState(null);

  // Request currently waiting for delete confirmation
  const [deleteRequest, setDeleteRequest] = useState(null);

  // Delete loading state
  const [deleting, setDeleting] = useState(false);

  const fetchRequests = async () => {
    try {
      setLoading(true);

      const response = await getContactRequests();

      if (response.success) {
        setRequests(response.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch contact requests:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await updateContactRequestStatus(id, newStatus);

      if (response.success) {
        setRequests((prev) =>
          prev.map((request) =>
            request._id === id
              ? {
                  ...request,
                  status: newStatus,
                }
              : request,
          ),
        );

        setSelectedRequest((prev) =>
          prev?._id === id
            ? {
                ...prev,
                status: newStatus,
              }
            : prev,
        );
      }
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  /*
   * Open delete confirmation modal
   */
  const handleDelete = (id) => {
    const request = requests.find((request) => request._id === id);

    if (!request) return;

    setDeleteRequest(request);
  };

  /*
   * Confirm deletion
   */
  const handleConfirmDelete = async () => {
    if (!deleteRequest?._id) return;

    try {
      setDeleting(true);

      const response = await deleteContactRequest(deleteRequest._id);

      if (response.success) {
        setRequests((prev) =>
          prev.filter((request) => request._id !== deleteRequest._id),
        );

        // Close details modal if the deleted request
        // is currently being viewed.
        if (selectedRequest?._id === deleteRequest._id) {
          setSelectedRequest(null);
        }

        // Close confirmation modal
        setDeleteRequest(null);
      }
    } catch (error) {
      console.error("Failed to delete contact request:", error);
    } finally {
      setDeleting(false);
    }
  };

  /*
   * Cancel deletion
   */
  const handleCancelDelete = () => {
    if (deleting) return;

    setDeleteRequest(null);
  };

  const filteredRequests = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return requests.filter((request) => {
      const matchesSearch =
        !searchValue ||
        request.name?.toLowerCase().includes(searchValue) ||
        request.email?.toLowerCase().includes(searchValue) ||
        request.subject?.toLowerCase().includes(searchValue) ||
        request.message?.toLowerCase().includes(searchValue);

      const matchesStatus = status === "all" || request.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [requests, search, status]);

  return (
    <div className="min-h-full">
      <div className="mx-auto max-w-[1600px]">
        <ContactRequestHeader />

        <ContactRequestStats requests={requests} />

        <div className="mt-6 overflow-hidden rounded-2xl border border-[#E7DDD4] bg-white shadow-[0_4px_16px_rgba(36,24,18,0.06)]">
          <ContactRequestFilters
            search={search}
            setSearch={setSearch}
            status={status}
            setStatus={setStatus}
          />

          <ContactRequestTable
            requests={filteredRequests}
            loading={loading}
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
            onView={setSelectedRequest}
          />
        </div>
      </div>

      <ContactRequestModal
        request={selectedRequest}
        onClose={() => setSelectedRequest(null)}
      />

      <ConfirmModal
        isOpen={Boolean(deleteRequest)}
        title="Delete Contact Request?"
        message={
          deleteRequest
            ? `Are you sure you want to delete the contact request from ${deleteRequest.name}? This action cannot be undone.`
            : ""
        }
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        loading={deleting}
      />
    </div>
  );
}
