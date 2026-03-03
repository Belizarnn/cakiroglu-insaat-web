"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";

function parseServiceFormData(formData: FormData) {
  const title = formData.get("title");
  if (typeof title !== "string" || title.length < 2) throw new Error("Başlık zorunludur");

  const slug =
    formData.get("slug") && String(formData.get("slug")).trim()
      ? slugify(String(formData.get("slug")))
      : slugify(title);

  return {
    title,
    slug,
    shortDesc: String(formData.get("shortDesc") || ""),
    content: String(formData.get("content") || ""),
  };
}

export async function createService(formData: FormData) {
  const data = parseServiceFormData(formData);
  const existing = await prisma.service.findUnique({
    where: { slug: data.slug },
  });
  if (existing) throw new Error("Bu slug zaten kullanılıyor");

  await prisma.service.create({ data });
  revalidatePath("/");
  revalidatePath("/hizmetler");
  revalidatePath(`/hizmetler/${data.slug}`);
}

export async function updateService(id: string, formData: FormData) {
  const data = parseServiceFormData(formData);
  const existing = await prisma.service.findFirst({
    where: { slug: data.slug, NOT: { id } },
  });
  if (existing) throw new Error("Bu slug zaten kullanılıyor");

  await prisma.service.update({
    where: { id },
    data,
  });
  revalidatePath("/");
  revalidatePath("/hizmetler");
  revalidatePath(`/hizmetler/${data.slug}`);
}

export async function deleteService(id: string) {
  await prisma.service.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/hizmetler");
}
