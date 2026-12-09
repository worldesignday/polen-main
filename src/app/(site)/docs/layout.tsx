import { Sidebar } from "@/components/site/sidebar";

export default function DocsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="mx-auto flex w-full max-w-screen-2xl flex-1 px-4 sm:px-6">
      <Sidebar />
      {children}
    </div>
  );
}
