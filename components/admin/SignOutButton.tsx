"use client";

import { signOut } from "next-auth/react";

export function SignOutButton() {
  return (
    <button
      type="button"
      onClick={() => signOut({ callbackUrl: "/admin/login" })}
      className="text-sm text-stone-500 hover:text-red-600"
    >
      Çıkış Yap
    </button>
  );
}
