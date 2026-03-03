"use client";

import { useState } from "react";
import { createProject, updateProject, deleteProject } from "@/app/actions/projects";
import { ProjectForm } from "./ProjectForm";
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
import type { Project } from "@prisma/client";

const typeLabels: Record<string, string> = {
  RESIDENTIAL: "Konut",
  VILLA: "Villa",
  COMMERCIAL: "Ticari",
};
const statusLabels: Record<string, string> = {
  COMPLETED: "Tamamlandı",
  ONGOING: "Devam Ediyor",
  PLANNED: "Planlanan",
};

export function ProjectsAdmin({ projects }: { projects: Project[] }) {
  const [editing, setEditing] = useState<Project | null>(null);
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState<Project | null>(null);

  async function handleCreate(formData: FormData) {
    await createProject(formData);
    setCreating(false);
  }

  async function handleUpdate(formData: FormData) {
    if (!editing) return;
    await updateProject(editing.id, formData);
    setEditing(null);
  }

  async function handleDelete() {
    if (!deleting) return;
    await deleteProject(deleting.id);
    setDeleting(null);
  }

  return (
    <div className="mt-6">
      <Button onClick={() => setCreating(true)}>Yeni Proje</Button>

      <div className="mt-6 overflow-hidden rounded-lg border border-stone-200 bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Başlık</TableHead>
              <TableHead>Tip</TableHead>
              <TableHead>Durum</TableHead>
              <TableHead>Konum</TableHead>
              <TableHead className="w-24">İşlem</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map((p) => (
              <TableRow key={p.id}>
                <TableCell className="font-medium">{p.title}</TableCell>
                <TableCell>{typeLabels[p.type] ?? p.type}</TableCell>
                <TableCell>{statusLabels[p.status] ?? p.status}</TableCell>
                <TableCell>{p.location ?? "-"}</TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setEditing(p)}
                    >
                      Düzenle
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-600 hover:text-red-700"
                      onClick={() => setDeleting(p)}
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
            <DialogTitle>Yeni Proje</DialogTitle>
          </DialogHeader>
          <ProjectForm
            onSubmit={handleCreate}
            onCancel={() => setCreating(false)}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Proje Düzenle</DialogTitle>
          </DialogHeader>
          {editing && (
            <ProjectForm
              project={editing}
              onSubmit={handleUpdate}
              onCancel={() => setEditing(null)}
            />
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Projeyi Sil</DialogTitle>
          </DialogHeader>
          <p className="text-stone-600">
            &quot;{deleting?.title}&quot; projesini silmek istediğinize emin misiniz?
          </p>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => setDeleting(null)}>
              İptal
            </Button>
            <Button
              variant="destructive"
              onClick={() => handleDelete()}
            >
              Sil
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
