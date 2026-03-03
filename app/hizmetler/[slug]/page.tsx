import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/Container";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await prisma.service.findUnique({
    where: { slug },
  });
  if (!service) return {};
  return {
    title: service.title,
    description: service.shortDesc,
    openGraph: {
      title: `${service.title} | Çakıroğlu İnşaat A.Ş.`,
      description: service.shortDesc,
    },
  };
}

export default async function HizmetDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await prisma.service.findUnique({
    where: { slug },
  });

  if (!service) notFound();

  return (
    <div className="py-16">
      <Container>
        <article className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-stone-900">{service.title}</h1>
          <p className="mt-4 text-lg text-stone-600">{service.shortDesc}</p>
          <div
            className="prose prose-stone mt-12 max-w-none prose-headings:text-stone-900 prose-p:text-stone-600 prose-ul:text-stone-600"
            dangerouslySetInnerHTML={{ __html: service.content }}
          />
        </article>
      </Container>
    </div>
  );
}
