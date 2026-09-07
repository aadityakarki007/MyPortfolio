import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Admin | Blog Studio",
  description: "Manage blog posts - Aaditya Karki",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }) {
  const user = await currentUser();
  if (!user) redirect("/sign-in");
  if (user.publicMetadata && user.publicMetadata.role !== "aaditya") redirect("/blogs");

  return (
    <div className="min-h-screen bg-[#07101c]">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-400/5 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-blue-500/5 blur-[100px]" />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
