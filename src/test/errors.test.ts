import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { errorText } from "@/lib/errors";

/**
 * The bug these guard against was invisible: `err.message` on a Convex error
 * is the serialised failure, so the branch written for the human case was the
 * one that showed a stack trace. Every test below therefore checks what a
 * person would read, not merely that something came back.
 */

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.restoreAllMocks();
});

/** A ConvexError as the client receives it: noisy text, clean `data`. */
function convexError(code: string, message: string) {
  const payload = JSON.stringify({ code, message });
  const err = new Error(
    `[CONVEX M(admin:grantRole)] [Request ID: 89cdc8e3] Server Error\n` +
      `Uncaught ConvexError: ${payload}\n` +
      `    at async handler (../convex/admin.ts:355:4)`,
  );
  (err as Error & { data: unknown }).data = { code, message };
  return err;
}

describe("errorText", () => {
  it("shows the server's sentence, not the serialised failure", () => {
    const text = errorText(convexError("forbidden", "Sign in required"), "Save failed");
    expect(text).toBe("Sign in required");
  });

  it("never leaks the machinery", () => {
    const text = errorText(convexError("forbidden", "Sign in required"), "Save failed");
    for (const marker of ["[CONVEX", "Request ID", "ConvexError", "Server Error", "   at "]) {
      expect(text).not.toContain(marker);
    }
  });

  it("recovers the message when only the serialised text survives", () => {
    // No `data` — the error crossed a boundary that dropped it.
    const err = new Error(
      `[CONVEX M(events:respondToInvite)] [Request ID: abc] Server Error\n` +
        `Uncaught ConvexError: {"code":"unknown-invite","message":"This invitation link is not valid"}\n` +
        `    at handler (../convex/events.ts:700:4)`,
    );
    expect(errorText(err, "Could not reply")).toBe("This invitation link is not valid");
  });

  it("is not confused by braces in the stack after the payload", () => {
    const err = new Error(
      `Uncaught ConvexError: {"code":"x","message":"Employer not found"}\n` +
        `    at Object.fn ({ weird: "frame" })`,
    );
    expect(errorText(err, "fallback")).toBe("Employer not found");
  });

  it("accepts a bare string payload", () => {
    const err = new Error("wrapped");
    (err as Error & { data: unknown }).data = "Title and description required";
    expect(errorText(err, "fallback")).toBe("Title and description required");
  });

  it("passes through an ordinary one-line Error", () => {
    expect(errorText(new Error("Network request failed"), "fallback")).toBe(
      "Network request failed",
    );
  });

  it("falls back for a multi-line Error with no payload", () => {
    const err = new Error("Something\n   at someFrame (file.ts:1:1)");
    expect(errorText(err, "Could not save the article")).toBe(
      "Could not save the article",
    );
  });

  it("falls back for an empty, null or unknown throw", () => {
    expect(errorText(new Error(""), "Upload failed")).toBe("Upload failed");
    expect(errorText(null, "Upload failed")).toBe("Upload failed");
    expect(errorText(undefined, "Upload failed")).toBe("Upload failed");
    expect(errorText({ nope: 1 }, "Upload failed")).toBe("Upload failed");
  });

  it("falls back rather than showing a payload that is itself noise", () => {
    const err = new Error("x");
    (err as Error & { data: unknown }).data = {
      message: "[CONVEX Q(x)] Server Error",
    };
    expect(errorText(err, "Could not load")).toBe("Could not load");
  });

  it("keeps the original for whoever is debugging", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    const err = convexError("forbidden", "Sign in required");
    errorText(err, "fallback");
    expect(spy).toHaveBeenCalledWith(err);
  });
});
