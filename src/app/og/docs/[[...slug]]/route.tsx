import { source } from "@/lib/source";
import { renderOg } from "@/lib/og";

export function generateStaticParams() {
  return source.generateParams();
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug?: string[] }> },
) {
  const { slug } = await params;
  const page = source.getPage(slug);
  return renderOg({
    title: page?.data.title ?? "Documentación",
    subtitle: page?.data.description,
  });
}
