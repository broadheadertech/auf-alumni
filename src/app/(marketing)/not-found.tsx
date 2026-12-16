/**
 * 404 for public pages that call notFound() (a missing profile, company or
 * article). The marketing layout already supplies the masthead and footer,
 * so this renders only the message; the root not-found would add them twice.
 */

import { NotFoundBody } from "@/components/auf/NotFoundBody";

export default function MarketingNotFound() {
  return <NotFoundBody />;
}
