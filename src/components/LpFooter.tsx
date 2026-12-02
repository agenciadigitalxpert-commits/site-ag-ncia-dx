import Link from "next/link";
import { site } from "@/config/site";

async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

/** Rodapé mínimo das landing pages: só o essencial (LGPD), sem links que tiram a pessoa da página. */
export function LpFooter() {
  return (
    <footer className="surface-dark border-t border-white/10 bg-[#090909] py-8 text-[0.8125rem] text-[#a3a3a3]">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 pb-20 sm:flex-row sm:items-center sm:justify-between sm:px-8 md:pb-0">
        <p>© <Year /> {site.name}</p>
        <Link href="/politica-de-privacidade" className="underline-offset-4 hover:text-white hover:underline">
          Política de privacidade
        </Link>
      </div>
    </footer>
  );
}
