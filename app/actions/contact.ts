"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";

const contactSchema = z.object({
  fullName: z.string().min(2, "Ad Soyad en az 2 karakter olmalıdır").max(100),
  email: z.string().email("Geçerli bir e-posta adresi girin").max(255),
  phone: z.string().max(20).optional(),
  subject: z.string().max(200).optional(),
  message: z.string().min(10, "Mesaj en az 10 karakter olmalıdır").max(5000),
  kvkkAccepted: z.literal(true, {
    errorMap: () => ({ message: "KVKK onayı gereklidir" }),
  }),
});

export type ContactFormState = {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string[]>;
};

export async function submitContact(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const raw = {
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    subject: formData.get("subject"),
    message: formData.get("message"),
    kvkkAccepted: formData.get("kvkkAccepted") === "on",
    website: formData.get("website") || "",
  };

  // Honeypot: bot doldurduysa sessizce reddet
  if (raw.website && String(raw.website).length > 0) {
    return { success: true };
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    parsed.error.errors.forEach((err) => {
      const path = err.path[0] as string;
      if (!fieldErrors[path]) fieldErrors[path] = [];
      fieldErrors[path].push(err.message);
    });
    return { fieldErrors, error: "Lütfen formu kontrol edin." };
  }

  try {
    await prisma.contact.create({
      data: {
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        phone: parsed.data.phone || null,
        subject: parsed.data.subject || null,
        message: parsed.data.message,
        kvkkAccepted: true,
      },
    });
    return { success: true };
  } catch (e) {
    console.error("Contact form error:", e);
    return { error: "Mesaj gönderilirken bir hata oluştu. Lütfen tekrar deneyin." };
  }
}
