"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import "./fec.css";

export function FecShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const home = "/fec/cartografia";
  return (
    <main className="fec-area min-h-screen text-stone-900">
      <header className="bg-semear-green text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-2">
          <Link href={home} className="font-semibold">SEMEAR Territórios <span className="ml-1 rounded border border-white/50 px-2 py-1 text-xs">FEC</span></Link>
          <a className="px-2 py-3 text-sm" href="/auth/logout">Sair</a>
        </div>
      </header>
      <nav aria-label="Área FEC" className="border-b bg-white">
        <div className="mx-auto flex max-w-5xl px-3">
          {[[home,"Trabalhos"],[home+"/acervo","Relatórios"],[home+"/minuta","Minuta local"]].map(([href,label])=>
            <Link key={href} href={href} aria-current={path===href?"page":undefined}
              className="flex-1 border-b-[3px] border-transparent px-1 py-3 text-center text-sm font-semibold text-stone-600 aria-[current=page]:border-semear-green aria-[current=page]:text-semear-green sm:flex-none sm:px-6">{label}</Link>)}
        </div>
      </nav>
      <div className="mx-auto max-w-5xl px-3 py-5 sm:px-5">{children}</div>
    </main>
  );
}
