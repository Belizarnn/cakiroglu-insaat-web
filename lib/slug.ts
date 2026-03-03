/**
 * Türkçe karakterleri normalize ederek slug üretir.
 */

const TR_MAP: Record<string, string> = {
  ç: "c",
  Ç: "c",
  ğ: "g",
  Ğ: "g",
  ı: "i",
  İ: "i",
  I: "i", // Türkçe'de ASCII I → ı (dotless), sonra ı→i
  ö: "o",
  Ö: "o",
  ş: "s",
  Ş: "s",
  ü: "u",
  Ü: "u",
};

export function slugify(text: string): string {
  // Önce Türkçe karakterleri ASCII'ye çevir (toLowerCase öncesi - İ → i için önemli)
  let result = text.trim();
  for (const [tr, en] of Object.entries(TR_MAP)) {
    result = result.replace(new RegExp(tr, "g"), en);
  }
  result = result.toLowerCase();

  result = result
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  return result;
}
