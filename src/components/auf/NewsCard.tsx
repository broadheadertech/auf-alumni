/**
 * Newsroom card: a navy cover (the article's cover photo, or gold line art
 * picked from the category) with the category on it, then date, title and
 * excerpt. Used by the home page newsroom and /news, laid out in `.pub-news`.
 * Server-safe.
 */

import Link from "next/link";

type Art = "rings" | "lines" | "waves";

/** Category → line art; anything unrecognised rotates by position. */
function artFor(category: string | null, index: number): Art {
  if (category && /milestone|anniversar|record/i.test(category)) return "rings";
  if (category && /employ|partner|hiring|career|job/i.test(category)) return "lines";
  if (category && /event|mixer|reunion|webinar|meet/i.test(category)) return "waves";
  return (["rings", "lines", "waves"] as const)[index % 3];
}

/** Decorative gold-on-navy line art, drawn to fill a 320×200 cover. */
function CoverArt({ art }: { art: Art }) {
  const gold = "var(--pub-gold)";
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {art === "rings" && (
        <g fill="none" stroke={gold} strokeWidth="0.8" opacity=".55">
          {Array.from({ length: 22 }, (_, i) => (
            <circle key={i} cx="236" cy="150" r={12 + i * 14} />
          ))}
        </g>
      )}
      {art === "lines" && (
        <g stroke={gold} strokeWidth="0.8" fill="none">
          <g opacity=".22">
            {Array.from({ length: 6 }, (_, i) => (
              <line key={i} x1="0" x2="320" y1={20 + i * 34} y2={20 + i * 34} />
            ))}
          </g>
          <g opacity=".45">
            {Array.from({ length: 30 }, (_, i) => (
              <line key={i} x1={-200 + i * 18} y1="200" x2={i * 18} y2="0" />
            ))}
          </g>
        </g>
      )}
      {art === "waves" && (
        <g fill="none" stroke={gold} strokeWidth="0.8" opacity=".55">
          {Array.from({ length: 13 }, (_, i) => {
            const y = 40 + i * 9;
            const a = 14 + i * 1.5;
            return (
              <path
                key={i}
                d={`M-10 ${y} C 60 ${y - a}, 120 ${y - a}, 170 ${y} S 280 ${y + a}, 330 ${y - a / 2}`}
              />
            );
          })}
        </g>
      )}
    </svg>
  );
}

export function NewsCard({
  href,
  title,
  excerpt,
  category,
  date,
  coverUrl,
  index,
  as: Heading = "h3",
}: {
  href: string;
  title: string;
  excerpt: string | null;
  category: string | null;
  date: string;
  coverUrl: string | null;
  index: number;
  as?: "h2" | "h3";
}) {
  return (
    <Link href={href} className="pub-card">
      <span className="pub-card-cv">
        {coverUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={coverUrl} alt="" loading="lazy" decoding="async" />
        ) : (
          <CoverArt art={artFor(category, index)} />
        )}
        {category && <span className="pub-card-cat">{category}</span>}
      </span>
      <span className="pub-card-d">{date}</span>
      <Heading>{title}</Heading>
      {excerpt && <p>{excerpt}</p>}
    </Link>
  );
}
