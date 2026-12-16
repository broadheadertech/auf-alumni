/**
 * The 404 message, shared by the root not-found page (which adds the public
 * masthead and footer itself) and the marketing group's not-found page
 * (which sits inside the marketing layout, so already has them).
 */

import Link from "next/link";

export function NotFoundBody() {
  return (
    <header className="pub-ph">
      <div className="pub-wrap">
        <nav className="pub-crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden>/</span>
          <span aria-current="page">404</span>
        </nav>
        <h1>We couldn&apos;t find that page</h1>
        <p className="pub-lead">
          The link may be out of date, or the page may have moved. If you followed
          it from an email, the content behind it might have been removed.
        </p>
        <div className="pub-btns">
          <Link href="/" className="pub-btn">
            Go to the home page
          </Link>
          <Link href="/careers" className="pub-btn is-o">
            Browse open roles
          </Link>
          <Link href="/help" className="pub-lk">
            Help centre
          </Link>
        </div>
      </div>
    </header>
  );
}
