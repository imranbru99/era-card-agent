import Link from "next/link";

export function PageIntro({ kicker, title, lede }: { kicker: string; title: string; lede?: string }) {
  return (
    <header className="intro">
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      {lede ? <p className="lede">{lede}</p> : null}
    </header>
  );
}

export function YearStamp({ year }: { year: number }) {
  return <span className="year-stamp">{year}</span>;
}

export function EraFace({
  year,
  sentence,
  read,
  href,
}: {
  year: number;
  sentence: string;
  read: boolean;
  href?: string;
}) {
  const inner = (
    <>
      <YearStamp year={year} />
      <p className="sentence">{sentence}</p>
      <p className={read ? "read-pill" : "unread-pill"}>{read ? "Marked read" : "Not marked read"}</p>
    </>
  );
  if (href) {
    return (
      <Link className="era-card card-link" href={href}>
        {inner}
      </Link>
    );
  }
  return <article className="era-card">{inner}</article>;
}

export function Flash({ saved, error }: { saved?: string; error?: string }) {
  if (saved) return <p className="note-ok">Saved.</p>;
  if (error === "staff") return <p className="note-bad">Staff accounts cannot edit roles or delete users.</p>;
  if (error === "confirm") return <p className="note-bad">Confirm the removal before it is filed.</p>;
  if (error === "self") return <p className="note-bad">You cannot delete the account you are using.</p>;
  if (error === "last-admin") return <p className="note-bad">Keep at least one active admin.</p>;
  if (error === "cards") return <p className="note-bad">This account still wrote cards. Move those sentences first.</p>;
  if (error === "description") return <p className="note-bad">Write a role description of at least a short sentence.</p>;
  if (error === "email") return <p className="note-bad">Enter a valid support email.</p>;
  if (error === "mark") return <p className="note-bad">Choose read or unread.</p>;
  if (error === "fields") return <p className="note-bad">Fill in the required fields.</p>;
  return null;
}

export function Empty({ children }: { children: string }) {
  return <p className="note-wait">{children}</p>;
}

export function CountBlock({ count, label }: { count: number; label: string }) {
  return (
    <div className="panel">
      <p className="kicker">Filed count</p>
      <p className="count">{count}</p>
      <p className="muted">{label}</p>
    </div>
  );
}
