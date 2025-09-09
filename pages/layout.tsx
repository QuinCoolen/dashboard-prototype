import { ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <main className="flex min-h-screen flex-col items-center justify-center py-2">
        {children}
      </main>
      <Toaster />
    </>
  );
}
