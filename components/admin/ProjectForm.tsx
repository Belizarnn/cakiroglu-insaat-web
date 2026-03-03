"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Project } from "@prisma/client";

type ProjectFormProps = {
  project?: Project | null;
  onSubmit: (formData: FormData) => Promise<void>;
  onCancel: () => void;
};

const typeOptions = [
  { value: "RESIDENTIAL", label: "Konut" },
  { value: "VILLA", label: "Villa" },
  { value: "COMMERCIAL", label: "Ticari" },
];
const statusOptions = [
  { value: "COMPLETED", label: "Tamamlandı" },
  { value: "ONGOING", label: "Devam Ediyor" },
  { value: "PLANNED", label: "Planlanan" },
];

export function ProjectForm({ project, onSubmit, onCancel }: ProjectFormProps) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    if (project) formData.set("id", project.id);
    try {
      await onSubmit(formData);
      onCancel();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Bir hata oluştu");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>
      )}
      <div>
        <Label htmlFor="title">Başlık *</Label>
        <Input
          id="title"
          name="title"
          defaultValue={project?.title}
          required
          className="mt-2"
        />
      </div>
      <div>
        <Label htmlFor="slug">Slug (boş bırakılırsa otomatik)</Label>
        <Input
          id="slug"
          name="slug"
          defaultValue={project?.slug}
          placeholder="proje-url"
          className="mt-2"
        />
      </div>
      <div>
        <Label htmlFor="summary">Özet *</Label>
        <Input
          id="summary"
          name="summary"
          defaultValue={project?.summary}
          required
          className="mt-2"
        />
      </div>
      <div>
        <Label htmlFor="description">Açıklama *</Label>
        <Textarea
          id="description"
          name="description"
          defaultValue={project?.description}
          required
          rows={5}
          className="mt-2"
        />
      </div>
      <div>
        <Label htmlFor="location">Konum</Label>
        <Input
          id="location"
          name="location"
          defaultValue={project?.location ?? ""}
          className="mt-2"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="areaM2">Alan (m²)</Label>
          <Input
            id="areaM2"
            name="areaM2"
            type="number"
            step="0.01"
            defaultValue={project?.areaM2 ?? ""}
            className="mt-2"
          />
        </div>
        <div>
          <Label htmlFor="type">Tip</Label>
          <select
            id="type"
            name="type"
            defaultValue={project?.type ?? "RESIDENTIAL"}
            className="mt-2 flex h-10 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
          >
            {typeOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="startDate">Başlangıç Tarihi</Label>
          <Input
            id="startDate"
            name="startDate"
            type="date"
            defaultValue={
              project?.startDate
                ? new Date(project.startDate).toISOString().slice(0, 10)
                : ""
            }
            className="mt-2"
          />
        </div>
        <div>
          <Label htmlFor="endDate">Bitiş Tarihi</Label>
          <Input
            id="endDate"
            name="endDate"
            type="date"
            defaultValue={
              project?.endDate
                ? new Date(project.endDate).toISOString().slice(0, 10)
                : ""
            }
            className="mt-2"
          />
        </div>
      </div>
      <div>
        <Label htmlFor="status">Durum</Label>
        <select
          id="status"
          name="status"
          defaultValue={project?.status ?? "PLANNED"}
          className="mt-2 flex h-10 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
        >
          {statusOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
      <div>
        <Label htmlFor="coverImageUrl">Kapak Görsel URL</Label>
        <Input
          id="coverImageUrl"
          name="coverImageUrl"
          defaultValue={project?.coverImageUrl ?? ""}
          placeholder="https://..."
          className="mt-2"
        />
      </div>
      <div>
        <Label htmlFor="galleryImageUrls">Galeri URL&apos;leri (JSON array)</Label>
        <Input
          id="galleryImageUrls"
          name="galleryImageUrls"
          defaultValue={JSON.stringify(project?.galleryImageUrls ?? [])}
          placeholder='["https://...", "https://..."]'
          className="mt-2 font-mono text-sm"
        />
      </div>
      <div>
        <Label htmlFor="features">Özellikler (JSON array)</Label>
        <Input
          id="features"
          name="features"
          defaultValue={JSON.stringify(project?.features ?? [])}
          placeholder='["Özellik 1", "Özellik 2"]'
          className="mt-2 font-mono text-sm"
        />
      </div>
      <div className="flex gap-2 pt-4">
        <Button type="submit" disabled={loading}>
          {loading ? "Kaydediliyor..." : project ? "Güncelle" : "Oluştur"}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          İptal
        </Button>
      </div>
    </form>
  );
}
