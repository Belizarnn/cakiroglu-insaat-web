import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/Container";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export const metadata = {
  title: "Projeler",
  description:
    "Çakıroğlu İnşaat A.Ş. tamamlanan ve devam eden konut, villa ve ticari projeler.",
  openGraph: {
    title: "Projeler | Çakıroğlu İnşaat A.Ş.",
  },
};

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

export default async function ProjelerPage() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="py-16">
      <Container>
        <div className="text-center">
          <h1 className="text-4xl font-bold text-stone-900">Projelerimiz</h1>
          <p className="mx-auto mt-4 max-w-2xl text-stone-600">
            Tamamlanan ve devam eden konut, villa ve ticari projelerimiz.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link key={project.id} href={`/projeler/${project.slug}`}>
              <Card className="h-full overflow-hidden transition-shadow hover:shadow-md">
                {project.coverImageUrl ? (
                  <div className="aspect-video bg-stone-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.coverImageUrl}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="aspect-video bg-stone-200 flex items-center justify-center">
                    <span className="text-4xl text-stone-400">🏗️</span>
                  </div>
                )}
                <CardHeader>
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
                      {typeLabels[project.type] ?? project.type}
                    </span>
                    <span className="rounded-full bg-stone-200 px-2 py-0.5 text-xs font-medium text-stone-700">
                      {statusLabels[project.status] ?? project.status}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold text-stone-900">{project.title}</h2>
                  {project.location && (
                    <p className="text-sm text-stone-500">{project.location}</p>
                  )}
                  <p className="text-sm text-stone-600 line-clamp-2">{project.summary}</p>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
