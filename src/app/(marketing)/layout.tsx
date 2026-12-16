import { MarketingNav, MarketingFooter } from "@/components/auf/MarketingChrome";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div data-density="cozy" className="pub flex min-h-screen flex-col">
      <MarketingNav />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <MarketingFooter />
    </div>
  );
}
