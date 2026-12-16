"use client";

/**
 * Cookie notice: a bar pinned to the bottom of the public pages, plus a
 * "Manage cookies" dialog with an analytics switch. The footer's "Cookie
 * settings" button reopens the dialog.
 *
 * UI only. The visitor's choice is remembered in localStorage so the bar
 * doesn't return on every page, but nothing here turns analytics on or off —
 * that wiring is a separate (non-UI) change.
 */

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";

const KEY = "auf-cookie-choice";
const OPEN_EVENT = "auf:cookie-settings";
const CHANGE_EVENT = "auf:cookie-choice";

type Choice = "all" | "essential";

/** Ask the notice to open its dialog (used by the footer button). */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

function readChoice(): Choice | null {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "all" || v === "essential" ? v : null;
  } catch {
    return null;
  }
}

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(CHANGE_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(CHANGE_EVENT, cb);
  };
}

function saveChoice(choice: Choice) {
  try {
    window.localStorage.setItem(KEY, choice);
  } catch {
    // Private mode or storage disabled: the bar simply shows again next time.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function CookieNotice() {
  // "pending" on the server and during hydration, so the bar never flashes
  // for someone who has already chosen.
  const choice = useSyncExternalStore(
    subscribe,
    () => readChoice() ?? "none",
    () => "pending",
  );
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [analytics, setAnalytics] = useState(false);

  const openDialog = useCallback(() => {
    setAnalytics(readChoice() === "all");
    dialogRef.current?.showModal();
  }, []);

  useEffect(() => {
    window.addEventListener(OPEN_EVENT, openDialog);
    return () => window.removeEventListener(OPEN_EVENT, openDialog);
  }, [openDialog]);

  const decide = (c: Choice) => {
    saveChoice(c);
    if (dialogRef.current?.open) dialogRef.current.close();
  };

  return (
    <>
      {choice === "none" && (
        <section className="pub-ckb" aria-label="Cookie notice">
          <div className="pub-wrap">
            <div>
              <h2>Cookies on AUF Alumni</h2>
              <p>
                We use essential cookies to keep you signed in. With your permission, we
                also use analytics cookies to see how the network is used. Read our{" "}
                <Link className="pub-lk" href="/legal/cookies">
                  cookie policy
                </Link>
                .
              </p>
            </div>
            <div className="pub-btns">
              <button type="button" className="pub-btn" onClick={() => decide("all")}>
                Accept all
              </button>
              <button type="button" className="pub-btn is-o" onClick={() => decide("essential")}>
                Essential only
              </button>
              <button type="button" className="pub-lk" onClick={openDialog}>
                Manage cookies
              </button>
            </div>
          </div>
        </section>
      )}

      <dialog ref={dialogRef} className="pub-ckd" aria-labelledby="pub-ckd-title">
        <h2 id="pub-ckd-title">Manage cookies</h2>
        <p>
          Choose which cookies AUF Alumni can use. You can change this any time from
          Cookie settings in the footer.
        </p>
        <div className="pub-ckr">
          <div>
            <h3>Essential</h3>
            <p>Keep you signed in, remember your privacy and language choices, and protect forms.</p>
          </div>
          <b>Always on</b>
        </div>
        <div className="pub-ckr">
          <div>
            <h3 id="pub-ckd-analytics">Analytics</h3>
            <p>Show us which pages and features are used, so we can improve them.</p>
          </div>
          <button
            type="button"
            className="pub-sw"
            role="switch"
            aria-checked={analytics}
            aria-labelledby="pub-ckd-analytics"
            onClick={() => setAnalytics((v) => !v)}
          >
            <i />
          </button>
        </div>
        <div className="pub-btns">
          <button
            type="button"
            className="pub-btn"
            onClick={() => decide(analytics ? "all" : "essential")}
          >
            Save choices
          </button>
          <button type="button" className="pub-btn is-o" onClick={() => decide("all")}>
            Accept all
          </button>
        </div>
      </dialog>
    </>
  );
}
