import { Header } from "@/components/site/header";

/** Todo el sitio (landing + docs) lleva el header; los templates a pantalla completa, no. */
export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Header />
      <div id="main-content" className="flex flex-1 flex-col">
        {children}
      </div>
    </>
  );
}
