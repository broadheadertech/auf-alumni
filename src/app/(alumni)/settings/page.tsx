"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { useRouter } from "next/navigation";
import { useAuthActions } from "@convex-dev/auth/react";
import { toast } from "sonner";
import {
  Download,
  AlertTriangle,
  Briefcase,
  FileText,
  Loader2,
  Sparkles,
} from "@/components/icons";
import Link from "next/link";
import { api } from "@/lib/convex-api";
import { Button, buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { LinkArrow } from "@/components/auf/LinkArrow";

type DiscoveryProfile = {
  openToWork?: boolean;
  openToWorkNote?: string;
  openToHire?: boolean;
  openToHireNote?: string;
} | null | undefined;

export default function SettingsPage() {
  const me = useQuery(api.users.getMe);
  const myExport = useQuery(api.profiles.exportMyData);
  const myProfile = useQuery(api.profiles.getMyProfile) as DiscoveryProfile;
  const requestDeletion = useMutation(api.profiles.requestAccountDeletion);
  const recordExportRequest = useMutation(api.profiles.recordExportRequest);
  const setOpenToWork = useMutation(api.social.setOpenToWork);
  const setOpenToHire = useMutation(api.social.setOpenToHire);
  const { signOut } = useAuthActions();
  const router = useRouter();
  const [downloading, setDownloading] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);

  // Discovery banners — local mirror of profile state so the user can edit
  // both rows before saving. We sync from the server query the first time
  // it returns (and on slug changes — rare on this screen).
  const [openWork, setOpenWork] = useState(false);
  const [openWorkNote, setOpenWorkNote] = useState("");
  const [openHire, setOpenHire] = useState(false);
  const [openHireNote, setOpenHireNote] = useState("");
  const [discoveryHydrated, setDiscoveryHydrated] = useState(false);
  const [savingDiscovery, setSavingDiscovery] = useState(false);

  // Seed the form from the profile the first time it arrives, during render
  // rather than in an effect. An effect would paint the empty form first and
  // then fill it, which reads as a flicker on a slow connection. The guard
  // means a background refetch never clobbers what the user has typed.
  if (!discoveryHydrated && myProfile) {
    setDiscoveryHydrated(true);
    setOpenWork(!!myProfile.openToWork);
    setOpenWorkNote(myProfile.openToWorkNote ?? "");
    setOpenHire(!!myProfile.openToHire);
    setOpenHireNote(myProfile.openToHireNote ?? "");
  }

  const onSaveDiscovery = async () => {
    if (openWorkNote.length > 280 || openHireNote.length > 280) {
      toast.error("Notes must be 280 characters or fewer");
      return;
    }
    setSavingDiscovery(true);
    try {
      await Promise.all([
        setOpenToWork({
          on: openWork,
          note: openWork ? openWorkNote.trim() || undefined : undefined,
        }),
        setOpenToHire({
          on: openHire,
          note: openHire ? openHireNote.trim() || undefined : undefined,
        }),
      ]);
      toast.success("Discovery banners saved");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save");
    } finally {
      setSavingDiscovery(false);
    }
  };

  const onExport = async () => {
    if (!myExport) return;
    setDownloading(true);
    try {
      // Story 7.2 — log the DSR for SLA tracking
      try {
        await recordExportRequest({});
      } catch {
        // Non-fatal; logging is bookkeeping, not blocking the download
      }
      const json = JSON.stringify(myExport, null, 2);
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `auf-alumni-export-${myExport.user?._id ?? "me"}-${new Date()
        .toISOString()
        .slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success("Your data exported");
    } finally {
      setDownloading(false);
    }
  };

  const onDelete = async () => {
    setDeleting(true);
    try {
      const result = await requestDeletion({ confirmationText: confirmText });
      if (result.alreadyDeleted) {
        toast.success("Your account is already scheduled for deletion");
      } else {
        toast.success(
          "Account deletion scheduled. We'll hard-delete in 30 days.",
        );
      }
      await signOut();
      router.push("/");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not delete account",
      );
    } finally {
      setDeleting(false);
    }
  };

  const confirmEnabled =
    me?.email != null &&
    confirmText.trim().toLowerCase() === (me.email ?? "").toLowerCase();

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-6 sm:py-10">
      <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Account and data rights.
      </p>

      {me?.deletedAt && (
        <Card className="mt-6 border-destructive/40 bg-destructive/5">
          <CardContent className="p-6">
            <h2 className="font-semibold text-destructive">
              Account scheduled for deletion
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Your account was soft-deleted and will be hard-deleted on{" "}
              {me.deletedAtHardDeleteScheduledFor
                ? new Date(me.deletedAtHardDeleteScheduledFor).toLocaleDateString()
                : "the 30-day mark"}
              . To restore, contact ops@aufalumni.example.com.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Discovery banners — open-to-work / open-to-hire */}
      <Card className="mt-6">
        <CardContent className="space-y-4 p-6">
          <div className="flex items-start gap-3">
            <Sparkles
              className="h-5 w-5 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <div className="flex-1">
              <h2 className="font-semibold">Discovery banners</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Surface receptivity signals at the top of your profile and on
                discovery surfaces. Both are off by default. Switch on the
                ones you want recruiters and peers to see.
              </p>
            </div>
          </div>

          {/* Open to work */}
          <div className="space-y-2 rounded-md border border-border/60 p-4">
            <label className="flex items-start gap-3">
              <Checkbox
                checked={openWork}
                onCheckedChange={(v) => setOpenWork(v === true)}
                disabled={!discoveryHydrated}
              />
              <span className="flex-1">
                <span className="block text-sm font-medium">Open to work</span>
                <span className="block text-xs text-muted-foreground">
                  Shown as a gold banner at the top of your profile.
                </span>
              </span>
            </label>
            {openWork && (
              <div className="space-y-1.5 pl-7">
                <Label
                  htmlFor="open-to-work-note"
                  className="text-xs font-medium"
                >
                  Optional note (280 chars)
                </Label>
                <Input
                  id="open-to-work-note"
                  value={openWorkNote}
                  onChange={(e) => setOpenWorkNote(e.target.value)}
                  maxLength={280}
                  placeholder="e.g. Looking for senior FE roles, remote PH/SG."
                />
                <div className="text-right text-[11px] text-muted-foreground">
                  {openWorkNote.length} / 280
                </div>
              </div>
            )}
          </div>

          {/* Open to hire */}
          <div className="space-y-2 rounded-md border border-border/60 p-4">
            <label className="flex items-start gap-3">
              <Checkbox
                checked={openHire}
                onCheckedChange={(v) => setOpenHire(v === true)}
                disabled={!discoveryHydrated}
              />
              <span className="flex-1">
                <span className="block text-sm font-medium">
                  Open to hire: surface on company page
                </span>
                <span className="block text-xs text-muted-foreground">
                  Use this if you (or your employer) want alumni to see active
                  hiring intent on the company page.
                </span>
              </span>
            </label>
            {openHire && (
              <div className="space-y-1.5 pl-7">
                <Label
                  htmlFor="open-to-hire-note"
                  className="text-xs font-medium"
                >
                  Optional note (280 chars)
                </Label>
                <Input
                  id="open-to-hire-note"
                  value={openHireNote}
                  onChange={(e) => setOpenHireNote(e.target.value)}
                  maxLength={280}
                  placeholder="e.g. Hiring 2 junior backend engineers this quarter."
                />
                <div className="text-right text-[11px] text-muted-foreground">
                  {openHireNote.length} / 280
                </div>
              </div>
            )}
          </div>

          <div>
            <Button
              type="button"
              onClick={onSaveDiscovery}
              disabled={!discoveryHydrated || savingDiscovery}
            >
              {savingDiscovery ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving…
                </>
              ) : (
                <>
                  <Briefcase className="mr-2 h-4 w-4" />
                  Save discovery banners
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Resume management */}
      <Card className="mt-6">
        <CardContent className="space-y-3 p-6">
          <div className="flex items-start gap-3">
            <FileText
              className="h-5 w-5 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <div className="flex-1">
              <h2 className="font-semibold">Resume / CV</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Upload a default resume to attach to job applications, or
                auto-generate one from your profile fields.
              </p>
            </div>
          </div>
          <Link
            href="/settings/resume"
            className={buttonVariants({ variant: "outline" })}
          >
            Manage resume <LinkArrow />
          </Link>
        </CardContent>
      </Card>

      {/* DPA self-export (Story 3.6) */}
      <Card className="mt-6">
        <CardContent className="space-y-3 p-6">
          <div className="flex items-start gap-3">
            <Download
              className="h-5 w-5 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <div className="flex-1">
              <h2 className="font-semibold">Export my data</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Download a JSON file with your account data, profile,
                verification submissions, and any audit entries about your
                account. This is your DPA right to portability.
              </p>
            </div>
          </div>
          <div>
            <Button
              type="button"
              onClick={onExport}
              disabled={!myExport || downloading}
            >
              {downloading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Preparing…
                </>
              ) : (
                <>
                  <Download className="mr-2 h-4 w-4" />
                  Download my data (JSON)
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Account deletion (Story 3.7) */}
      <Card className="mt-6 border-destructive/40">
        <CardContent className="space-y-3 p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="h-5 w-5 shrink-0 text-destructive"
              aria-hidden="true"
            />
            <div className="flex-1">
              <h2 className="font-semibold">Delete my account</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Soft-deletes immediately (profile hidden, connections cleared,
                verification artifacts purged). Hard-delete runs 30 days later
                and is irreversible.
              </p>
            </div>
          </div>
          {!me?.deletedAt && (
            <AlertDialog>
              <AlertDialogTrigger
                className={buttonVariants({ variant: "destructive" })}
              >
                Delete my account…
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>
                    Permanently delete your AUF Alumni account?
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    Your profile, connections, and data export are removed
                    immediately. After 30 days, the underlying records are
                    hard-deleted and cannot be restored.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <div className="space-y-2 py-2">
                  <Label htmlFor="confirm">
                    Type your email ({me?.email ?? "—"}) to confirm
                  </Label>
                  <Input
                    id="confirm"
                    value={confirmText}
                    onChange={(e) => setConfirmText(e.target.value)}
                    autoComplete="off"
                  />
                </div>
                <AlertDialogFooter>
                  <AlertDialogCancel disabled={deleting}>
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={(e) => {
                      e.preventDefault();
                      if (confirmEnabled) onDelete();
                    }}
                    disabled={!confirmEnabled || deleting}
                  >
                    {deleting ? "Deleting…" : "Permanently delete"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
