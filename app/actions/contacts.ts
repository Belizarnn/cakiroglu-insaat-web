"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { ContactStatus } from "@prisma/client";

export async function updateContactStatus(id: string, status: ContactStatus) {
  await prisma.contact.update({
    where: { id },
    data: { status },
  });
  revalidatePath("/admin/mesajlar");
}
