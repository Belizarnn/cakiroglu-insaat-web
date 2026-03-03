import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ServicesAdmin } from "@/components/admin/ServicesAdmin";

export default async function AdminHizmetlerPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");

  const services = await prisma.service.findMany({
    orderBy: { title: "asc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-stone-900">Hizmetler</h1>
      <ServicesAdmin services={services} />
    </div>
  );
}
