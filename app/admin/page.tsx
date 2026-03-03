import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default async function AdminDashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");

  const [projectsCount, servicesCount, messagesCount, unreadCount] =
    await Promise.all([
      prisma.project.count(),
      prisma.service.count(),
      prisma.contact.count(),
      prisma.contact.count({ where: { status: "NEW" } }),
    ]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-stone-900">Dashboard</h1>
      <p className="mt-2 text-stone-600">Hoş geldiniz, {session.user?.email}</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Link href="/admin/projeler">
          <Card className="transition-shadow hover:shadow-md">
            <CardHeader>
              <span className="text-sm font-medium text-stone-500">Projeler</span>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-stone-900">{projectsCount}</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/admin/hizmetler">
          <Card className="transition-shadow hover:shadow-md">
            <CardHeader>
              <span className="text-sm font-medium text-stone-500">Hizmetler</span>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-stone-900">{servicesCount}</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/admin/mesajlar">
          <Card className="transition-shadow hover:shadow-md">
            <CardHeader className="flex flex-row items-center justify-between">
              <span className="text-sm font-medium text-stone-500">Mesajlar</span>
              {unreadCount > 0 && (
                <span className="rounded-full bg-amber-500 px-2 py-0.5 text-xs text-white">
                  {unreadCount} yeni
                </span>
              )}
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-stone-900">{messagesCount}</p>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
