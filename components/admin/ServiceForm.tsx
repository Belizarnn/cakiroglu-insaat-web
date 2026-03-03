"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Service } from "@prisma/client";

type ServiceFormProps = {
  service?: Service | null;
  onSubmit: (formData: FormData) => Promise<void>;
  onCancel: () => void;
};

export function ServiceForm({ service, onSubmit, onCancel }: ServiceFormProps) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    if (service) formData.set("id", service.id);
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
          defaultValue={service?.title}
          required
          className="mt-2"
        />
      </div>
      <div>
        <Label htmlFor="slug">Slug (boş bırakılırsa otomatik)</Label>
        <Input
          id="slug"
          name="slug"
          defaultValue={service?.slug}
          placeholder="hizmet-url"
          className="mt-2"
        />
      </div>
      <div>
        <Label htmlFor="shortDesc">Kısa Açıklama *</Label>
        <Textarea
          id="shortDesc"
          name="shortDesc"
          defaultValue={service?.shortDesc}
          required
          rows={3}
          className="mt-2"
        />
      </div>
      <div>
        <Label htmlFor="content">İçerik (HTML desteklenir) *</Label>
        <Textarea
          id="content"
          name="content"
          defaultValue={service?.content}
          required
          rows={10}
          className="mt-2 font-mono text-sm"
        />
      </div>
      <div className="flex gap-2 pt-4">
        <Button type="submit" disabled={loading}>
          {loading ? "Kaydediliyor..." : service ? "Güncelle" : "Oluştur"}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          İptal
        </Button>
      </div>
    </form>
  );
}
