import { notFound } from "next/navigation";
import { examples } from "@/registry/index";
import { templateTitles } from "@/lib/templates";

const names = Object.keys(examples)
  .filter((key) => key.startsWith("templates/"))
  .map((key) => key.slice("templates/".length));

export function generateStaticParams() {
  return names.map((name) => ({ name }));
}

export async function generateMetadata({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  return { title: `Template · ${templateTitles[name] ?? name}` };
}

/** Renderiza el template del registry tal cual, a pantalla completa (lo embebe la doc en un iframe). */
export default async function TemplatePage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const entry = examples[`templates/${name}`];
  if (!entry) notFound();
  const Template = entry.component;
  return <Template />;
}
