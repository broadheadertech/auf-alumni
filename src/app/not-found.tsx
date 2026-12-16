/**
 * 404. Previously Next's bare default, which says "This page could not be
 * found" on a white page and offers nowhere to go. Rendered with the public
 * masthead and footer so a lost visitor has the whole site to hand.
 */

import { MarketingFooter, MarketingNav } from "@/components/auf/MarketingChrome";
import { NotFoundBody } from "@/components/auf/NotFoundBody";

export default function NotFound() {
  return (
    <div className="pub flex min-h-screen flex-col">
      <MarketingNav />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <NotFoundBody />
      </main>
      <MarketingFooter />
    </div>
  );
}
