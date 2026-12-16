/*
 * Icons: Streamline Ultimate (free set) by Streamline, https://www.streamlinehq.com
 * Licensed CC BY 4.0, https://creativecommons.org/licenses/by/4.0/
 * Copied into the repo so the app has no runtime icon dependency. Exported
 * under the lucide-react names the codebase already used, so call sites are
 * unchanged. A few glyphs the free set lacks (plus, X, chevrons, some file,
 * calendar and shield variants) are drawn here in the same 1.5px line style.
 * Generated; edit the mapping, not the paths, when swapping an icon.
 */
import { forwardRef, type ReactNode, type SVGProps } from "react";

export type LucideProps = Omit<SVGProps<SVGSVGElement>, "ref"> & {
  size?: number | string;
  absoluteStrokeWidth?: boolean;
};
export type LucideIcon = React.ForwardRefExoticComponent<
  LucideProps & React.RefAttributes<SVGSVGElement>
>;

function make(name: string, slug: string, children: ReactNode): LucideIcon {
  const Icon = forwardRef<SVGSVGElement, LucideProps>(function Icon(
    { size = 24, strokeWidth = 1.5, absoluteStrokeWidth, className, children: extra, ...rest },
    ref,
  ) {
    const sw = absoluteStrokeWidth ? (Number(strokeWidth) * 24) / Number(size) : strokeWidth;
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden={rest["aria-label"] || rest["aria-labelledby"] ? undefined : true}
        focusable="false"
        data-icon={slug}
        className={className ? `icon icon-${slug} ${className}` : `icon icon-${slug}`}
        {...rest}
      >
        {children}
        {extra}
      </svg>
    );
  });
  Icon.displayName = name;
  return Icon;
}

