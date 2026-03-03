"use client";

import { useActionState } from "react";
import { submitContact } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [state, formAction] = useActionState(submitContact, {});

  if (state.success) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-6 text-center">
        <p className="font-medium text-green-800">
          Mesajınız başarıyla gönderildi. En kısa sürede size dönüş yapacağız.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      {state.error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
          {state.error}
        </div>
      )}
      <div>
        <Label htmlFor="fullName">Ad Soyad *</Label>
        <Input
          id="fullName"
          name="fullName"
          className="mt-2"
          placeholder="Adınız Soyadınız"
          required
        />
        {state.fieldErrors?.fullName && (
          <p className="mt-1 text-sm text-red-600">{state.fieldErrors.fullName[0]}</p>
        )}
      </div>
      <div>
        <Label htmlFor="email">E-posta *</Label>
        <Input
          id="email"
          name="email"
          type="email"
          className="mt-2"
          placeholder="ornek@email.com"
          required
        />
        {state.fieldErrors?.email && (
          <p className="mt-1 text-sm text-red-600">{state.fieldErrors.email[0]}</p>
        )}
      </div>
      <div>
        <Label htmlFor="phone">Telefon</Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          className="mt-2"
          placeholder="0555 123 45 67"
        />
      </div>
      <div>
        <Label htmlFor="subject">Konu</Label>
        <Input
          id="subject"
          name="subject"
          className="mt-2"
          placeholder="Konu"
        />
      </div>
      <div>
        <Label htmlFor="message">Mesaj *</Label>
        <Textarea
          id="message"
          name="message"
          className="mt-2"
          rows={5}
          placeholder="Mesajınızı buraya yazın..."
          required
        />
        {state.fieldErrors?.message && (
          <p className="mt-1 text-sm text-red-600">{state.fieldErrors.message[0]}</p>
        )}
      </div>
      {/* Honeypot - bot koruması: kullanıcı görmez, bot doldurursa reddederiz */}
      <div className="absolute -left-[9999px] opacity-0" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="kvkkAccepted"
          name="kvkkAccepted"
          className="mt-1 h-4 w-4 rounded border-stone-300"
          required
        />
        <Label htmlFor="kvkkAccepted" className="text-sm font-normal">
          Kişisel verilerimin KVKK kapsamında işlenmesini kabul ediyorum. *
        </Label>
      </div>
      {state.fieldErrors?.kvkkAccepted && (
        <p className="text-sm text-red-600">{state.fieldErrors.kvkkAccepted[0]}</p>
      )}
      <Button type="submit">Gönder</Button>
    </form>
  );
}
