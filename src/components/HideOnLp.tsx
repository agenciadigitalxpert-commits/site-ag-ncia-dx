"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Esconde o conteúdo (ex.: rodapé completo) nas landing pages de anúncio (/lp/...). */
export function HideOnLp({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  return pathname.startsWith("/lp/") ? null : <>{children}</>;
}
