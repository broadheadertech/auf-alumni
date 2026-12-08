"use client";

/**
 * Public RSVP confirmation — reached from the event invitation email's
 * one-tap buttons (?t=<invite token>&r=yes|maybe|no). No login required: the
 * token in the link is the identity.
 *
 * This page used to render "RSVP recorded" from the query string alone, while
 * running only a read query. It told every visitor their answer was saved and
 * saved nothing. It now submits the answer and reports what actually
 * happened — including when it fails.
 *
 * Links sent before tokens existed carry ?e=<eventId> and cannot be recorded,
 * because they identify the event but not the person. Those are told so
 * plainly rather than shown a false confirmation.
 */

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMutation, useQuery } from "convex/react";
import {
  AlertTriangle,
  CalendarCheck,
  CheckCircle2,
  HelpCircle,
  Loader2,
  XCircle,
} from "lucide-react";
import { api } from "@/lib/convex-api";
import { errorText } from "@/lib/errors";

function fmtEventTime(ms: number): string {
  return new Date(ms).toLocaleString("en-PH", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Manila",
  });
}

const RESPONSES = {
  yes: {
    label: "Going",
    Icon: CheckCircle2,
    tone: "text-emerald-600 dark:text-emerald-400",
    verb: "You're marked as attending",
  },
  maybe: {
    label: "Maybe",
    Icon: HelpCircle,
    tone: "text-amber-600 dark:text-amber-400",
    verb: "You're marked as a maybe",
  },
  no: {
    label: "Not attending",
    Icon: XCircle,
    tone: "text-muted-foreground",
    verb: "Thanks for letting us know",
  },
} as const;

type ResponseKey = keyof typeof RESPONSES;

const isResponse = (v: string): v is ResponseKey =>
  v === "yes" || v === "maybe" || v === "no";

export default function RsvpPage() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-4 py-16 text-center">
      {children}
      <Link
        href="/"
        className="mt-8 text-sm text-muted-foreground underline underline-offset-4"
      >
        AUF Alumni Network
      </Link>
    </main>
  );
}

function Inner() {
  const sp = useSearchParams();
  const token = sp.get("t") ?? "";
  const legacyEventId = sp.get("e") ?? "";
  const raw = sp.get("r") ?? "";
  const wanted: ResponseKey | null = isResponse(raw) ? raw : null;

  const invite = useQuery(api.events.getInvite, token ? { token } : "skip");
  const respond = useMutation(api.events.respondToInvite);

  const [state, setState] = useState<"idle" | "saving" | "saved" | "failed">(
    "idle",
  );
  const [saved, setSaved] = useState<ResponseKey | null>(null);
  const [error, setError] = useState<string | null>(null);
  // One submission per visit, even though effects may run twice in dev.
  const sentRef = useRef(false);

  useEffect(() => {
    if (!token || !wanted || sentRef.current) return;
    sentRef.current = true;
    setState("saving");
    respond({ token, response: wanted })
      .then(() => {
        setSaved(wanted);
        setState("saved");
      })
      .catch((e: unknown) => {
        // Was a hand-rolled strip of one leading bracket group, which left
        // the rest of the serialised failure on screen for the invitee.
        setError(errorText(e, "We could not record your reply."));
        setState("failed");
      });
  }, [token, wanted, respond]);

  // --- a link from before tokens existed, or one missing its response
  if (!token) {
    return (
      <Shell>
        <AlertTriangle className="h-11 w-11 text-amber-600 dark:text-amber-400" />
        <h1 className="mt-3 text-lg font-semibold">This link is out of date</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {legacyEventId
            ? "It was sent before replies could be recorded, so it cannot be used to answer. Ask the organiser to send the invitation again."
            : "The address is missing its invitation code. Open the link straight from the invitation email."}
        </p>
      </Shell>
    );
  }

  if (invite === undefined) {
    return (
      <Shell>
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </Shell>
    );
  }

  if (invite === null) {
    return (
      <Shell>
        <AlertTriangle className="h-11 w-11 text-amber-600 dark:text-amber-400" />
        <h1 className="mt-3 text-lg font-semibold">
          This invitation is no longer valid
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          The link may have been superseded, or the event may have been
          cancelled.
        </p>
      </Shell>
    );
  }

  const eventLine = (
    <div className="mt-5 rounded-lg border border-border bg-muted/30 px-4 py-3 text-sm">
      <p className="font-medium">{invite.eventTitle}</p>
      <p className="mt-0.5 text-muted-foreground">
        {fmtEventTime(invite.startsAt)}
        {invite.location ? ` · ${invite.location}` : ""}
      </p>
    </div>
  );

  // --- the answer is in flight
  if (state === "saving") {
    return (
      <Shell>
        <Loader2 className="h-11 w-11 animate-spin text-muted-foreground" />
        <h1 className="mt-3 text-lg font-semibold">Recording your reply…</h1>
        {eventLine}
      </Shell>
    );
  }

  // --- it failed; say so rather than imply success
  if (state === "failed") {
    return (
      <Shell>
        <AlertTriangle className="h-11 w-11 text-destructive" />
        <h1 className="mt-3 text-lg font-semibold">
          We could not record your reply
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{error}</p>
        {eventLine}
        <p className="mt-4 text-sm text-muted-foreground">
          Try the link again, or reply to the invitation email.
        </p>
      </Shell>
    );
  }

  // --- recorded, now or on an earlier visit
  const shown: ResponseKey | null =
    saved ?? (invite.response && isResponse(invite.response) ? invite.response : null);

  if (shown) {
    const resp = RESPONSES[shown];
    return (
      <Shell>
        <resp.Icon className={`h-11 w-11 ${resp.tone}`} />
        <h1 className="mt-3 text-lg font-semibold">
          RSVP recorded — {resp.label}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{resp.verb}.</p>
        {eventLine}
        <p className="mt-4 text-xs text-muted-foreground">
          Changed your mind? Use the other button in the invitation email and
          this will be updated.
        </p>
      </Shell>
    );
  }

  // --- a valid invitation opened without a response in the link
  return (
    <Shell>
      <CalendarCheck className="h-11 w-11 text-muted-foreground" />
      <h1 className="mt-3 text-lg font-semibold">You&apos;re invited</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Use one of the buttons in the invitation email to reply.
      </p>
      {eventLine}
    </Shell>
  );
}
