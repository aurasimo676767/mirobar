"use server";

import { redirect } from "next/navigation";
import { checkAdminPassword, createSession } from "@/lib/session";

export type LoginState = { error?: string } | undefined;

export async function login(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const password = String(formData.get("password") ?? "");

  if (!process.env.ADMIN_PASSWORD) {
    return {
      error:
        "ADMIN_PASSWORD non è impostata su questo progetto. Impostala tra le variabili d'ambiente di Vercel.",
    };
  }

  if (!checkAdminPassword(password)) {
    return { error: "Password errata." };
  }

  await createSession();
  redirect("/admin");
}
