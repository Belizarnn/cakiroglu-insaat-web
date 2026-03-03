"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";
import type { ProjectType, ProjectStatus } from "@prisma/client";

const projectSchema = {
  title: (v: unknown) => (typeof v === "string" && v.length >= 2 ? v : null),
  summary: (v: unknown) => (typeof v === "string" ? v : ""),
  description: (v: unknown) => (typeof v === "string" ? v : ""),
  location: (v: unknown) => (typeof v === "string" ? v : null),
  areaM2: (v: unknown) =>
    v === "" || v === null || v === undefined
      ? null
      : typeof v === "number"
        ? v
        : Number(v) || null,
  startDate: (v: unknown) =>
    v ? (v instanceof Date ? v : new Date(v as string)) : null,
  endDate: (v: unknown) =>
    v ? (v instanceof Date ? v : new Date(v as string)) : null,
  type: (v: unknown) =>
    ["RESIDENTIAL", "VILLA", "COMMERCIAL"].includes(v as string)
      ? (v as ProjectType)
      : "RESIDENTIAL",
  status: (v: unknown) =>
    ["COMPLETED", "ONGOING", "PLANNED"].includes(v as string)
      ? (v as ProjectStatus)
      : "PLANNED",
  coverImageUrl: (v: unknown) => (typeof v === "string" && v ? v : null),
  galleryImageUrls: (v: unknown) =>
    Array.isArray(v) ? (v as string[]).filter((x) => typeof x === "string") : [],
  features: (v: unknown) =>
    Array.isArray(v) ? (v as string[]).filter((x) => typeof x === "string") : [],
};

function parseProjectFormData(formData: FormData) {
  const title = projectSchema.title(formData.get("title"));
  if (!title) throw new Error("Başlık zorunludur");

  const slug =
    formData.get("slug") && String(formData.get("slug")).trim()
      ? slugify(String(formData.get("slug")))
      : slugify(title);

  return {
    title,
    slug,
    summary: projectSchema.summary(formData.get("summary")) ?? "",
    description: projectSchema.description(formData.get("description")) ?? "",
    location: projectSchema.location(formData.get("location")),
    areaM2: projectSchema.areaM2(formData.get("areaM2")),
    startDate: projectSchema.startDate(formData.get("startDate")),
    endDate: projectSchema.endDate(formData.get("endDate")),
    type: projectSchema.type(formData.get("type")),
    status: projectSchema.status(formData.get("status")),
    coverImageUrl: projectSchema.coverImageUrl(formData.get("coverImageUrl")),
    galleryImageUrls: projectSchema.galleryImageUrls(
      JSON.parse(String(formData.get("galleryImageUrls") || "[]"))
    ),
    features: projectSchema.features(
      JSON.parse(String(formData.get("features") || "[]"))
    ),
  };
}

export async function createProject(formData: FormData) {
  const data = parseProjectFormData(formData);
  const existing = await prisma.project.findUnique({
    where: { slug: data.slug },
  });
  if (existing) throw new Error("Bu slug zaten kullanılıyor");

  await prisma.project.create({ data });
  revalidatePath("/");
  revalidatePath("/projeler");
  revalidatePath(`/projeler/${data.slug}`);
}

export async function updateProject(id: string, formData: FormData) {
  const data = parseProjectFormData(formData);
  const existing = await prisma.project.findFirst({
    where: { slug: data.slug, NOT: { id } },
  });
  if (existing) throw new Error("Bu slug zaten kullanılıyor");

  await prisma.project.update({
    where: { id },
    data,
  });
  revalidatePath("/");
  revalidatePath("/projeler");
  revalidatePath(`/projeler/${data.slug}`);
}

export async function deleteProject(id: string) {
  await prisma.project.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/projeler");
}
