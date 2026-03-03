import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/Container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
  title: "Ana Sayfa",
  description:
    "Çakıroğlu İnşaat A.Ş. - Kocaeli ve Gölcük bölgesinde konut, villa ve ticari inşaat projeleri.",
  openGraph: {
    title: "Çakıroğlu İnşaat A.Ş. | Kocaeli İnşaat Firması",
    description:
      "Kocaeli / Gölcük merkezli inşaat firmamız, konut, villa ve ticari projelerde deneyimli kadrosuyla hizmet vermektedir.",
  },
};

async function getFeaturedProjects() {
  return prisma.project.findMany({
    take: 3,
    orderBy: { createdAt: "desc" },
  });
}

async function getServices() {
  return prisma.service.findMany({
    take: 4,
    orderBy: { title: "asc" },
  });
}

export default async function HomePage() {
  const [projects, services] = await Promise.all([
    getFeaturedProjects(),
    getServices(),
  ]);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-stone-900 via-stone-800 to-amber-900/30 py-24 text-white">
        <Container>
          <div className="relative max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Kaliteli İnşaat,
              <br />
              <span className="text-amber-400">Güvenilir Adres</span>
            </h1>
            <p className="mt-6 text-lg text-stone-300">
              Kocaeli ve Gölcük bölgesinde 20 yılı aşkın deneyimimizle konut,
              villa ve ticari projelerde yanınızdayız.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="/projeler">Projelerimiz</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
                <Link href="/iletisim">İletişime Geçin</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Hizmetler Özet */}
      <section className="py-20">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-bold text-stone-900 sm:text-4xl">
              Hizmetlerimiz
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-stone-600">
              Müşteri memnuniyetini ön planda tutarak kaliteli inşaat hizmetleri
              sunuyoruz.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Link key={service.id} href={`/hizmetler/${service.slug}`}>
                <Card className="h-full transition-shadow hover:shadow-md">
                  <CardHeader>
                    <CardTitle className="text-amber-600">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-stone-600 line-clamp-3">
                      {service.shortDesc}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="outline">
              <Link href="/hizmetler">Tüm Hizmetler</Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* Projeler Özet */}
      <section className="bg-stone-50 py-20">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-bold text-stone-900 sm:text-4xl">
              Son Projelerimiz
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-stone-600">
              Tamamladığımız ve devam eden projelerimizden örnekler.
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
                      <span className="text-stone-400 text-4xl">🏗️</span>
                    </div>
                  )}
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
                        {project.type}
                      </span>
                      <span className="rounded-full bg-stone-200 px-2 py-0.5 text-xs font-medium text-stone-700">
                        {project.status}
                      </span>
                    </div>
                    <CardTitle>{project.title}</CardTitle>
                    <p className="text-sm text-stone-600 line-clamp-2">
                      {project.summary}
                    </p>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild>
              <Link href="/projeler">Tüm Projeler</Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20">
        <Container>
          <div className="rounded-2xl bg-amber-600 px-8 py-16 text-center text-white">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Projeniz İçin Bize Ulaşın
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-amber-100">
              Hayalinizdeki projeyi birlikte hayata geçirelim. Ücretsiz danışmanlık
              için formu doldurun.
            </p>
            <Button asChild size="lg" variant="secondary" className="mt-8">
              <Link href="/iletisim">İletişim Formu</Link>
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