/** custom */
export const AlertTriangle = make("AlertTriangle", "alert-triangle", <><path d="M13.341 1.92a1.5 1.5 0 0 0-2.683 0L.909 21.42a1.5 1.5 0 0 0 1.341 2.08h19.5a1.5 1.5 0 0 0 1.341-2.08z" /><path d="M12 9v6" /><path d="M12 18.75a.375.375 0 1 1 0-.75m0 .75a.375.375 0 1 0 0-.75" /></>);
/** archive-locker */
export const Archive = make("Archive", "archive", <><path d="M2.251.75H21.75s1.5 0 1.5 1.5v19.5s0 1.5-1.5 1.5H2.251s-1.5 0-1.5-1.5V2.25s0-1.5 1.5-1.5m-1.5 7.5h22.498M.751 15.75h22.498" /><path d="M15 18.75a.75.75 0 0 1-.75.75h-4.5a.75.75 0 0 1-.75-.75m6-7.5a.75.75 0 0 1-.75.75h-4.5a.75.75 0 0 1-.75-.75m6-7.5a.75.75 0 0 1-.75.75h-4.5A.75.75 0 0 1 9 3.75" /></>);
/** arrow-right */
export const ArrowDown = make("ArrowDown", "arrow-down", <g transform="rotate(90 12 12)"><path d="M.75 12h22.5m-10.5 10.5L23.25 12L12.75 1.5" /></g>);
/** custom */
export const ArrowDownRight = make("ArrowDownRight", "arrow-down-right", <><path d="M3.75 3.75l16.5 16.5m0-12v12h-12" /></>);
/** arrow-right */
export const ArrowLeft = make("ArrowLeft", "arrow-left", <g transform="rotate(180 12 12)"><path d="M.75 12h22.5m-10.5 10.5L23.25 12L12.75 1.5" /></g>);
/** arrow-right */
export const ArrowRight = make("ArrowRight", "arrow-right", <><path d="M.75 12h22.5m-10.5 10.5L23.25 12L12.75 1.5" /></>);
/** arrow-right */
export const ArrowUp = make("ArrowUp", "arrow-up", <g transform="rotate(-90 12 12)"><path d="M.75 12h22.5m-10.5 10.5L23.25 12L12.75 1.5" /></g>);
/** move-expand-vertical */
export const ArrowUpDown = make("ArrowUpDown", "arrow-up-down", <><path d="m3.75 15l7.72 7.72a.75.75 0 0 0 1.06 0L20.25 15M3.75 9l7.72-7.72a.75.75 0 0 1 1.06 0L20.25 9" /></>);
/** custom */
export const ArrowUpRight = make("ArrowUpRight", "arrow-up-right", <><path d="M3.75 20.25l16.5-16.5m-12 0h12v12" /></>);
/** award-ribbon-star-1 */
export const Award = make("Award", "award", <><path d="M4.807 13.042L.75 18l3.75.75l1.5 4.5l3.944-6.258m9.249-3.95L23.25 18l-3.75.75l-1.5 4.5l-3.944-6.258" /><path d="M3.75 9a8.25 8.25 0 1 0 16.5 0a8.25 8.25 0 0 0-16.5 0" /><path d="m12.531 4.292l1.248 2.458h2.127a.582.582 0 0 1 .419 1l-1.953 1.918l1.082 2.485a.588.588 0 0 1-.839.737L12 11.419l-2.615 1.47a.59.59 0 0 1-.839-.736l1.082-2.485l-1.953-1.922a.582.582 0 0 1 .419-1h2.127l1.249-2.454a.6.6 0 0 1 1.061 0" /></>);
/** check-badge */
export const BadgeCheck = make("BadgeCheck", "badge-check", <><path d="m15.75 9.749l-3.981 5.308a.75.75 0 0 1-1.13.08L8.25 12.749" /><path d="M10.73 1.357a1.63 1.63 0 0 1 2.54 0l1.512 1.881a1.63 1.63 0 0 0 1.446.6l2.4-.261a1.63 1.63 0 0 1 1.8 1.8l-.261 2.4a1.63 1.63 0 0 0 .6 1.446l1.881 1.512a1.63 1.63 0 0 1 0 2.54l-1.887 1.505a1.63 1.63 0 0 0-.6 1.447l.261 2.4a1.63 1.63 0 0 1-1.8 1.8l-2.4-.261a1.63 1.63 0 0 0-1.446.6L13.27 22.64a1.63 1.63 0 0 1-2.54 0l-1.511-1.88a1.63 1.63 0 0 0-1.447-.6l-2.4.261a1.627 1.627 0 0 1-1.8-1.8l.261-2.4a1.63 1.63 0 0 0-.6-1.447l-1.88-1.511a1.63 1.63 0 0 1 0-2.54l1.88-1.512a1.63 1.63 0 0 0 .6-1.446l-.261-2.4a1.63 1.63 0 0 1 1.8-1.8l2.4.261a1.63 1.63 0 0 0 1.447-.6z" /></>);
/** delete */
export const Ban = make("Ban", "ban", <><path d="M.75 12a11.25 11.25 0 1 0 22.5 0a11.25 11.25 0 0 0-22.5 0m3.295 7.955l15.91-15.91" /></>);
/** custom */
export const BarChart3 = make("BarChart3", "bar-chart-3", <><path d="M.75 23.25h22.5" /><path d="M3.75 23.25v-9h4.5v9m3.75 0V6.75h4.5v16.5m3.75 0V.75h-4.5" /></>);
/** alarm-bell-ring */
export const Bell = make("Bell", "bell", <><path d="M6.814 4.266a6.35 6.35 0 0 0-2.47 2.471M5.975 1.5A6.5 6.5 0 0 0 1.5 5.976M4.5 18h15m0 0S18 16.694 18 12c0-3.75-2.562-7.068-6-7.068S6 8.25 6 12c0 4.719-1.5 6-1.5 6m9 3a1.5 1.5 0 1 1-3 0M12 4.932V3m5.186 1.266a6.33 6.33 0 0 1 2.47 2.471M18.025 1.5A6.5 6.5 0 0 1 22.5 5.976" /></>);
/** book-open-bookmark */
export const BookOpen = make("BookOpen", "book-open", <><path d="M12 22.8V5.387S9.545 2.66 1.268 2.55a.514.514 0 0 0-.52.52v16.374a.516.516 0 0 0 .5.52C9.543 20.071 12 22.8 12 22.8" /><path d="M9 11.855A21.3 21.3 0 0 0 3.74 10.8M9 16.05A21.3 21.3 0 0 0 3.74 15M15 11.855a21.3 21.3 0 0 1 5.26-1.055M15 16.05c1.702-.57 3.47-.923 5.26-1.05" /><path d="M20.26 2.67q1.139-.1 2.472-.12a.514.514 0 0 1 .518.52v16.374a.516.516 0 0 1-.5.52C14.457 20.071 12 22.8 12 22.8m0 0V5.387s1.143-1.27 4.5-2.111" /><path d="M20.25 7.8V1.2a24 24 0 0 0-3.75.6v6l1.875-1.5z" /></>);
/** custom */
export const Bookmark = make("Bookmark", "bookmark", <><path d="M20.25 23.25L12 17.25l-8.25 6V2.25A1.5 1.5 0 0 1 5.25.75h13.5a1.5 1.5 0 0 1 1.5 1.5z" /></>);
/** custom */
export const BookmarkCheck = make("BookmarkCheck", "bookmark-check", <><path d="M20.25 23.25L12 17.25l-8.25 6V2.25A1.5 1.5 0 0 1 5.25.75h13.5a1.5 1.5 0 0 1 1.5 1.5z" /><path d="m8.25 8.25l2.25 2.25l5.25-5.25" /></>);
/** custom */
export const Briefcase = make("Briefcase", "briefcase", <><path d="M2.25 6.75h19.5a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5H2.25a1.5 1.5 0 0 1-1.5-1.5v-12a1.5 1.5 0 0 1 1.5-1.5m6 0v-3a1.5 1.5 0 0 1 1.5-1.5h4.5a1.5 1.5 0 0 1 1.5 1.5v3M.75 12.75h22.5M12 11.25v3" /></>);
/** office-building-double */
export const Building = make("Building", "building", <><g strokeMiterlimit="10"><path d="M23.25 23.25H.75m0 0V1.75c0-.6.4-1 1-1h14c.6 0 1 .4 1 1v21.5m0-13h5.5c.6 0 1 .4 1 1v12" /><path d="M7 3.75H4v4h3zm6.5 0h-3v4h3zM7 11.25H4v4h3zm6.5 0h-3v4h3zm-6.55 12v-3.3c0-1 .8-1.8 1.8-1.8s1.8.8 1.8 1.8v3.3" /></g></>);
/** office-building-tall-2 */
export const Building2 = make("Building2", "building-2", <><g strokeMiterlimit="10"><path d="M6.75 6.75v1m0 3v1m0 3v1m5.25-9v1m0 3v1m0 3v1m5.25-9v1m0 3v1m0 3v1m3.75-12v19.5H3V3.75m15.5 0v-3h-13v3m17.75 19.5H.75m21.5-19.5H1.75m5 15v1m10.5-1v1" /><path d="M14 23.25v-2.5c0-1.1-.9-2-2-2s-2 .9-2 2v2.5" /></g></>);
/** calendar-3 */
export const Calendar = make("Calendar", "calendar", <><path d="M21.75 3.75H2.25a1.5 1.5 0 0 0-1.5 1.5v16.5a1.5 1.5 0 0 0 1.5 1.5h19.5a1.5 1.5 0 0 0 1.5-1.5V5.25a1.5 1.5 0 0 0-1.5-1.5m-21 6h22.5M6.75 6V.75M17.25 6V.75" /><path d="M5.625 14.25a.375.375 0 0 1 0-.75m0 .75a.375.375 0 0 0 0-.75m0 6a.375.375 0 0 1 0-.75m0 .75a.375.375 0 0 0 0-.75M12 14.25a.375.375 0 0 1 0-.75m0 .75a.375.375 0 0 0 0-.75m0 6a.375.375 0 0 1 0-.75m0 .75a.375.375 0 0 0 0-.75m6.375-4.5a.375.375 0 0 1 0-.75m0 .75a.375.375 0 0 0 0-.75m0 6a.375.375 0 0 1 0-.75m0 .75a.375.375 0 0 0 0-.75" /></>);
/** custom */
export const CalendarCheck = make("CalendarCheck", "calendar-check", <><path d="M21.75 3.75H2.25a1.5 1.5 0 0 0-1.5 1.5v16.5a1.5 1.5 0 0 0 1.5 1.5h19.5a1.5 1.5 0 0 0 1.5-1.5V5.25a1.5 1.5 0 0 0-1.5-1.5m-21 6h22.5M6.75 6V.75M17.25 6V.75" /><path d="m8.25 16.5l2.25 2.25l5.25-5.25" /></>);
/** custom */
export const CalendarClock = make("CalendarClock", "calendar-clock", <><path d="M21.75 3.75H2.25a1.5 1.5 0 0 0-1.5 1.5v16.5a1.5 1.5 0 0 0 1.5 1.5h19.5a1.5 1.5 0 0 0 1.5-1.5V5.25a1.5 1.5 0 0 0-1.5-1.5m-21 6h22.5M6.75 6V.75M17.25 6V.75" /><path d="M8.25 16.5a3.75 3.75 0 1 0 7.5 0a3.75 3.75 0 1 0-7.5 0M12 15v1.5h1.5" /></>);
/** calendar-3 */
export const CalendarDays = make("CalendarDays", "calendar-days", <><path d="M21.75 3.75H2.25a1.5 1.5 0 0 0-1.5 1.5v16.5a1.5 1.5 0 0 0 1.5 1.5h19.5a1.5 1.5 0 0 0 1.5-1.5V5.25a1.5 1.5 0 0 0-1.5-1.5m-21 6h22.5M6.75 6V.75M17.25 6V.75" /><path d="M5.625 14.25a.375.375 0 0 1 0-.75m0 .75a.375.375 0 0 0 0-.75m0 6a.375.375 0 0 1 0-.75m0 .75a.375.375 0 0 0 0-.75M12 14.25a.375.375 0 0 1 0-.75m0 .75a.375.375 0 0 0 0-.75m0 6a.375.375 0 0 1 0-.75m0 .75a.375.375 0 0 0 0-.75m6.375-4.5a.375.375 0 0 1 0-.75m0 .75a.375.375 0 0 0 0-.75m0 6a.375.375 0 0 1 0-.75m0 .75a.375.375 0 0 0 0-.75" /></>);
/** custom */
export const CalendarPlus = make("CalendarPlus", "calendar-plus", <><path d="M21.75 3.75H2.25a1.5 1.5 0 0 0-1.5 1.5v16.5a1.5 1.5 0 0 0 1.5 1.5h19.5a1.5 1.5 0 0 0 1.5-1.5V5.25a1.5 1.5 0 0 0-1.5-1.5m-21 6h22.5M6.75 6V.75M17.25 6V.75" /><path d="M12 12.75v7.5m-3.75-3.75h7.5" /></>);
/** custom */
export const CalendarX = make("CalendarX", "calendar-x", <><path d="M21.75 3.75H2.25a1.5 1.5 0 0 0-1.5 1.5v16.5a1.5 1.5 0 0 0 1.5 1.5h19.5a1.5 1.5 0 0 0 1.5-1.5V5.25a1.5 1.5 0 0 0-1.5-1.5m-21 6h22.5M6.75 6V.75M17.25 6V.75" /><path d="m9.375 13.875l5.25 5.25m0-5.25l-5.25 5.25" /></>);
/** custom */
export const Camera = make("Camera", "camera", <><path d="M21.75 6h-3.4l-1.8-3.25H7.45L5.65 6h-3.4a1.5 1.5 0 0 0-1.5 1.5v12a1.5 1.5 0 0 0 1.5 1.5h19.5a1.5 1.5 0 0 0 1.5-1.5v-12a1.5 1.5 0 0 0-1.5-1.5" /><path d="M7.5 13.125a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0" /></>);
/** custom */
export const Check = make("Check", "check", <><path d="M.75 13.5l6.75 6.75L23.25 3.75" /></>);
/** custom */
export const CheckCircle = make("CheckCircle", "check-circle", <><path d="M.75 12a11.25 11.25 0 1 0 22.5 0a11.25 11.25 0 0 0-22.5 0" /><path d="m6.75 12.75l3 3l7.5-7.5" /></>);
/** custom */
export const CheckCircle2 = make("CheckCircle2", "check-circle-2", <><path d="M.75 12a11.25 11.25 0 1 0 22.5 0a11.25 11.25 0 0 0-22.5 0" /><path d="m6.75 12.75l3 3l7.5-7.5" /></>);
/** custom */
export const CheckIcon = make("CheckIcon", "check", <><path d="M.75 13.5l6.75 6.75L23.25 3.75" /></>);
/** check-square */
export const CheckSquare = make("CheckSquare", "check-square", <><path d="m6.75 9l3.294 4.611a1.526 1.526 0 0 0 2.414.09L23.25.749" /><path d="M21.75 10.5v9.75a3 3 0 0 1-3 3h-15a3 3 0 0 1-3-3v-15a3 3 0 0 1 3-3H16.5" /></>);
/** custom */
export const ChevronDown = make("ChevronDown", "chevron-down", <g transform="rotate(90 12 12)"><path d="M7.5 1.5l10.19 10.19a.45.45 0 0 1 0 .62L7.5 22.5" /></g>);
/** custom */
export const ChevronDownIcon = make("ChevronDownIcon", "chevron-down", <g transform="rotate(90 12 12)"><path d="M7.5 1.5l10.19 10.19a.45.45 0 0 1 0 .62L7.5 22.5" /></g>);
/** custom */
export const ChevronLeft = make("ChevronLeft", "chevron-left", <g transform="rotate(180 12 12)"><path d="M7.5 1.5l10.19 10.19a.45.45 0 0 1 0 .62L7.5 22.5" /></g>);
/** custom */
export const ChevronRight = make("ChevronRight", "chevron-right", <><path d="M7.5 1.5l10.19 10.19a.45.45 0 0 1 0 .62L7.5 22.5" /></>);
/** custom */
export const ChevronRightIcon = make("ChevronRightIcon", "chevron-right", <><path d="M7.5 1.5l10.19 10.19a.45.45 0 0 1 0 .62L7.5 22.5" /></>);
/** custom */
export const ChevronUpIcon = make("ChevronUpIcon", "chevron-up", <g transform="rotate(-90 12 12)"><path d="M7.5 1.5l10.19 10.19a.45.45 0 0 1 0 .62L7.5 22.5" /></g>);
/** custom */
export const CircleCheckIcon = make("CircleCheckIcon", "circle-check", <><path d="M.75 12a11.25 11.25 0 1 0 22.5 0a11.25 11.25 0 0 0-22.5 0" /><path d="m6.75 12.75l3 3l7.5-7.5" /></>);
/** custom */
export const CircleHelp = make("CircleHelp", "circle-help", <><path d="M.75 12a11.25 11.25 0 1 0 22.5 0a11.25 11.25 0 0 0-22.5 0" /><path d="M9 9a3 3 0 1 1 4 2.829a1.5 1.5 0 0 0-1 1.415v1.006" /><path d="M12 18.375a.375.375 0 1 1 0-.75m0 .75a.375.375 0 1 0 0-.75" /></>);
/** task-list-check */
export const ClipboardCheck = make("ClipboardCheck", "clipboard-check", <><path d="m16.313 11.26l-5.592 5.592a.82.82 0 0 1-1.158 0l-1.875-1.876" /><path d="M15.75 4.5h3.75A1.5 1.5 0 0 1 21 6v15.75a1.5 1.5 0 0 1-1.5 1.5h-15a1.5 1.5 0 0 1-1.5-1.5V6a1.5 1.5 0 0 1 1.5-1.5h3.75a3.75 3.75 0 0 1 7.5 0" /><path d="M12 4.51a.375.375 0 0 1 0-.75m0 .75a.375.375 0 0 0 0-.75" /></>);
/** notes-tasks */
export const ClipboardList = make("ClipboardList", "clipboard-list", <><path d="M15.75 4.5h3.75A1.5 1.5 0 0 1 21 6v15.75a1.5 1.5 0 0 1-1.5 1.5h-15a1.5 1.5 0 0 1-1.5-1.5V6a1.5 1.5 0 0 1 1.5-1.5h3.75a3.75 3.75 0 0 1 7.5 0" /><path d="M12 4.5a.375.375 0 0 1 0-.75m0 .75a.375.375 0 0 0 0-.75" /><path d="M6.75 10.5H12m3 0h2.25m0 3.75H12m-3 0H6.75m0 3.75H12m3 0h2.25" /></>);
/** time-clock-circle */
export const Clock = make("Clock", "clock", <><path d="M1.5 12a10.5 10.5 0 1 0 21 0a10.5 10.5 0 0 0-21 0M12 12V8.25M12 12l4.687 4.688" /></>);
/** custom */
export const Code2 = make("Code2", "code-2", <><path d="M7.5 6.75L2.25 12l5.25 5.25m9-10.5L21.75 12l-5.25 5.25M14.25 3.75l-4.5 16.5" /></>);
/** compass-1 */
export const Compass = make("Compass", "compass", <><path d="M12 23.25c6.213 0 11.25-5.037 11.25-11.25S18.213.75 12 .75S.75 5.787.75 12S5.787 23.25 12 23.25" /><path d="M16.648 7.352a.75.75 0 0 0-.768-.181L9.348 9.348L7.171 15.88a.75.75 0 0 0 .949.949l6.532-2.177l2.177-6.532a.75.75 0 0 0-.181-.768M12 .75V3m7.955 1.045l-1.591 1.59M23.25 12H21m-1.045 7.955l-1.591-1.591M12 23.25V21m-7.955-1.045l1.591-1.591M.75 12H3m1.045-7.955l1.591 1.59" /><path d="M12 12.375a.375.375 0 0 1 0-.75m0 .75a.375.375 0 0 0 0-.75" /></>);
/** business-card-1 */
export const Contact = make("Contact", "contact", <><path d="M3 4.75h18s2 0 2 2v10.5s0 2-2 2H3s-2 0-2-2V6.75s0-2 2-2" /><path d="M4.564 7.75h5v5h-5zm0 8H9m6-7.5h4.238M15 15.75h4.238M13.291 12h5.947" /></>);
/** duplicate */
export const Copy = make("Copy", "copy", <><path d="M16.75 4.5V1.75a1 1 0 0 0-1-1h-14a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1H4.5" /><path d="M7.25 8.25a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-14a1 1 0 0 1-1-1z" /></>);
/** credit-card-1 */
export const CreditCard = make("CreditCard", "credit-card", <><path d="M2.25 3.75h19.5s1.5 0 1.5 1.5v13.5s0 1.5-1.5 1.5H2.25s-1.5 0-1.5-1.5V5.25s0-1.5 1.5-1.5m-1.5 4.5h22.5m-18 4.5h8.25m-8.25 3h5.25" /></>);
/** download-bottom */
export const Download = make("Download", "download", <><path d="M12.001 3.75v12m-4.5-4.5l4.5 4.5l4.5-4.5m6.75 4.5v1.5a3 3 0 0 1-3 3h-16.5a3 3 0 0 1-3-3v-1.5" /></>);
/** custom */
export const ExternalLink = make("ExternalLink", "external-link", <><path d="M18.75 13.5v7.5a1.5 1.5 0 0 1-1.5 1.5H3a1.5 1.5 0 0 1-1.5-1.5V6.75A1.5 1.5 0 0 1 3 5.25h7.5M15 1.5h7.5V9m0-7.5L11.25 12.75" /></>);
/** custom */
export const Eye = make("Eye", "eye", <><path d="M23.136 10.508C21.894 9.08 17.392 4.5 12 4.5S2.106 9.08.864 10.508a2.25 2.25 0 0 0 0 2.984C2.106 14.92 6.608 19.5 12 19.5s9.894-4.58 11.136-6.008a2.25 2.25 0 0 0 0-2.984" /><path d="M8.25 12a3.75 3.75 0 1 0 7.5 0a3.75 3.75 0 1 0-7.5 0" /></>);
/** custom */
export const FileCheck2 = make("FileCheck2", "file-check-2", <><path d="M20.25 21.75a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V2.25A1.5 1.5 0 0 1 5.25.75h9.568a1.5 1.5 0 0 1 1.061.439l3.932 3.932a1.5 1.5 0 0 1 .439 1.061z" /><path d="m8.25 14.25l2.25 2.25l5.25-5.25" /></>);
/** office-file-xls */
export const FileSpreadsheet = make("FileSpreadsheet", "file-spreadsheet", <><path d="m4.503 11.998l3 7.5m0-7.5l-3 7.5M10.5 12v6a1.5 1.5 0 0 0 1.5 1.5h1.5m6-7.5H18a1.5 1.5 0 0 0-1.5 1.5c0 2.25 3 2.25 3 4.5a1.5 1.5 0 0 1-1.5 1.5h-1.5" /><path d="M22.814 5.56a1.5 1.5 0 0 1 .439 1.06V21A2.253 2.253 0 0 1 21 23.248H3A2.25 2.25 0 0 1 .753 21V3A2.25 2.25 0 0 1 3 .748h14.382a1.5 1.5 0 0 1 1.06.44z" /><path d="M17.253.748v4.5a1.5 1.5 0 0 0 1.5 1.5h4.5" /></>);
/** office-file-text */
export const FileText = make("FileText", "file-text", <><path d="M22.5 21.748a1.5 1.5 0 0 1-1.5 1.5H3a1.5 1.5 0 0 1-1.5-1.5v-19.5A1.5 1.5 0 0 1 3 .748h15a1.5 1.5 0 0 1 1.047.427l3 2.882a1.5 1.5 0 0 1 .453 1.074zM9 11.248v-6" /><path d="M6 6.748v-1.5h6v1.5m3.75 3H18m-2.25-4.5H18m-12 9h12m-12 4.5h12m-10.5-7.5h3" /></>);
/** custom */
export const FileUp = make("FileUp", "file-up", <><path d="M20.25 21.75a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V2.25A1.5 1.5 0 0 1 5.25.75h9.568a1.5 1.5 0 0 1 1.061.439l3.932 3.932a1.5 1.5 0 0 1 .439 1.061z" /><path d="M12 18.75V9.75m-3.75 3.75L12 9.75l3.75 3.75" /></>);
/** custom */
export const FileWarning = make("FileWarning", "file-warning", <><path d="M20.25 21.75a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V2.25A1.5 1.5 0 0 1 5.25.75h9.568a1.5 1.5 0 0 1 1.061.439l3.932 3.932a1.5 1.5 0 0 1 .439 1.061z" /><path d="M12 7.5v6" /><path d="M12 17.625a.375.375 0 1 1 0-.75m0 .75a.375.375 0 1 0 0-.75" /></>);
/** custom */
export const FileX2 = make("FileX2", "file-x-2", <><path d="M20.25 21.75a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V2.25A1.5 1.5 0 0 1 5.25.75h9.568a1.5 1.5 0 0 1 1.061.439l3.932 3.932a1.5 1.5 0 0 1 .439 1.061z" /><path d="m9 10.5l6 6m0-6l-6 6" /></>);
/** lab-tube-experiment */
export const FlaskConical = make("FlaskConical", "flask-conical", <><path d="M15 19.5a3.75 3.75 0 0 1-7.5 0V.75H15zM17.25.75h-12M15 5.25H7.5m-6 7.5h3M3 11.25v3m18-7.5a1.5 1.5 0 1 0 0-3a1.5 1.5 0 0 0 0 3" /><path d="M12.375 9a.375.375 0 0 1 0-.75m0 .75a.375.375 0 0 0 0-.75m-2.25 5.25a.375.375 0 0 1 0-.75m0 .75a.375.375 0 0 0 0-.75m1.5 5.25a.375.375 0 0 1 0-.75m0 .75a.375.375 0 0 0 0-.75" /></>);
/** custom */
export const Gavel = make("Gavel", "gavel", <><path d="m13.5 1.5l7.5 7.5m-11.25-3.75l7.5 7.5M11.625 3.375l-4.5 4.5l7.5 7.5l4.5-4.5M9.375 10.125L1.5 18a1.591 1.591 0 0 0 2.25 2.25l7.875-7.875M12.75 23.25h10.5" /></>);
/** custom */
export const Globe = make("Globe", "globe", <><path d="M.75 12a11.25 11.25 0 1 0 22.5 0a11.25 11.25 0 0 0-22.5 0" /><path d="M.75 12h22.5M12 .75C9 3.75 7.5 7.5 7.5 12s1.5 8.25 4.5 11.25M12 .75c3 3 4.5 6.75 4.5 11.25s-1.5 8.25-4.5 11.25" /></>);
/** custom */
export const GraduationCap = make("GraduationCap", "graduation-cap", <><path d="M23.25 8.25L12 3L.75 8.25L12 13.5z" /><path d="M5.25 10.5v5.25c0 1.657 3.022 3 6.75 3s6.75-1.343 6.75-3V10.5m4.5-2.25v6.75" /></>);
/** workflow-teamwork-user-high-five */
export const Handshake = make("Handshake", "handshake", <><path d="M1.728 9.571a2.446 2.446 0 1 0 4.892 0a2.446 2.446 0 0 0-4.892 0m15.652 0a2.446 2.446 0 1 0 4.892 0a2.446 2.446 0 0 0-4.892 0" /><path d="M16.4 23.125v-6.734a6.35 6.35 0 0 1-5.441-4.32l-.842-2.525a1.47 1.47 0 0 1 1.167-1.915a1.52 1.52 0 0 1 1.642 1.062l.818 2.453a3.42 3.42 0 0 0 3.247 2.338h4.3a1.957 1.957 0 0 1 1.958 1.956v7.69" /><path d="m10.453 10.548l-.2.594A3.42 3.42 0 0 1 7 13.484H2.705A1.956 1.956 0 0 0 .75 15.436v7.689m6.85 0v-6.734A6.35 6.35 0 0 0 12 14M11.5.875v2m3.914.085L14 4.376M7.586 2.96L9 4.376" /></>);
/** favorite-medical */
export const HeartPulse = make("HeartPulse", "heart-pulse", <><path d="m12.007 21.274l-9.432-8.543c-5.126-5.126 2.41-14.968 9.432-7.006c7.023-7.962 14.524 1.914 9.432 7.006z" /><path d="M13.42 8.169h-2.84v2.411H8.168v2.84h2.412v2.411h2.84V13.42h2.411v-2.84h-2.412z" /></>);
/** custom */
export const HelpCircle = make("HelpCircle", "help-circle", <><path d="M.75 12a11.25 11.25 0 1 0 22.5 0a11.25 11.25 0 0 0-22.5 0" /><path d="M9 9a3 3 0 1 1 4 2.829a1.5 1.5 0 0 0-1 1.415v1.006" /><path d="M12 18.375a.375.375 0 1 1 0-.75m0 .75a.375.375 0 1 0 0-.75" /></>);
/** house-chimney */
export const Home = make("Home", "home", <><path d="m22.85 8.98l-2.368-1.84V1.23h-4.495v2.52l-3.997-3L1.13 8.98a1.17 1.17 0 0 0-.38.8v12.47a1 1 0 0 0 1 1h20.5a1 1 0 0 0 1-1V9.73a1.17 1.17 0 0 0-.4-.75" /></>);
/** business-card-1 */
export const IdCard = make("IdCard", "id-card", <><path d="M3 4.75h18s2 0 2 2v10.5s0 2-2 2H3s-2 0-2-2V6.75s0-2 2-2" /><path d="M4.564 7.75h5v5h-5zm0 8H9m6-7.5h4.238M15 15.75h4.238M13.291 12h5.947" /></>);
/** picture-stack-landscape */
export const ImagePlus = make("ImagePlus", "image-plus", <><path d="M2.25.75h15s.75 0 .75.75v17s0 .75-.75.75h-15s-.75 0-.75-.75v-17s0-.75.75-.75" /><path d="M22.5 6.25V22.5a.76.76 0 0 1-.75.75H7.5m10.5-8H1.5" /><path d="m5 15.25l5.2-7.43a1.5 1.5 0 0 1 2.36-.13L18 14M6 3.75a1.5 1.5 0 1 1 0 3a1.5 1.5 0 0 1 0-3" /></>);
/** custom */
export const Inbox = make("Inbox", "inbox", <><path d="M23.25 13.5h-6a1.5 1.5 0 0 0-1.5 1.5a3.75 3.75 0 0 1-7.5 0a1.5 1.5 0 0 0-1.5-1.5h-6m22.5 0v6.75a1.5 1.5 0 0 1-1.5 1.5H2.25a1.5 1.5 0 0 1-1.5-1.5V13.5m22.5 0l-3.4-9.068a1.5 1.5 0 0 0-1.404-.932H5.554a1.5 1.5 0 0 0-1.404.932L.75 13.5" /></>);
/** information-circle */
export const InfoIcon = make("InfoIcon", "info", <><path d="M14.25 16.5h-.75A1.5 1.5 0 0 1 12 15v-3.75a.75.75 0 0 0-.75-.75h-.75" /><path d="M11.625 7.5a.375.375 0 0 1 0-.75m0 .75a.375.375 0 0 0 0-.75" /><path d="M12 23.25c6.213 0 11.25-5.037 11.25-11.25S18.213.75 12 .75S.75 5.787.75 12S5.787 23.25 12 23.25" /></>);
/** saving-bank-1 */
export const Landmark = make("Landmark", "landmark", <><path d="M1.5 23.25h21m-21-3h21M3 9.75v7.5m3-7.5v7.5m4.5-7.5v7.5m3-7.5v7.5m4.5-7.5v7.5m3-7.5v7.5m1.5-10.5h-21L11.189.988a1.5 1.5 0 0 1 1.622 0z" /></>);
/** layout-dashboard-1 */
export const LayoutDashboard = make("LayoutDashboard", "layout-dashboard", <><path d="M5.5 4.75h4.25s.75 0 .75.75v5.75s0 .75-.75.75H5.5s-.75 0-.75-.75V5.5s0-.75.75-.75M5.5 15h4.25s.75 0 .75.75v2.75s0 .75-.75.75H5.5s-.75 0-.75-.75v-2.75s0-.75.75-.75m8.75-3h4.25s.75 0 .75.75v5.75s0 .75-.75.75h-4.25s-.75 0-.75-.75v-5.75s0-.75.75-.75m0-7.25h4.25s.75 0 .75.75v2.75s0 .75-.75.75h-4.25s-.75 0-.75-.75V5.5s0-.75.75-.75" /><path d="M2.25.75h19.5s1.5 0 1.5 1.5v19.5s0 1.5-1.5 1.5H2.25s-1.5 0-1.5-1.5V2.25s0-1.5 1.5-1.5" /></>);
/** layout-content */
export const LayoutTemplate = make("LayoutTemplate", "layout-template", <><path d="M10 9.1a.9.9 0 0 1-.9.9H1.9a.9.9 0 0 1-.9-.9V1.9a.9.9 0 0 1 .9-.9h7.2a.9.9 0 0 1 .9.9zm0 13a.9.9 0 0 1-.9.9H1.9a.9.9 0 0 1-.9-.9v-7.2a.9.9 0 0 1 .9-.9h7.2a.9.9 0 0 1 .9.9zm2.997-19.85h10m-10 3.25h10m-10 3.25h10m-10 6.5h10m-10 3.25h10m-10 3.25h10" /></>);
/** safety-float */
export const LifeBuoy = make("LifeBuoy", "life-buoy", <><path d="M14.251 2.511a9.77 9.77 0 0 1 7.238 7.24m-18.978 0a9.77 9.77 0 0 1 7.239-7.24m4.501 18.978a9.77 9.77 0 0 0 7.238-7.238M2.511 14.25a9.76 9.76 0 0 0 7.239 7.239M8.25 12a3.75 3.75 0 1 0 7.5 0a3.75 3.75 0 0 0-7.5 0" /><path d="M15 9.75h6.75a1.5 1.5 0 0 1 1.5 1.5v1.5a1.5 1.5 0 0 1-1.5 1.5H15m-.75.75v6.75a1.5 1.5 0 0 1-1.5 1.5h-1.5a1.5 1.5 0 0 1-1.5-1.5V15M9 14.25H2.25a1.5 1.5 0 0 1-1.5-1.5v-1.5a1.5 1.5 0 0 1 1.5-1.5H9M9.75 9V2.25a1.5 1.5 0 0 1 1.5-1.5h1.5a1.5 1.5 0 0 1 1.5 1.5V9" /></>);
/** custom */
export const Lightbulb = make("Lightbulb", "lightbulb", <><path d="M9 18.75h6m-5.25 4.5h4.5M12 .75a7.5 7.5 0 0 0-4.5 13.5v4.5h9v-4.5A7.5 7.5 0 0 0 12 .75" /><path d="M12 18.75v-6m-2.25-1.5L12 12.75l2.25-1.5" /></>);
/** custom */
export const Link2 = make("Link2", "link-2", <><path d="M10.5 13.5a4.243 4.243 0 0 0 6 0l4.5-4.5a4.243 4.243 0 0 0-6-6l-1.5 1.5m.75 6a4.243 4.243 0 0 0-6 0L3.75 15a4.243 4.243 0 0 0 6 6l1.5-1.5" /></>);
/** custom */
export const LinkIcon = make("LinkIcon", "link", <><path d="M10.5 13.5a4.243 4.243 0 0 0 6 0l4.5-4.5a4.243 4.243 0 0 0-6-6l-1.5 1.5m.75 6a4.243 4.243 0 0 0-6 0L3.75 15a4.243 4.243 0 0 0 6 6l1.5-1.5" /></>);
/** loading-circle */
export const Loader2 = make("Loader2", "loader-2", <><path d="M5.814 4.253L7.578 6.68M2 9.503l2.853.927M2 15.992l2.853-.927m.961 6.177l1.764-2.427m4.408 4.432v-3m6.172.995l-1.764-2.427m5.578-2.823l-2.853-.927m2.853-5.562l-2.853.927m-.961-6.177L16.394 6.68M11.986.747v6" /></>);
/** loading-circle */
export const Loader2Icon = make("Loader2Icon", "loader-2", <><path d="M5.814 4.253L7.578 6.68M2 9.503l2.853.927M2 15.992l2.853-.927m.961 6.177l1.764-2.427m4.408 4.432v-3m6.172.995l-1.764-2.427m5.578-2.823l-2.853-.927m2.853-5.562l-2.853.927m-.961-6.177L16.394 6.68M11.986.747v6" /></>);
/** lock-5 */
export const Lock = make("Lock", "lock", <><path d="M3.75 15a8.25 8.25 0 1 0 16.5 0a8.25 8.25 0 0 0-16.5 0" /><path d="M9.75 15a2.25 2.25 0 1 0 4.5 0a2.25 2.25 0 0 0-4.5 0Z" /><path d="M6.75 8.635V6a5.25 5.25 0 1 1 10.5 0v2.635" /></>);
/** custom */
export const LogOut = make("LogOut", "log-out", <><path d="M9 23.25H2.25a1.5 1.5 0 0 1-1.5-1.5V2.25A1.5 1.5 0 0 1 2.25.75H9M8.25 12h15m-4.5-4.5L23.25 12l-4.5 4.5" /></>);
/** custom */
export const Mail = make("Mail", "mail", <><path d="M2.25 3.75h19.5a1.5 1.5 0 0 1 1.5 1.5v13.5a1.5 1.5 0 0 1-1.5 1.5H2.25a1.5 1.5 0 0 1-1.5-1.5V5.25a1.5 1.5 0 0 1 1.5-1.5m20.66.55l-8.144 6.264a4.54 4.54 0 0 1-5.532 0L1.09 4.3" /></>);
/** custom */
export const MapPin = make("MapPin", "map-pin", <><path d="M12 .75a7.5 7.5 0 0 1 7.5 7.5c0 3.407-4.95 11.051-6.888 13.9a.75.75 0 0 1-1.224 0C9.45 19.301 4.5 11.657 4.5 8.25A7.5 7.5 0 0 1 12 .75" /><path d="M9 8.25a3 3 0 1 0 6 0a3 3 0 1 0-6 0" /></>);
/** custom */
export const Menu = make("Menu", "menu", <><path d="M2.25 4.5h19.5M2.25 12h19.5M2.25 19.5h19.5" /></>);
/** custom */
export const MessageCircle = make("MessageCircle", "message-circle", <><path d="M12 1.5C5.787 1.5.75 5.865.75 11.25a9.15 9.15 0 0 0 3.2 6.8L2.25 22.5l5.4-2.25A12.4 12.4 0 0 0 12 21c6.213 0 11.25-4.365 11.25-9.75S18.213 1.5 12 1.5" /></>);
/** custom */
export const MessageSquare = make("MessageSquare", "message-square", <><path d="M21.75 1.5H2.25a1.5 1.5 0 0 0-1.5 1.5v13.5a1.5 1.5 0 0 0 1.5 1.5h3v4.5l4.5-4.5h12a1.5 1.5 0 0 0 1.5-1.5V3a1.5 1.5 0 0 0-1.5-1.5" /></>);
/** custom */
export const Mic = make("Mic", "mic", <><path d="M7.5 5.25a4.5 4.5 0 0 1 9 0v6a4.5 4.5 0 0 1-9 0z" /><path d="M3.75 10.5v.75a8.25 8.25 0 0 0 16.5 0v-.75M12 19.5v3.75m-3.75 0h7.5" /></>);
/** navigation-menu-horizontal-1 */
export const MoreHorizontal = make("MoreHorizontal", "more-horizontal", <><path strokeMiterlimit="10" d="M5.75 10.25a1.75 1.75 0 1 0 0 3.5a1.75 1.75 0 0 0 0-3.5Zm12.5 0a1.75 1.75 0 1 0 0 3.5a1.75 1.75 0 0 0 0-3.5Zm-6.25 0a1.75 1.75 0 1 0 0 3.5a1.75 1.75 0 0 0 0-3.5Z" /><path d="M.75 12a11.25 11.25 0 1 0 22.5 0a11.25 11.25 0 0 0-22.5 0" /></>);
/** newspaper-fold */
export const Newspaper = make("Newspaper", "newspaper", <><path d="M23.25 6v14.25A2.25 2.25 0 0 1 21 22.5m0 0a2.25 2.25 0 0 1-2.25-2.25V3a1.5 1.5 0 0 0-1.5-1.5h-15A1.5 1.5 0 0 0 .75 3v17.25A2.25 2.25 0 0 0 3 22.5zM4.5 15H15M4.5 18h6" /><path d="M4.5 5.25H15v6H4.5z" /></>);
/** alert-octagon-1 */
export const OctagonXIcon = make("OctagonXIcon", "octagon-x", <><g strokeMiterlimit="10"><path d="M16.65.8h-9.3L.75 7.3v9.4l6.6 6.5h9.3l6.6-6.5V7.3z" /><path d="M11.95 18.5a1.5 1.5 0 1 0 0-3a1.5 1.5 0 0 0 0 3m2-11.5c0 1.1-2 5.5-2 5.5s-2-4.4-2-5.5s.9-2 2-2s2 .9 2 2" /></g></>);
/** color-palette */
export const Palette = make("Palette", "palette", <><path d="M5.25 8.25a6.75 6.75 0 1 0 13.5 0a6.75 6.75 0 0 0-13.5 0" /><path d="M.75 15.75a6.75 6.75 0 1 0 13.5 0a6.75 6.75 0 0 0-13.5 0" /><path d="M9.75 15.75a6.75 6.75 0 1 0 13.5 0a6.75 6.75 0 0 0-13.5 0" /></>);
/** pencil-1 */
export const Pencil = make("Pencil", "pencil", <><path d="M22.19 1.81a3.64 3.64 0 0 0-5.169.035l-14.5 14.5L.75 23.25l6.905-1.771l14.5-14.5a3.64 3.64 0 0 0 .035-5.169m-5.584.45l5.134 5.134m-7.228-3.04l5.134 5.134M2.521 16.345l5.139 5.129" /></>);
/** phone-circle */
export const Phone = make("Phone", "phone", <><path d="M14.138 17.687h.007a3.225 3.225 0 0 0 4.014-.44l.452-.452a1.076 1.076 0 0 0 0-1.52l-1.9-1.9a1.076 1.076 0 0 0-1.52 0a1.077 1.077 0 0 1-1.522 0l-3.042-3.044a1.076 1.076 0 0 1 0-1.52a1.076 1.076 0 0 0 0-1.522l-1.9-1.9A1.076 1.076 0 0 0 7.2 5.387l-.452.451a3.23 3.23 0 0 0-.44 4.015v.007a29.1 29.1 0 0 0 7.829 7.827" /><path d="M21 18.751a11.25 11.25 0 1 0-9 4.5c4.418 0 6.446-2.136 5.215-5.344" /></>);
/** custom */
export const Play = make("Play", "play", <><path d="M3.75 21.536V2.464a1.5 1.5 0 0 1 2.264-1.29l16.04 9.536a1.5 1.5 0 0 1 0 2.58L6.014 22.826a1.5 1.5 0 0 1-2.264-1.29" /></>);
/** custom */
export const PlayCircle = make("PlayCircle", "play-circle", <><path d="M.75 12a11.25 11.25 0 1 0 22.5 0a11.25 11.25 0 0 0-22.5 0" /><path d="M9 16.819V7.183c0-.55.475-.913.888-.679l8.5 4.818a.823.823 0 0 1 0 1.357l-8.5 4.819c-.413.234-.888-.129-.888-.679" /></>);
/** custom */
export const Plus = make("Plus", "plus", <><path d="M12 2.25v19.5M2.25 12h19.5" /></>);
/** print-text */
export const Printer = make("Printer", "printer", <><path d="M5.25 17.249h-3a1.5 1.5 0 0 1-1.5-1.5v-7.5a1.5 1.5 0 0 1 1.5-1.5h19.5a1.5 1.5 0 0 1 1.5 1.5v7.5a1.5 1.5 0 0 1-1.5 1.5h-3m-15-7.5h1.5" /><path d="M5.25 12.749h13.5v10.5H5.25zm13.5-6H5.25v-4.5a1.5 1.5 0 0 1 1.5-1.5h10.5a1.5 1.5 0 0 1 1.5 1.5zm-10.5 9h7.5m-7.5 3h5.25" /></>);
/** custom */
export const QrCode = make("QrCode", "qr-code", <><path d="M.75.75h7.5v7.5H.75zm15 0h7.5v7.5h-7.5zm-15 15h7.5v7.5H.75z" /><path d="M15.75 15.75h3v3h-3zm4.5 4.5h3v3h-3zm3-4.5v.75m-7.5 6.75v.75M11.25.75v4.5m0 3v3.75H.75m10.5 3.75v7.5m12-12h-9" /><path d="M4.5 4.875a.375.375 0 1 1 0-.75m0 .75a.375.375 0 1 0 0-.75" /><path d="M19.5 4.875a.375.375 0 1 1 0-.75m0 .75a.375.375 0 1 0 0-.75" /><path d="M4.5 19.875a.375.375 0 1 1 0-.75m0 .75a.375.375 0 1 0 0-.75" /></>);
/** synchronize-refresh-arrow */
export const RefreshCw = make("RefreshCw", "refresh-cw", <><path d="M5.278 17.49a9.752 9.752 0 1 0-1.528-5.243V14.5" /><path d="m.75 11.497l3 3l3-3" /></>);
/** synchronize-refresh-arrow */
export const RotateCcw = make("RotateCcw", "rotate-ccw", <g transform="matrix(-1 0 0 1 24 0)"><path d="M5.278 17.49a9.752 9.752 0 1 0-1.528-5.243V14.5" /><path d="m.75 11.497l3 3l3-3" /></g>);
/** floppy-disk-1 */
export const Save = make("Save", "save", <><path d="M21.75 23.25H2.25a1.5 1.5 0 0 1-1.5-1.5V7.243a3 3 0 0 1 .879-2.121l3.492-3.493A3 3 0 0 1 7.243.75H21.75a1.5 1.5 0 0 1 1.5 1.5v19.5a1.5 1.5 0 0 1-1.5 1.5" /><path d="M9.75 12.75a3 3 0 1 0 6 0a3 3 0 0 0-6 0m3 7.5h6.75M8.25.75v3a1.5 1.5 0 0 0 1.5 1.5h7.5a1.5 1.5 0 0 0 1.5-1.5v-3" /></>);
/** custom */
export const Scale = make("Scale", "scale", <><path d="M12 2.25v20.25m-6 .75h12M3.75 6h16.5M3.75 6L.75 13.5a3 3 0 0 0 6 0zm16.5 0l-3 7.5a3 3 0 0 0 6 0z" /></>);
/** custom */
export const ScanLine = make("ScanLine", "scan-line", <><path d="M.75 6.75v-4.5A1.5 1.5 0 0 1 2.25.75h4.5m10.5 0h4.5a1.5 1.5 0 0 1 1.5 1.5v4.5m0 10.5v4.5a1.5 1.5 0 0 1-1.5 1.5h-4.5m-10.5 0h-4.5a1.5 1.5 0 0 1-1.5-1.5v-4.5M.75 12h22.5" /></>);
/** paper-write */
export const ScrollText = make("ScrollText", "scroll-text", <><path d="m13.05 19.14l-3.72.53l.53-3.67l9.55-9.54a2.25 2.25 0 0 1 3.18 3.18zM5.5.75h7s.75 0 .75.75V4s0 .75-.75.75h-7s-.75 0-.75-.75V1.5s0-.75.75-.75m7.75 2h2.5a1.5 1.5 0 0 1 1.5 1.5" /><path d="M17.25 18.75v3a1.5 1.5 0 0 1-1.5 1.5H2.25a1.5 1.5 0 0 1-1.5-1.5V4.25a1.5 1.5 0 0 1 1.5-1.5h2.5m.5 6h7m-7 4.5h2.5" /></>);
/** custom */
export const Search = make("Search", "search", <><path d="M.75 9.812a9.063 9.063 0 1 0 18.126 0a9.063 9.063 0 1 0-18.126 0m15.471 6.41l7.029 7.029" /></>);
/** custom */
export const Send = make("Send", "send", <><path d="M23.25.75L9.75 14.25M23.25.75l-7.5 22.5l-6-9l-9-6z" /></>);
/** cog */
export const Settings = make("Settings", "settings", <><path d="M10.546 2.438a1.957 1.957 0 0 0 2.908 0L14.4 1.4a1.959 1.959 0 0 1 3.41 1.413l-.071 1.4a1.96 1.96 0 0 0 2.051 2.054l1.4-.071a1.96 1.96 0 0 1 1.41 3.41l-1.042.94a1.96 1.96 0 0 0 0 2.909l1.042.94a1.96 1.96 0 0 1-1.413 3.41l-1.4-.071a1.96 1.96 0 0 0-2.056 2.056l.071 1.4A1.96 1.96 0 0 1 14.4 22.6l-.941-1.041a1.96 1.96 0 0 0-2.908 0L9.606 22.6A1.96 1.96 0 0 1 6.2 21.192l.072-1.4a1.96 1.96 0 0 0-2.056-2.056l-1.4.071A1.957 1.957 0 0 1 1.4 14.4l1.041-.94a1.96 1.96 0 0 0 0-2.909L1.4 9.606A1.958 1.958 0 0 1 2.809 6.2l1.4.071a1.96 1.96 0 0 0 2.058-2.06L6.2 2.81A1.959 1.959 0 0 1 9.606 1.4z" /><path d="M7.5 12.001a4.5 4.5 0 1 0 9 0a4.5 4.5 0 0 0-9 0" /></>);
/** custom */
export const Settings2 = make("Settings2", "settings-2", <><path d="M.75 4.5h13.5m4.5 0h4.5m-9 0a2.25 2.25 0 1 0 4.5 0a2.25 2.25 0 1 0-4.5 0M.75 12h4.5m4.5 0h13.5m-18 0a2.25 2.25 0 1 0 4.5 0a2.25 2.25 0 1 0-4.5 0M.75 19.5h10.5m4.5 0h7.5m-12 0a2.25 2.25 0 1 0 4.5 0a2.25 2.25 0 1 0-4.5 0" /></>);
/** share */
export const Share2 = make("Share2", "share-2", <><path d="M1.5 11.25a3.75 3.75 0 1 0 7.5 0a3.75 3.75 0 0 0-7.5 0M15 6a3.75 3.75 0 1 0 7.5 0A3.75 3.75 0 0 0 15 6m0 12a3.75 3.75 0 1 0 7.5 0a3.75 3.75 0 0 0-7.5 0M8.746 9.891l6.508-2.531m-6.649 5.568l6.79 3.395" /></>);
/** custom */
export const Shield = make("Shield", "shield", <><path d="M2.25 3.923v7.614A11.91 11.91 0 0 0 9.882 22.65l1.041.4a3 3 0 0 0 2.154 0l1.041-.4a11.91 11.91 0 0 0 7.632-11.113V3.923a1.49 1.49 0 0 0-.868-1.362A21.7 21.7 0 0 0 12 .75a21.7 21.7 0 0 0-8.882 1.811a1.49 1.49 0 0 0-.868 1.362" /></>);
/** custom */
export const ShieldAlert = make("ShieldAlert", "shield-alert", <><path d="M2.25 3.923v7.614A11.91 11.91 0 0 0 9.882 22.65l1.041.4a3 3 0 0 0 2.154 0l1.041-.4a11.91 11.91 0 0 0 7.632-11.113V3.923a1.49 1.49 0 0 0-.868-1.362A21.7 21.7 0 0 0 12 .75a21.7 21.7 0 0 0-8.882 1.811a1.49 1.49 0 0 0-.868 1.362" /><path d="M12 6v6" /><path d="M12 16.125a.375.375 0 1 1 0-.75m0 .75a.375.375 0 1 0 0-.75" /></>);
/** shield-check-1 */
export const ShieldCheck = make("ShieldCheck", "shield-check", <><path d="M2.25 3.923v7.614A11.91 11.91 0 0 0 9.882 22.65l1.041.4a3 3 0 0 0 2.154 0l1.041-.4a11.91 11.91 0 0 0 7.632-11.113V3.923a1.49 1.49 0 0 0-.868-1.362A21.7 21.7 0 0 0 12 .75a21.7 21.7 0 0 0-8.882 1.811a1.49 1.49 0 0 0-.868 1.362" /><path d="M17.2 11.25a5.25 5.25 0 1 1-5.2-6" /><path d="m17.25 6.562l-4.786 4.786a.657.657 0 0 1-.928 0l-1.5-1.505" /></>);
/** custom */
export const ShieldMinus = make("ShieldMinus", "shield-minus", <><path d="M2.25 3.923v7.614A11.91 11.91 0 0 0 9.882 22.65l1.041.4a3 3 0 0 0 2.154 0l1.041-.4a11.91 11.91 0 0 0 7.632-11.113V3.923a1.49 1.49 0 0 0-.868-1.362A21.7 21.7 0 0 0 12 .75a21.7 21.7 0 0 0-8.882 1.811a1.49 1.49 0 0 0-.868 1.362" /><path d="M8.25 11.25h7.5" /></>);
/** custom */
export const ShieldPlus = make("ShieldPlus", "shield-plus", <><path d="M2.25 3.923v7.614A11.91 11.91 0 0 0 9.882 22.65l1.041.4a3 3 0 0 0 2.154 0l1.041-.4a11.91 11.91 0 0 0 7.632-11.113V3.923a1.49 1.49 0 0 0-.868-1.362A21.7 21.7 0 0 0 12 .75a21.7 21.7 0 0 0-8.882 1.811a1.49 1.49 0 0 0-.868 1.362" /><path d="M12 7.5V15m-3.75-3.75h7.5" /></>);
/** custom */
export const ShieldX = make("ShieldX", "shield-x", <><path d="M2.25 3.923v7.614A11.91 11.91 0 0 0 9.882 22.65l1.041.4a3 3 0 0 0 2.154 0l1.041-.4a11.91 11.91 0 0 0 7.632-11.113V3.923a1.49 1.49 0 0 0-.868-1.362A21.7 21.7 0 0 0 12 .75a21.7 21.7 0 0 0-8.882 1.811a1.49 1.49 0 0 0-.868 1.362" /><path d="m9 8.25l6 6m0-6l-6 6" /></>);
/** custom */
export const SlidersHorizontal = make("SlidersHorizontal", "sliders-horizontal", <><path d="M.75 4.5h13.5m4.5 0h4.5m-9 0a2.25 2.25 0 1 0 4.5 0a2.25 2.25 0 1 0-4.5 0M.75 12h4.5m4.5 0h13.5m-18 0a2.25 2.25 0 1 0 4.5 0a2.25 2.25 0 1 0-4.5 0M.75 19.5h10.5m4.5 0h7.5m-12 0a2.25 2.25 0 1 0 4.5 0a2.25 2.25 0 1 0-4.5 0" /></>);
/** custom */
export const Sparkles = make("Sparkles", "sparkles", <><path d="M9 3.75c.6 3.9 2.1 5.4 6 6c-3.9.6-5.4 2.1-6 6c-.6-3.9-2.1-5.4-6-6c3.9-.6 5.4-2.1 6-6m9.75 9c.3 1.95 1.05 2.7 3 3c-1.95.3-2.7 1.05-3 3c-.3-1.95-1.05-2.7-3-3c1.95-.3 2.7-1.05 3-3M18 .75c.225 1.463.787 2.025 2.25 2.25c-1.463.225-2.025.787-2.25 2.25c-.225-1.463-.787-2.025-2.25-2.25c1.463-.225 2.025-.787 2.25-2.25" /></>);
/** office-stamp-document */
export const Stamp = make("Stamp", "stamp", <><path d="M6.744 6.01V1.749A1 1 0 0 1 7.743.75h9.692l5.81 5.86v15.642a1 1 0 0 1-.998.998h-6.519" /><path d="M17.226.77v4.991a1 1 0 0 0 .998.998h4.991m-3.444 3.744h-7.037m7.037 7.985h-2.795m2.795-3.992h-5.54M.755 20.235l.749 2.995h10.481l.749-2.995M9.739 17.24H8.242v-2.665a2.995 2.995 0 1 0-2.995 0v2.666H3.75a2.995 2.995 0 0 0-2.995 2.994h11.979a2.995 2.995 0 0 0-2.995-2.994" /></>);
/** custom */
export const Star = make("Star", "star", <><path d="M12.71 1.436l3.021 6.159h5.627a.75.75 0 0 1 .53 1.281l-4.627 4.383l2.564 5.88a.8.8 0 0 1-1.14 1.006L12.485 16.657l-6.2 3.488a.8.8 0 0 1-1.14-1.006l2.564-5.88L3.08 8.876a.75.75 0 0 1 .523-1.281h5.627l3.021-6.159a.8.8 0 0 1 1.459 0" /></>);
/** notes-paper-text */
export const StickyNote = make("StickyNote", "sticky-note", <><path d="M13.629 23.25H2.25a1.5 1.5 0 0 1-1.5-1.5V2.25a1.5 1.5 0 0 1 1.5-1.5h19.5a1.5 1.5 0 0 1 1.5 1.5v11.379a1.5 1.5 0 0 1-.439 1.06l-8.122 8.122a1.5 1.5 0 0 1-1.06.439" /><path d="M14.25 23.115V15.75a1.5 1.5 0 0 1 1.5-1.5h7.365M6.75 6.75h12m-12 4.5H12" /></>);
/** tags-1 */
export const Tag = make("Tag", "tag", <><path d="M1.135 2.634v6.258a3 3 0 0 0 .879 2.121l11.63 11.63a.75.75 0 0 0 1.266-.383l1.225-6.126l6.126-1.225a.75.75 0 0 0 .383-1.266l-11.63-11.63a3 3 0 0 0-2.121-.879H2.635a1.5 1.5 0 0 0-1.5 1.5" /><path d="M4.885 6.384a1.5 1.5 0 1 0 3 0a1.5 1.5 0 0 0-3 0" /></>);
/** like */
export const ThumbsUp = make("ThumbsUp", "thumbs-up", <><path d="M.836 10.252h1.39c2.098 0 4.112-.074 5.608-1.544a8 8 0 0 0 2.392-5.566c0-3.385 4.278-1.8 4.278 1.22v3.89a2 2 0 0 0 2 2h4.709c1.046 0 1.925.806 1.946 1.852c.065 3.336-.49 5.763-1.84 8.346c-.778 1.49-2.393 2.32-4.073 2.283c-11.675-.261-10.165-2.231-16.41-2.231" /></>);
/** bin-1 */
export const Trash2 = make("Trash2", "trash-2", <><path d="M1 5h22m-8.75-4h-4.5a1.5 1.5 0 0 0-1.5 1.5V5h7.5V2.5a1.5 1.5 0 0 0-1.5-1.5m-4.5 16.75v-7.5m4.5 7.5v-7.5m4.61 11.37A1.49 1.49 0 0 1 17.37 23H6.63a1.49 1.49 0 0 1-1.49-1.38L3.75 5h16.5z" /></>);
/** performance-increase */
export const TrendingUp = make("TrendingUp", "trending-up", <><path d="M.75 23.25h22.5M6 16.25H3a.76.76 0 0 0-.75.75v6.25h4.5V17a.76.76 0 0 0-.75-.75m7.5-4h-3a.76.76 0 0 0-.75.75v10.25h4.5V13a.76.76 0 0 0-.75-.75m7.5-4h-3a.76.76 0 0 0-.75.75v14.25h4.5V9a.76.76 0 0 0-.75-.75m-16.82.99l16.07-7.3m-1.19 3.19l1.19-3.19L17.07.75" /></>);
/** custom */
export const TriangleAlertIcon = make("TriangleAlertIcon", "triangle-alert", <><path d="M13.341 1.92a1.5 1.5 0 0 0-2.683 0L.909 21.42a1.5 1.5 0 0 0 1.341 2.08h19.5a1.5 1.5 0 0 0 1.341-2.08z" /><path d="M12 9v6" /><path d="M12 18.75a.375.375 0 1 1 0-.75m0 .75a.375.375 0 1 0 0-.75" /></>);
/** custom */
export const Undo2 = make("Undo2", "undo-2", <><path d="M7.5 14.25L2.25 9L7.5 3.75M2.25 9h13.5a6 6 0 0 1 0 12H12" /></>);
/** upload-circle */
export const Upload = make("Upload", "upload", <><path d="M15.75 9.75L12 6L8.25 9.75m3.75 7.5V6" /><path d="M.75 12a11.25 11.25 0 1 0 22.5 0a11.25 11.25 0 0 0-22.5 0" /></>);
/** single-neutral-actions-check-2 */
export const UserCheck = make("UserCheck", "user-check", <><path d="M3 3.75a3 3 0 1 0 6 0a3 3 0 0 0-6 0m7.555 7.138A5.251 5.251 0 0 0 .75 13.5v2.25H3l.75 7.5h4.5l.323-3.233M23.25 17.25a6 6 0 1 1-6-6" /><path d="m23.25 12.749l-5.47 5.47a.75.75 0 0 1-1.06 0L15 16.5" /></>);
/** single-neutral-actions-edit-1 */
export const UserCog = make("UserCog", "user-cog", <><path d="M22.63 14.869L15 22.5l-3.75.75l.75-3.75l7.63-7.631a2.116 2.116 0 0 1 2.992 0l.008.009a2.115 2.115 0 0 1 0 2.991M3.375 4.875a4.125 4.125 0 1 0 8.25 0a4.125 4.125 0 0 0-8.25 0m9.963 9.044A6.729 6.729 0 0 0 .75 17.249" /></>);
/** single-neutral-actions-remove */
export const UserMinus = make("UserMinus", "user-minus", <><path d="M.75 17.25a6.753 6.753 0 0 1 9.4-6.207M3.375 4.876a4.125 4.125 0 1 0 8.25 0a4.125 4.125 0 0 0-8.25 0m7.875 12.373a6 6 0 1 0 12 0a6 6 0 0 0-12 0m8.25-2.251l-4.5 4.5m0-4.5l4.5 4.5" /></>);
/** custom */
export const UserPlus = make("UserPlus", "user-plus", <><path d="M.75 17.25a6.753 6.753 0 0 1 9.4-6.207M3.375 4.876a4.125 4.125 0 1 0 8.25 0a4.125 4.125 0 0 0-8.25 0m7.875 12.373a6 6 0 1 0 12 0a6 6 0 0 0-12 0" /><path d="M17.25 14.25v6m-3-3h6" /></>);
/** multiple-neutral-2 */
export const Users = make("Users", "users", <><path d="M3.375 7.875a4.125 4.125 0 1 0 8.25 0a4.125 4.125 0 0 0-8.25 0M.75 20.25a6.75 6.75 0 0 1 13.5 0m.102-10.125a3.375 3.375 0 1 0 6.75 0a3.375 3.375 0 0 0-6.75 0m1.461 4.943a5.525 5.525 0 0 1 7.437 5.182" /></>);
/** multiple-users-1 */
export const Users2 = make("Users2", "users-2", <><path d="M2.25 6a2.25 2.25 0 1 0 4.5 0a2.25 2.25 0 0 0-4.5 0M4.5 9.75A3.75 3.75 0 0 0 .75 13.5v2.25h1.5l.75 6h3M17.25 6a2.25 2.25 0 1 0 4.5 0a2.25 2.25 0 0 0-4.5 0m2.25 3.75a3.75 3.75 0 0 1 3.75 3.75v2.25h-1.5l-.75 6h-3m-9-18a3 3 0 1 0 6 0a3 3 0 0 0-6 0m8.25 9.75a5.25 5.25 0 1 0-10.5 0v2.25H9l.75 7.5h4.5l.75-7.5h2.25z" /></>);
/** video-call */
export const Video = make("Video", "video", <><path d="M3.59 19.499a2 2 0 0 1-2-2V6.502a2 2 0 0 1 2-2h11.211a2 2 0 0 1 2 2v10.997a2 2 0 0 1-2 2zm13.731-4.998a1 1 0 0 1-.52-.877v-3.247a1 1 0 0 1 .52-.877l3.608-1.976a1 1 0 0 1 1.48.877v7.2a1 1 0 0 1-1.48.876z" /><path strokeMiterlimit="10" d="M6.091 9.122a.36.36 0 0 0-.332.333c0 .166.166.332.332.332m0-.665c.167 0 .333.166.333.333a.36.36 0 0 1-.333.332m6.211-.665a.36.36 0 0 0-.332.333c0 .166.166.332.332.332m0-.665c.167 0 .333.166.333.333a.36.36 0 0 1-.333.332m.194 3.204a3.593 3.593 0 0 1-6.6 0" /></>);
/** custom */
export const X = make("X", "x", <><path d="M3.75 20.25L20.25 3.75m0 16.5L3.75 3.75" /></>);
/** custom */
export const XCircle = make("XCircle", "xcircle", <><path d="M.75 12a11.25 11.25 0 1 0 22.5 0a11.25 11.25 0 0 0-22.5 0" /><path d="m7.5 16.5l9-9m0 9l-9-9" /></>);
/** custom */
export const XIcon = make("XIcon", "x", <><path d="M3.75 20.25L20.25 3.75m0 16.5L3.75 3.75" /></>);
/** custom */
export const XSquare = make("XSquare", "xsquare", <><path d="M3.75.75h16.5a3 3 0 0 1 3 3v16.5a3 3 0 0 1-3 3H3.75a3 3 0 0 1-3-3V3.75a3 3 0 0 1 3-3" /><path d="m7.5 16.5l9-9m0 9l-9-9" /></>);
