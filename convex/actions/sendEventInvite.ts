/**
 * sendEventInvite action — emails an alumna an event invitation with one-tap
 * RSVP buttons (Yes / Maybe / No), via Resend. The RSVP links point at the
 * public /rsvp page. Public action so the admin event surface can call it.
 */

"use node";

import { v } from "convex/values";
import { render } from "@react-email/render";
import { action } from "../_generated/server";
import { internal } from "../_generated/api";
import { EventInviteEmail } from "../../src/emails/EventInvite";
import { appUrl as appUrlBase } from "../helpers/appUrl";

export const sendEventInvite = action({
  args: {
    to: v.string(),
    recipientName: v.optional(v.string()),
    eventId: v.string(),
    eventTitle: v.string(),
    eventWhen: v.string(),
    eventLocation: v.string(),
    eventDescription: v.string(),
  },
  handler: async (ctx, args): Promise<unknown> => {
    const appUrl = appUrlBase();

    // Record the invitation first and link by its token. The link used to
    // carry the raw event id, which identified the event but not the person,
    // so the page it opened had nothing to record an answer against -- it
    // showed "RSVP recorded" and wrote nothing. The token is the identity.
    const { token }: { token: string; reused: boolean } = await ctx.runMutation(
      internal.events.createInvite,
      {
        eventId: args.eventId,
        email: args.to,
        invitedName: args.recipientName,
      },
    );
    const base = `${appUrl}/rsvp?t=${encodeURIComponent(token)}`;
    const html = await render(
      EventInviteEmail({
        recipientName: args.recipientName,
        eventTitle: args.eventTitle,
        eventWhen: args.eventWhen,
        eventLocation: args.eventLocation,
        eventDescription: args.eventDescription,
        yesUrl: `${base}&r=yes`,
        maybeUrl: `${base}&r=maybe`,
        noUrl: `${base}&r=no`,
      }),
    );
    return await ctx.runAction(internal.actions.email.send, {
      to: args.to,
      subject: `You're invited: ${args.eventTitle}`,
      html,
    });
  },
});
