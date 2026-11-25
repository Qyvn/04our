import type { Metadata } from "next";
import { PurchasesProvider } from "@/components/PurchasesProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { withBase } from "@/lib/paths";

export const metadata: Metadata = {
  icons: { icon: withBase("/favicon.ico") },
};

export default function MusicSiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <PurchasesProvider>
      <SiteHeader />
      {children}
      <SiteFooter />
    </PurchasesProvider>
  );
}
