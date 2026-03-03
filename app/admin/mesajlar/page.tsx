import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { MessagesAdmin } from "@/components/admin/MessagesAdmin";

export default async function AdminMesajlarPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");

  const messages = await prisma.contact.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-stone-900">İletişim Mesajları</h1>
      <MessagesAdmin messages={messages} />
    </div>
  );
}
