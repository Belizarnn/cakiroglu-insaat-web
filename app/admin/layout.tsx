import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";
import { SignOutButton } from "@/components/admin/SignOutButton";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  return (
    <div className="min-h-screen bg-stone-50">
      {session ? (
        <div className="flex">
          <aside className="w-56 border-r border-stone-200 bg-white p-4">
            <Link
              href="/admin"
              className="block text-lg font-semibold text-stone-900"
            >
              Yönetim Paneli
            </Link>
            <nav className="mt-6 space-y-1">
              <Link
                href="/admin/projeler"
                className="block rounded-lg px-3 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100 hover:text-stone-900"
              >
                Projeler
              </Link>
              <Link
                href="/admin/hizmetler"
                className="block rounded-lg px-3 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100 hover:text-stone-900"
              >
                Hizmetler
              </Link>
              <Link
                href="/admin/mesajlar"
                className="block rounded-lg px-3 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100 hover:text-stone-900"
              >
                Mesajlar
              </Link>
            </nav>
            <div className="mt-8 border-t border-stone-200 pt-4">
              <Link
                href="/"
                className="block text-sm text-stone-500 hover:text-stone-700"
              >
                Siteye Dön
              </Link>
              <div className="mt-2">
                <SignOutButton />
              </div>
            </div>
          </aside>
          <main className="flex-1 p-8">{children}</main>
        </div>
      ) : (
        children
      )}
    </div>
  );
}
