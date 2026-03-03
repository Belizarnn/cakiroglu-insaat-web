import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/Container";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export const metadata = {
  title: "Hizmetler",
  description:
    "Çakıroğlu İnşaat A.Ş. konut, villa, ticari yapı inşaatı ve tadilat hizmetleri.",
  openGraph: {
    title: "Hizmetler | Çakıroğlu İnşaat A.Ş.",
  },
};

export default async function HizmetlerPage() {
  const services = await prisma.service.findMany({
    orderBy: { title: "asc" },
  });

  return (
    <div className="py-16">
      <Container>
        <div className="text-center">
          <h1 className="text-4xl font-bold text-stone-900">Hizmetlerimiz</h1>
          <p className="mx-auto mt-4 max-w-2xl text-stone-600">
            Konut, villa ve ticari projelerde profesyonel inşaat hizmetleri sunuyoruz.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {services.map((service) => (
            <Link key={service.id} href={`/hizmetler/${service.slug}`}>
              <Card className="h-full transition-shadow hover:shadow-md">
                <CardHeader>
                  <h2 className="text-xl font-semibold text-stone-900">{service.title}</h2>
                </CardHeader>
                <CardContent>
                  <p className="text-stone-600">{service.shortDesc}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
