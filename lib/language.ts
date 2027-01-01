import { cookies } from "next/headers";

export async function getLanguage() {
  return (await cookies()).get("language")?.value === "id" ? "id" : "en";
}

export async function changeLanguage(language: "id" | "en") {
  "use server";
  if (language !== "id" && language !== "en") return;
  (await cookies()).set("language", language, {
    maxAge: 365 * 24 * 60 * 60,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
}
