import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";

/** Todo el sitio (home + capas) lleva header y footer; los templates a pantalla completa, no. */
export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Header />
      <div id="main-content" className="flex flex-1 flex-col">
        {children}
      </div>
      <Footer />
    </>
  );
}
