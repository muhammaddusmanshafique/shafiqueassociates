"use client";
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import SubmissionCard from "./SubmissionCard";
import ReplyModal from "./ReplyModal";
import EditModal from "./EditModal";
import { Mail, Inbox, CheckCircle, Archive, RefreshCw } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

interface Submission {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status?: string;
  submittedAt: string;
  readAt?: string;
  replies?: Array<{
    message: string;
    sentAt: string;
    sentBy: string;
  }>;
}

export default function AdminPanel() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [allSubmissions, setAllSubmissions] = useState<Submission[]>([]); // Store all submissions for accurate counts
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    fetchSubmissions();
  }, [filter]);


  const updateStatus = async (id: string, status: string) => {
    try {
      setUpdatingId(id);
      
      // When marking as read, also set readAt timestamp
      const body: any = { id, status };
      if (status === "read") {
        body.readAt = new Date().toISOString();
      }

      const response = await fetch("/api/admin/update-status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        const statusMessages: Record<string, string> = {
          read: "Marked as read successfully",
          archived: "Archived successfully",
          replied: "Status updated successfully",
          new: "Status updated successfully",
        };
        toast.success(statusMessages[status] || "Status updated successfully");
        await fetchSubmissions();
      } else {
        toast.error(data.error || "Failed to update status");
      }
    } catch (error: any) {
      console.error("Error updating status:", error);
      toast.error(error.message || "Failed to update status");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleReply = (submission: Submission) => {
    setSelectedSubmission(submission);
    setShowReplyModal(true);
  };

  const handleEdit = (submission: Submission) => {
    setSelectedSubmission(submission);
    setShowEditModal(true);
  };

  const handleDelete = async (id: string) => {
    try {
      console.log("🗑️ Deleting submission with ID:", id, "Type:", typeof id);
      
      if (!id || id === 'undefined' || id === 'null' || id.trim() === '') {
        console.error("❌ Invalid submission ID:", id);
        toast.error("Invalid submission ID. Cannot delete submission.");
        return;
      }

      // Ensure ID is a valid string
      const submissionId = String(id).trim();
      if (!submissionId || submissionId === '') {
        console.error("❌ Empty submission ID after trimming");
        toast.error("Invalid submission ID. Cannot delete submission.");
        return;
      }

      console.log("📤 Sending delete request for ID:", submissionId);
      setDeletingId(submissionId);
      
      // Use URL parameter for DELETE request (most reliable method)
      // Don't send body with DELETE requests in Next.js - it can cause issues
      const deleteUrl = `/api/admin/delete?id=${encodeURIComponent(submissionId)}`;
      console.log("🔗 Delete URL:", deleteUrl);
      
      const response = await fetch(deleteUrl, {
        method: "DELETE",
        headers: { 
          "Content-Type": "application/json",
        },
        // Don't send body with DELETE - use URL params only
      });
      
      console.log("📊 Delete response status:", response.status, response.statusText);

      // Parse response
      let data: any = {};
      try {
        const responseText = await response.text();
        console.log("📊 Raw delete response:", responseText);
        
        if (responseText && responseText.trim()) {
          data = JSON.parse(responseText);
          console.log("📊 Parsed delete response:", data);
        } else if (response.ok) {
          // Empty but successful response
          data = { success: true };
          console.log("✅ Empty but successful response");
        }
      } catch (parseError: any) {
        console.error("❌ Error parsing response:", parseError);
        console.error("Response status:", response.status, response.statusText);
        
        if (response.ok) {
          // If response is OK but parsing failed, assume success
          data = { success: true };
          console.log("✅ Assuming success despite parse error");
        } else {
          data = { 
            success: false, 
            error: `HTTP ${response.status}: ${response.statusText}` 
          };
        }
      }

      if (!response.ok) {
        const errorMessage = data.error || data.message || `HTTP error! status: ${response.status}`;
        console.error("❌ Delete failed:", errorMessage);
        console.error("Full error data:", data);
        toast.error(errorMessage);
        setDeletingId(null);
        return;
      }

      if (data.success) {
        console.log("✅ Delete successful, refreshing submissions...");
        toast.success("✅ Submission deleted successfully");
        // Refresh submissions after successful delete
        await fetchSubmissions();
      } else {
        const errorMsg = data.error || data.message || "Failed to delete submission";
        console.error("❌ Delete unsuccessful:", errorMsg);
        toast.error(errorMsg);
        setDeletingId(null);
      }
    } catch (error: any) {
      console.error("❌ Error deleting submission:", error);
      const errorMessage = error.message || "Failed to delete submission. Please try again.";
      console.error("Full error:", error);
      toast.error(errorMessage);
      setDeletingId(null);
    }
  };

  const fetchSubmissions = async () => {
    try {
      setLoading(true);
      console.log(`🔄 Fetching submissions with filter: ${filter}`);
      
      // Fetch filtered submissions
      const response = await fetch(
        `/api/admin/submissions?status=${filter}`
      );
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log("📊 Submissions data received:", data);
      
      if (data.success) {
        const submissionsData = data.data || [];
        console.log(`✅ Loaded ${submissionsData.length} submissions`);
        setSubmissions(submissionsData);
      } else {
        throw new Error(data.error || "Failed to fetch submissions");
      }
      
      // Also fetch all submissions for accurate status counts
      if (filter !== "all") {
        console.log("🔄 Fetching all submissions for status counts...");
        const allResponse = await fetch(`/api/admin/submissions?status=all`);
        if (allResponse.ok) {
          const allData = await allResponse.json();
          if (allData.success) {
            setAllSubmissions(allData.data || []);
            console.log(`✅ Loaded ${allData.data?.length || 0} total submissions for counts`);
          }
        }
      } else {
        setAllSubmissions(data.data || []);
      }
    } catch (error: any) {
      console.error("❌ Error fetching submissions:", error);
      toast.error(error.message || "Failed to load submissions");
      setSubmissions([]);
      setAllSubmissions([]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusCounts = () => {
    const counts = {
      all: allSubmissions.length,
      new: 0,
      read: 0,
      replied: 0,
      archived: 0,
    };

    allSubmissions.forEach((submission) => {
      if (submission.status && counts.hasOwnProperty(submission.status)) {
        counts[submission.status as keyof typeof counts]++;
      }
    });

    return counts;
  };

  const statusCounts = getStatusCounts();

  return (
    <>
      <div className="h-full">
        <div className="relative h-full overflow-hidden pt-10">
          <Image
            alt="admin"
            src="/g7.jpg"
            width={1920}
            height={1080}
            className="fixed inset-0 -z-10 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="fixed inset-0 -z-10 bg-black/70 bg-blend-multiply"
          />
          <div className="mx-auto max-w-2xl px-4 md:px-6 xl:px-8">
            <div className="text-center py-16">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-4xl font-bold tracking-tight text-white sm:text-7xl"
              >
                Admin Panel
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="mt-6 text-lg text-stone-300"
              >
                Manage contact form submissions and track communication
              </motion.p>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                onClick={fetchSubmissions}
                disabled={loading}
                className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`${loading ? 'animate-spin' : ''}`} size={20} />
                Check Contacts
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Contact Submissions</h2>
          <button
            onClick={fetchSubmissions}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw className={`${loading ? 'animate-spin' : ''}`} size={18} />
            Refresh
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <div
            onClick={() => setFilter("all")}
            className={`bg-white rounded-lg shadow p-6 cursor-pointer transition hover:shadow-lg ${
              filter === "all" ? "ring-2 ring-blue-500" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">All Submissions</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">
                  {statusCounts.all}
                </p>
              </div>
              <RefreshCw className="text-blue-500" size={32} />
            </div>
          </div>

          <div
            onClick={() => setFilter("new")}
            className={`bg-white rounded-lg shadow p-6 cursor-pointer transition hover:shadow-lg ${
              filter === "new" ? "ring-2 ring-yellow-500" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">New</p>
                <p className="text-3xl font-bold text-yellow-600 mt-2">
                  {statusCounts.new}
                </p>
              </div>
              <Mail className="text-yellow-500" size={32} />
            </div>
          </div>

          <div
            onClick={() => setFilter("read")}
            className={`bg-white rounded-lg shadow p-6 cursor-pointer transition hover:shadow-lg ${
              filter === "read" ? "ring-2 ring-blue-500" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Read</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">
                  {statusCounts.read}
                </p>
              </div>
              <Inbox className="text-blue-500" size={32} />
            </div>
          </div>

          <div
            onClick={() => setFilter("replied")}
            className={`bg-white rounded-lg shadow p-6 cursor-pointer transition hover:shadow-lg ${
              filter === "replied" ? "ring-2 ring-green-500" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Replied</p>
                <p className="text-3xl font-bold text-green-600 mt-2">
                  {statusCounts.replied}
                </p>
              </div>
              <CheckCircle className="text-green-500" size={32} />
            </div>
          </div>

          <div
            onClick={() => setFilter("archived")}
            className={`bg-white rounded-lg shadow p-6 cursor-pointer transition hover:shadow-lg ${
              filter === "archived" ? "ring-2 ring-gray-500" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Archived</p>
                <p className="text-3xl font-bold text-gray-600 mt-2">
                  {statusCounts.archived}
                </p>
              </div>
              <Archive className="text-gray-500" size={32} />
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <RefreshCw className="animate-spin mx-auto text-blue-500" size={48} />
            <p className="text-gray-600 mt-4">Loading submissions...</p>
          </div>
        ) : submissions.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <Inbox className="mx-auto text-gray-400" size={64} />
            <p className="text-gray-600 text-xl mt-4">No submissions found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {submissions.map((submission) => (
              <SubmissionCard
                key={submission._id}
                submission={submission}
                onStatusChange={updateStatus}
                onReply={handleReply}
                onEdit={handleEdit}
                onDelete={handleDelete}
                isDeleting={deletingId === submission._id}
                isUpdating={updatingId === submission._id}
              />
            ))}
          </div>
        )}
        </div>
      </div>

      {showReplyModal && selectedSubmission && (
        <ReplyModal
          submission={selectedSubmission}
          onClose={() => {
            setShowReplyModal(false);
            setSelectedSubmission(null);
          }}
          onSent={() => {
            fetchSubmissions();
          }}
        />
      )}

      {showEditModal && selectedSubmission && (
        <EditModal
          submission={selectedSubmission}
          onClose={() => {
            setShowEditModal(false);
            setSelectedSubmission(null);
          }}
          onSaved={() => {
            fetchSubmissions();
          }}
        />
      )}
    </>
  );
}
