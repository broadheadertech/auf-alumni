/**
 * The public base URL of the web app, for links inside outgoing email.
 *
 * Every email path used to spell this itself:
 *
 *   const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
 *
 * which is a silent failure waiting to happen, and it happened. The variable
 * was never set on the Convex deployment, so eight email paths -- password
 * reset, verification, connection requests, event invitations, ID-card
 * activation, digests and billing -- all sent links to http://localhost:3000.
 * Those emails were delivered, looked fine, and were unusable by anyone but a
 * developer with the app running on that exact port.
 *
 * So this throws instead. A send that fails with a message naming the fix is
 * strictly better than a send that succeeds and delivers a dead link: the
 * first is noticed immediately, the second is noticed by a recipient who
 * cannot act on it and may not report it.
 *
 * NOTE ON THE NAME. `NEXT_PUBLIC_` is a Next.js convention: the build inlines
 * those variables into the browser bundle. Convex is a separate runtime and
 * inlines nothing -- it reads its own environment, set with
 * `npx convex env set`. A `NEXT_PUBLIC_` name in Convex code therefore reads
 * as though it arrives from the web build, and it does not. `APP_URL` is
 * preferred for that reason; the old name is still honoured so that setting
 * either one works.
 */

/** Set either of these on the Convex deployment. `APP_URL` is preferred. */
const VARS = ["APP_URL", "NEXT_PUBLIC_APP_URL"] as const;

export class MissingAppUrlError extends Error {
  constructor() {
    super(
      "APP_URL is not set on this Convex deployment, so there is no address to " +
        "put in the email. Set it with:\n\n" +
        '  npx convex env set APP_URL "https://your-domain"\n\n' +
        "For local work, the address the dev server actually listens on, e.g. " +
        '"http://localhost:3000". Nothing is sent until it is set, because a ' +
        "link to localhost is useless to the person receiving it.",
    );
    this.name = "MissingAppUrlError";
  }
}

/**
 * The app's base URL with any trailing slash removed, so callers can append
 * `/rsvp?...` without producing a double slash.
 *
 * @throws MissingAppUrlError when neither variable is set.
 */
export function appUrl(): string {
  for (const name of VARS) {
    const raw = process.env[name];
    if (raw && raw.trim().length > 0) return raw.trim().replace(/\/+$/, "");
  }
  throw new MissingAppUrlError();
}

/**
 * The same value, or null where a missing one should degrade rather than fail.
 *
 * Use this only where the link is an extra on top of a message that is still
 * worth sending without it -- never for a link that is the entire point of the
 * email, such as a password reset or an RSVP.
 */
export function appUrlOrNull(): string | null {
  try {
    return appUrl();
  } catch {
    return null;
  }
}
