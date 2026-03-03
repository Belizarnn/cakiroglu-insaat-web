"use client";

import { useState } from "react";
import { createService, updateService, deleteService } from "@/app/actions/services";
import { ServiceForm } from "./ServiceForm";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Service } from "@prisma/client";

export function ServicesAdmin({ services }: { services: Service[] }) {
  const [editing, setEditing] = useState<Service | null>(null);
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState<Service | null>(null);

  async function handleCreate(formData: FormData) {
    await createService(formData);
    setCreating(false);
  }

  async function handleUpdate(formData: FormData) {
    if (!editing) return;
    await updateService(editing.id, formData);
    setEditing(null);
  }

  async function handleDelete() {
    if (!deleting) return;
    await deleteService(deleting.id);
    setDeleting(null);
  }

  return (
    <div className="mt-6">
      <Button onClick={() => setCreating(true)}>Yeni Hizmet</Button>

      <div className="mt-6 overflow-hidden rounded-lg border border-stone-200 bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Başlık</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead className="w-24">İşlem</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {services.map((s) => (
              <TableRow key={s.id}>
                <TableCell className="font-medium">{s.title}</TableCell>
                <TableCell className="text-stone-500">{s.slug}</TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setEditing(s)}>
                      Düzenle
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-600 hover:text-red-700"
                      onClick={() => setDeleting(s)}
                    >
                      Sil
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={creating} onOpenChange={setCreating}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Yeni Hizmet</DialogTitle>
          </DialogHeader>
          <ServiceForm onSubmit={handleCreate} onCancel={() => setCreating(false)} />
        </DialogContent>
      </Dialog>

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Hizmet Düzenle</DialogTitle>
          </DialogHeader>
          {editing && (
            <ServiceForm
              service={editing}
              onSubmit={handleUpdate}
              onCancel={() => setEditing(null)}
            />
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Hizmeti Sil</DialogTitle>
          </DialogHeader>
          <p className="text-stone-600">
            &quot;{deleting?.title}&quot; hizmetini silmek istediğinize emin misiniz?
          </p>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => setDeleting(null)}>
              İptal
            </Button>
            <Button variant="destructive" onClick={() => handleDelete()}>
              Sil
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
