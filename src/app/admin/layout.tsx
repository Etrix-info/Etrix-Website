import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Panel",
  description: "Internal administration dashboard",
  robots: "noindex, nofollow",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F8F9FB]">
      {children}
    </div>
  );
}
