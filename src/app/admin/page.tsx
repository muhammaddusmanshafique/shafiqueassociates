import AdminPanel from "@/components/admin/AdminPanel";
import { Metadata } from "next";

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: "Admin Panel - Contact Form",
  description: "Manage contact form submissions",
};

export default function AdminPage() {
  return (
    <div className="relative">
      <AdminPanel />
    </div>
  );
}

