import { AppShell } from "@/components/app-shell";
import Header from "@/components/header";
import type { PropsWithChildren } from "react";

export default function AppLayout({ children }: PropsWithChildren) {
  return (
    <AppShell>
      <div className="flex flex-col min-h-dvh">
        <Header />
        <main className="flex-1">
          {children}
        </main>
      </div>
    </AppShell>
  )
}