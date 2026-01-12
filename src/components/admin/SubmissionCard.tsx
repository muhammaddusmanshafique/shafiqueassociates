"use client";
import { useState } from "react";
import { 
  Mail, 
  MessageSquare, 
  Clock, 
  CheckCircle, 
  Archive, 
  Eye, 
  Reply,
  Calendar,
  User,
  Tag,
  Trash2,
  Loader2,
  Edit
} from "lucide-react";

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

interface Props {
  submission: Submission;
  onStatusChange: (id: string, status: string) => void;
  onReply: (submission: Submission) => void;
  onEdit: (submission: Submission) => void;
  onDelete: (id: string) => void;
  isDeleting?: boolean;
  isUpdating?: boolean;
}

export default function SubmissionCard({ submission, onStatusChange, onReply, onEdit, onDelete, isDeleting = false, isUpdating = false }: Props) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusColor = (status?: string) => {
    if (!status) return "bg-gray-100 text-gray-800";
    switch (status.toLowerCase()) {
      case "new":
        return "bg-yellow-100 text-yellow-800";
      case "read":
        return "bg-blue-100 text-blue-800";
      case "replied":
        return "bg-green-100 text-green-800";
      case "archived":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      <div
        className="p-6 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <User className="text-gray-500" size={20} />
              <h3 className="text-xl font-semibold text-gray-800">
                {submission.name}
              </h3>
              {submission.status && (
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                    submission.status
                  )}`}
                >
                  {submission.status.toUpperCase()}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 text-gray-600 text-sm mb-2">
              <Mail size={16} />
              <span>{submission.email}</span>
            </div>
            {submission.phone && (
              <div className="flex items-center gap-2 text-gray-600 text-sm mb-2">
                <span className="text-xs">📞</span>
                <span>{submission.phone}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-gray-600 text-sm">
              <Calendar size={16} />
              <span>{formatDate(submission.submittedAt)}</span>
            </div>
          </div>
          <Tag className="text-gray-400" size={20} />
        </div>

        <div className="mb-4">
          <h4 className="font-semibold text-gray-800 mb-2">{submission.subject}</h4>
          <p
            className={`text-gray-600 ${
              !isExpanded ? "line-clamp-2" : ""
            }`}
          >
            {submission.message}
          </p>
        </div>

        {submission.replies && submission.replies.length > 0 && (
          <div className="mb-4 bg-blue-50 rounded-lg p-4">
            <p className="text-sm font-semibold text-blue-800 mb-2">
              {submission.replies.length} {submission.replies.length === 1 ? 'Reply' : 'Replies'}
            </p>
            {submission.replies.slice(-1).map((reply, idx) => (
              <div key={idx} className="text-sm text-gray-700">
                <p className="line-clamp-2">{reply.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-gray-200 bg-gray-50 p-4 flex flex-wrap gap-2">
        {submission.status?.toLowerCase() === "new" && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onStatusChange(submission._id, "read");
            }}
            disabled={isUpdating}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isUpdating ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Updating...
              </>
            ) : (
              <>
                <Eye size={16} />
                Mark as Read
              </>
            )}
          </button>
        )}
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            onEdit(submission);
          }}
          disabled={isUpdating || isDeleting}
          className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Edit size={16} />
          Edit
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onReply(submission);
          }}
          disabled={isUpdating || isDeleting}
          className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Reply size={16} />
          Reply
        </button>

        {submission.status?.toLowerCase() !== "archived" && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onStatusChange(submission._id, "archived");
            }}
            disabled={isUpdating}
            className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isUpdating ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Updating...
              </>
            ) : (
              <>
                <Archive size={16} />
                Archive
              </>
            )}
          </button>
        )}

        <button
          onClick={async (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            if (!submission._id || submission._id.trim() === '') {
              console.error("❌ Cannot delete: Invalid submission ID", submission._id);
              return;
            }
            
            const confirmed = window.confirm(
              `Are you sure you want to delete this submission from ${submission.name}?\n\nThis action cannot be undone.`
            );
            
            if (confirmed) {
              console.log("🗑️ Delete confirmed for submission:", submission._id);
              onDelete(submission._id);
            }
          }}
          disabled={isDeleting || isUpdating}
          className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isDeleting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Deleting...
            </>
          ) : (
            <>
              <Trash2 size={16} />
              Delete
            </>
          )}
        </button>
      </div>
    </div>
  );
}
