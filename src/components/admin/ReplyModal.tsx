"use client";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { X, Send, Loader } from "lucide-react";

interface Submission {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status?: string;
}

interface Props {
  submission: Submission;
  onClose: () => void;
  onSent: () => void;
}

export default function ReplyModal({ submission, onClose, onSent }: Props) {
  const [replyMessage, setReplyMessage] = useState("");
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (!replyMessage.trim()) {
      toast.error("Please enter a reply message");
      return;
    }

    setSending(true);
    try {
      console.log("📤 Sending reply...", {
        id: submission._id,
        recipientEmail: submission.email,
        recipientName: submission.name
      });

      const response = await fetch("/api/admin/reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: submission._id,
          replyMessage,
          recipientEmail: submission.email,
          recipientName: submission.name,
          subject: submission.subject,
        }),
      });

      let data: any = {};
      try {
        const responseText = await response.text();
        if (responseText && responseText.trim()) {
          data = JSON.parse(responseText);
          console.log("📊 Reply response:", data);
        } else if (response.ok) {
          data = { success: true };
        }
      } catch (parseError: any) {
        console.error("❌ Error parsing response:", parseError);
        if (response.ok) {
          data = { success: true };
        } else {
          data = { 
            success: false, 
            error: `HTTP ${response.status}: ${response.statusText}` 
          };
        }
      }

      if (!response.ok) {
        const errorMessage = data.error || data.message || `HTTP error! status: ${response.status}`;
        console.error("❌ Reply failed:", errorMessage);
        console.error("Full error data:", data);
        toast.error(errorMessage);
        return;
      }

      if (data.success) {
        console.log("✅ Reply sent successfully");
        toast.success("Reply sent successfully");
        onSent();
        onClose();
      } else {
        const errorMsg = data.error || data.message || "Failed to send reply";
        console.error("❌ Reply unsuccessful:", errorMsg);
        toast.error(errorMsg);
      }
    } catch (error: any) {
      console.error("❌ Error sending reply:", error);
      toast.error(error.message || "Failed to send reply. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-800">
            Reply to {submission.name}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                To
              </label>
              <p className="text-gray-900">{submission.email}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Subject
              </label>
              <p className="text-gray-900">Re: {submission.subject}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Original Message
              </label>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="text-gray-700 whitespace-pre-wrap">
                  {submission.message}
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="reply"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Your Reply
              </label>
              <textarea
                id="reply"
                rows={8}
                value={replyMessage}
                onChange={(e) => setReplyMessage(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Type your reply here..."
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg transition"
            disabled={sending}
          >
            Cancel
          </button>
          <button
            onClick={handleSend}
            disabled={sending || !replyMessage.trim()}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {sending ? (
              <>
                <Loader className="animate-spin" size={20} />
                Sending...
              </>
            ) : (
              <>
                <Send size={20} />
                Send Reply
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
