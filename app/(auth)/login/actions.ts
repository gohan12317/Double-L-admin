"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import {
  rememberMeCookieOptions,
  REMEMBER_ME_COOKIE,
} from "@/lib/auth/remember-me";

export async function login(formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");
  const remember = formData.get("remember") === "1";

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    redirect("/login?error=missing");
  }

  const supabase = await createClient({ rememberMe: remember });

  // Step 1: Verify login credentials
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error || !data.user) {
    redirect("/login?error=invalid");
  }

  // Step 2: Verify administrator membership
  const { data: admin, error: adminError } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();

  if (adminError || !admin) {
    await supabase.auth.signOut();
    redirect("/login?error=access");
  }

  const cookieStore = await cookies();
  cookieStore.set(
    REMEMBER_ME_COOKIE,
    remember ? "1" : "0",
    rememberMeCookieOptions(remember)
  );

  // Step 3: Enter the dashboard
  revalidatePath("/", "layout");
  redirect("/dashboard");
}
