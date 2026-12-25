import type { CookieOptions } from "@supabase/ssr";

export const REMEMBER_ME_COOKIE = "dll-remember-me";
export const REMEMBER_ME_MAX_AGE = 60 * 60 * 24 * 30;

export function isRememberMeEnabled(value: string | undefined) {
  return value === "1";
}

export function rememberMeCookieOptions(remember: boolean): CookieOptions {
  if (remember) {
    return {
      path: "/",
      sameSite: "lax",
      maxAge: REMEMBER_ME_MAX_AGE,
    };
  }

  return {
    path: "/",
    sameSite: "lax",
  };
}

export function applyRememberMeToAuthCookie(
  options: CookieOptions | undefined,
  remember: boolean
): CookieOptions {
  const nextOptions = { ...(options ?? {}) };

  // Keep logout / cookie-clearing behavior unchanged.
  if (nextOptions.maxAge === 0) {
    return nextOptions;
  }

  if (remember) {
    nextOptions.maxAge = REMEMBER_ME_MAX_AGE;
    delete nextOptions.expires;
    return nextOptions;
  }

  // Session cookie: removed when the browser closes.
  delete nextOptions.maxAge;
  delete nextOptions.expires;
  return nextOptions;
}
