"use client";

import { useState } from "react";
import { updateContactStatus } from "@/app/actions/contacts";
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
import { Button } from "@/components/ui/button";
import type { Contact } from "@prisma/client";

const statusLabels: Record<string, string> = {
  NEW: "Yeni",
  READ: "Okundu",
  FOLLOWED_UP: "Takip Edildi",
};

export function MessagesAdmin({ messages }: { messages: Contact[] }) {
  const [selected, setSelected] = useState<Contact | null>(null);

  async function setStatus(id: string, status: Contact["status"]) {
    await updateContactStatus(id, status);
    setSelected(null);
  }

  return (
    <div className="mt-6">
      <div className="overflow-hidden rounded-lg border border-stone-200 bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Gönderen</TableHead>
              <TableHead>E-posta</TableHead>
              <TableHead>Konu</TableHead>
              <TableHead>Durum</TableHead>
              <TableHead>Tarih</TableHead>
              <TableHead className="w-24">İşlem</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {messages.map((m) => (
              <TableRow key={m.id}>
                <TableCell className="font-medium">{m.fullName}</TableCell>
                <TableCell>{m.email}</TableCell>
                <TableCell>{m.subject ?? "-"}</TableCell>
                <TableCell>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      m.status === "NEW"
                        ? "bg-amber-100 text-amber-800"
                        : m.status === "READ"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-green-100 text-green-800"
                    }`}
                  >
                    {statusLabels[m.status] ?? m.status}
                  </span>
                </TableCell>
                <TableCell className="text-stone-500">
                  {new Date(m.createdAt).toLocaleDateString("tr-TR")}
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" onClick={() => setSelected(m)}>
                    Görüntüle
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Mesaj Detayı</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-4">
              <div>
                <span className="text-sm font-medium text-stone-500">Gönderen:</span>
                <p className="font-medium">{selected.fullName}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-stone-500">E-posta:</span>
                <p>{selected.email}</p>
              </div>
              {selected.phone && (
                <div>
                  <span className="text-sm font-medium text-stone-500">Telefon:</span>
                  <p>{selected.phone}</p>
                </div>
              )}
              {selected.subject && (
                <div>
                  <span className="text-sm font-medium text-stone-500">Konu:</span>
                  <p>{selected.subject}</p>
                </div>
              )}
              <div>
                <span className="text-sm font-medium text-stone-500">Mesaj:</span>
                <p className="mt-1 whitespace-pre-wrap rounded-lg bg-stone-50 p-4 text-sm">
                  {selected.message}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4">
                {selected.status !== "READ" && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setStatus(selected.id, "READ")}
                  >
                    Okundu İşaretle
                  </Button>
                )}
                {selected.status !== "FOLLOWED_UP" && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setStatus(selected.id, "FOLLOWED_UP")}
                  >
                    Takip Edildi
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
