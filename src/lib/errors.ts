/**
 * Turning a thrown thing into a sentence a person should read.
 *
 * Ninety-eight places did this instead:
 *
 *   toast.error(err instanceof Error ? err.message : "Save failed");
 *
 * which looks careful and is not, because a Convex error's `message` is not a
 * sentence. It is the whole failure serialised:
 *
 *   [CONVEX M(admin:grantRole)] [Request ID: 89cdc8e3] Server Error
 *   Uncaught ConvexError: {"code":"forbidden","message":"Sign in required"}
 *       at async handler (../convex/admin.ts:355:4)
 *
 * So the one branch written for the human case was the branch that showed a
 * stack trace, and the tidy fallback only appeared for things that were not
 * Errors at all. The backend's own wording is fine -- "Sign in required",
 * "Employer not found" -- it was simply never the part that reached anyone.
 *
 * The real message lives in `err.data`, which is the value the server threw.
 * Everything here is about getting to it, and refusing to show anything else.
 */

/** Hallmarks of a string that is machinery rather than a message. */
const NOISE = [
  "[CONVEX",
  "Request ID:",
  "Uncaught ConvexError",
  "Server Error",
  "    at ",
];

const looksInternal = (text: string): boolean =>
  NOISE.some((marker) => text.includes(marker));

/** A `{ code, message }` payload, which is how this codebase throws. */
function fromData(data: unknown): string | null {
  if (typeof data === "string") return data.trim() || null;
  if (data && typeof data === "object") {
    const message = (data as { message?: unknown }).message;
    if (typeof message === "string" && message.trim()) return message.trim();
  }
  return null;
}

/**
 * Last resort: dig the payload out of a serialised message.
 *
 * Needed because an error crossing certain boundaries (a Server Action, a
 * rethrow, a non-Convex client) arrives as a plain Error whose `data` is gone
 * and whose text still contains the JSON that was thrown.
 */
function fromSerialised(text: string): string | null {
  const at = text.indexOf("ConvexError:");
  if (at === -1) return null;
  const rest = text.slice(at + "ConvexError:".length).trim();
  const open = rest.indexOf("{");
  if (open === -1) return null;
  // Scan to the matching brace rather than to the last one, so a stack trace
  // after the payload cannot swallow the parse.
  let depth = 0;
  for (let i = open; i < rest.length; i += 1) {
    if (rest[i] === "{") depth += 1;
    else if (rest[i] === "}") {
      depth -= 1;
      if (depth === 0) {
        try {
          return fromData(JSON.parse(rest.slice(open, i + 1)));
        } catch {
          return null;
        }
      }
    }
  }
  return null;
}

/**
 * The sentence to show, or `fallback` when there isn't one.
 *
 * `fallback` should say what failed in the caller's own terms -- "Could not
 * save the article" -- because it is what appears whenever the server did not
 * supply something better.
 *
 * The original is logged, so detail is kept for whoever is debugging and only
 * withheld from the person who cannot act on it.
 */
export function errorText(err: unknown, fallback: string): string {
  if (typeof console !== "undefined") console.error(err);

  // A `data` property means the server threw a structured error, and for one
  // of those the wrapper's own text is always the serialised failure. So once
  // we know that, the payload and the JSON inside the text are the only
  // places a sentence may come from -- falling back to `err.message` here
  // would print the machinery, which is the whole bug being fixed.
  const structured = !!err && typeof err === "object" && "data" in err;
  if (structured) {
    const fromPayload = fromData((err as { data: unknown }).data);
    if (fromPayload && !looksInternal(fromPayload)) return fromPayload;
  }

  if (err instanceof Error && typeof err.message === "string") {
    const dug = fromSerialised(err.message);
    if (dug && !looksInternal(dug)) return dug;
    if (structured) return fallback;

    // A message that is already a plain sentence -- a client-side guard, a
    // network failure -- is worth showing as it is. One that carries any of
    // the machinery above is not.
    const trimmed = err.message.trim();
    if (trimmed && !looksInternal(trimmed) && !trimmed.includes("\n")) {
      return trimmed;
    }
  }

  if (typeof err === "string" && err.trim() && !looksInternal(err)) {
    return err.trim();
  }

  return fallback;
}
