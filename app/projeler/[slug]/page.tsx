import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/Container";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await prisma.project.findUnique({
    where: { slug },
  });
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | Çakıroğlu İnşaat A.Ş.`,
      description: project.summary,
      images: project.coverImageUrl ? [project.coverImageUrl] : undefined,
    },
  };
}

const statusLabels: Record<string, string> = {
  COMPLETED: "Tamamlandı",
  ONGOING: "Devam Ediyor",
  PLANNED: "Planlanan",
};

const typeLabels: Record<string, string> = {
  RESIDENTIAL: "Konut",
  VILLA: "Villa",
  COMMERCIAL: "Ticari",
};

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await prisma.project.findUnique({
    where: { slug },
  });

  if (!project) notFound();

  const formatDate = (d: Date | null) =>
    d ? new Date(d).toLocaleDateString("tr-TR") : null;

  return (
    <div className="py-16">
      <Container>
        <article className="mx-auto max-w-4xl">
          {project.coverImageUrl && (
            <div className="mb-10 overflow-hidden rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.coverImageUrl}
                alt={project.title}
                className="aspect-video w-full object-cover"
              />
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800">
              {typeLabels[project.type] ?? project.type}
            </span>
            <span className="rounded-full bg-stone-200 px-3 py-1 text-sm font-medium text-stone-700">
              {statusLabels[project.status] ?? project.status}
            </span>
          </div>
          <h1 className="mt-4 text-4xl font-bold text-stone-900">{project.title}</h1>
          <p className="mt-4 text-lg text-stone-600">{project.summary}</p>

          <div className="mt-8 flex flex-wrap gap-6 text-sm text-stone-600">
            {project.location && (
              <span>📍 {project.location}</span>
            )}
            {project.areaM2 && (
              <span>📐 {project.areaM2} m²</span>
            )}
            {project.startDate && (
              <span>📅 Başlangıç: {formatDate(project.startDate)}</span>
            )}
            {project.endDate && (
              <span>📅 Bitiş: {formatDate(project.endDate)}</span>
            )}
          </div>

          <div className="prose prose-stone mt-12 max-w-none">
            <p className="text-stone-600 whitespace-pre-line">{project.description}</p>
          </div>

          {project.features && project.features.length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-semibold text-stone-900">Özellikler</h2>
              <ul className="mt-4 list-inside list-disc space-y-2 text-stone-600">
                {project.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          )}

          {project.galleryImageUrls && project.galleryImageUrls.length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-semibold text-stone-900">Galeri</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {project.galleryImageUrls.map((url, i) => (
                  <div key={i} className="overflow-hidden rounded-lg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={url}
                      alt={`${project.title} - ${i + 1}`}
                      className="h-48 w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </article>
      </Container>
    </div>
  );
}
