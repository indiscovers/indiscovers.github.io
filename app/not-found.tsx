import { getLanguage } from "@/lib/language";

export default async function NotFound() {
  const id = (await getLanguage()) === "id";
  return (
    <main className="grid min-h-screen content-center justify-items-center gap-5 px-6 text-center">
      <h1>404</h1>
      <p>{id ? "Halaman tidak ditemukan." : "Page not found."}</p>
      <a className="underline underline-offset-4" href="/">
        {id ? "Kembali ke beranda" : "Go home"}
      </a>
    </main>
  );
}
