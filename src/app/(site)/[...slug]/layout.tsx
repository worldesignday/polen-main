import { Sidebar } from "@/components/site/sidebar";

export default async function LayerLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ slug: string[] }> }>) {
  const { slug } = await params;
  return (
    <div className="mx-auto flex w-full max-w-screen-2xl flex-1 px-4 sm:px-6">
      <Sidebar layer={slug[0]} />
      {children}
    </div>
  );
}
