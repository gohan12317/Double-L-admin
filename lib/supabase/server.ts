import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import {
  applyRememberMeToAuthCookie,
  isRememberMeEnabled,
  REMEMBER_ME_COOKIE,
} from "@/lib/auth/remember-me";

export async function createClient(options?: { rememberMe?: boolean }) {
  const cookieStore = await cookies();
  const remember =
    options?.rememberMe ??
    isRememberMeEnabled(cookieStore.get(REMEMBER_ME_COOKIE)?.value);

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },

        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(
                name,
                value,
                applyRememberMeToAuthCookie(options, remember)
              );
            });
          } catch {
            // Session refresh will be handled by Proxy.
          }
        },
      },
    }
  );
}
