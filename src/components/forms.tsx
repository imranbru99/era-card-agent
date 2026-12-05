"use client";

import { useActionState } from "react";
import { savePassword, saveProfile } from "@/server/account-actions";
import { saveUser } from "@/server/admin-actions";
import { login, register } from "@/server/auth-actions";
import { saveCard } from "@/server/card-actions";
import { sendMessage } from "@/server/contact-actions";
import { savePost } from "@/server/content-actions";
import type { CardFace, FormState, RoleOption, SessionUser } from "@/lib/types";

const empty: FormState = { error: "" };

function Pending({ pending, label }: { pending: boolean; label: string }) {
  return (
    <button className="btn btn-sepia" type="submit" disabled={pending}>
      {pending ? "Saving" : label}
    </button>
  );
}

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(login, empty);
  return (
    <form action={action} className="fields">
      <input type="hidden" name="next" value={next} />
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <label>
        Email
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" required minLength={8} />
      </label>
      <Pending pending={pending} label="Sign in" />
    </form>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, empty);
  return (
    <form action={action} className="fields">
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="new-password" required minLength={8} />
      </label>
      <Pending pending={pending} label="Open a learner desk" />
    </form>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, empty);
  return (
    <form action={action} className="fields">
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Subject
        <input name="subject" required />
      </label>
      <label>
        Message
        <textarea name="message" required minLength={12} />
      </label>
      <Pending pending={pending} label="Send the note" />
    </form>
  );
}

export function ProfileForm({ user }: { user: SessionUser }) {
  const [state, action, pending] = useActionState(saveProfile, empty);
  return (
    <form action={action} className="fields">
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <label>
        Name
        <input name="name" defaultValue={user.name} required />
      </label>
      <label>
        Phone
        <input name="phone" defaultValue={user.phone} />
      </label>
      <label>
        Title
        <input name="title" defaultValue={user.title} />
      </label>
      <label>
        Desk
        <input name="desk" defaultValue={user.desk} />
      </label>
      <label className="check">
        <input type="checkbox" name="notifyOnFile" defaultChecked={user.notifyOnFile} />
        Notify me when READ_COUNT files a count
      </label>
      <Pending pending={pending} label="Save profile" />
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(savePassword, empty);
  return (
    <form action={action} className="fields">
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <label>
        Current password
        <input name="current" type="password" autoComplete="current-password" required />
      </label>
      <label>
        New password
        <input name="next" type="password" autoComplete="new-password" required minLength={8} />
      </label>
      <Pending pending={pending} label="Change password" />
    </form>
  );
}

export function CardForm({
  card,
  returnTo,
}: {
  card?: CardFace | null;
  returnTo: "desk" | "admin";
}) {
  const [state, action, pending] = useActionState(saveCard, empty);
  return (
    <form action={action} className="fields">
      {card ? <input type="hidden" name="id" value={card.id} /> : null}
      <input type="hidden" name="returnTo" value={returnTo} />
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <label>
        Year
        <input name="year" inputMode="numeric" defaultValue={card?.year ?? ""} required />
      </label>
      <label>
        One true short sentence
        <input name="sentence" defaultValue={card?.sentence ?? ""} required maxLength={140} />
      </label>
      <p className="muted">End with one period. Era Card does not invent the sentence.</p>
      <label>
        Desk note
        <input name="note" defaultValue={card?.note ?? ""} maxLength={240} />
      </label>
      <Pending pending={pending} label={card ? "Save the card" : "Add the card"} />
    </form>
  );
}

export function UserForm({
  user,
  roles,
  actorRole,
}: {
  user?: {
    id: string;
    name: string;
    email: string;
    phone: string;
    title: string;
    desk: string;
    roleId: string;
    active: boolean;
    notifyOnFile: boolean;
  } | null;
  roles: RoleOption[];
  actorRole: string;
}) {
  const [state, action, pending] = useActionState(saveUser, empty);
  const staff = actorRole !== "ADMIN";
  return (
    <form action={action} className="fields">
      {user ? <input type="hidden" name="id" value={user.id} /> : null}
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <label>
        Name
        <input name="name" defaultValue={user?.name ?? ""} required />
      </label>
      <label>
        Email
        <input name="email" type="email" defaultValue={user?.email ?? ""} required />
      </label>
      <label>
        Phone
        <input name="phone" defaultValue={user?.phone ?? ""} />
      </label>
      <label>
        Title
        <input name="title" defaultValue={user?.title ?? ""} />
      </label>
      <label>
        Desk
        <input name="desk" defaultValue={user?.desk ?? "Sepia desk"} />
      </label>
      {staff ? (
        <p className="note-wait">Staff accounts cannot edit roles. A new account is a learner.</p>
      ) : (
        <label>
          Role
          <select name="roleId" defaultValue={user?.roleId ?? roles.find((role) => role.name === "USER")?.id}>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </label>
      )}
      <label className="check">
        <input type="checkbox" name="active" defaultChecked={user?.active ?? true} />
        Active
      </label>
      <label className="check">
        <input type="checkbox" name="notifyOnFile" defaultChecked={user?.notifyOnFile ?? true} />
        Notify when the count is filed
      </label>
      <label>
        {user ? "Replacement password" : "Password"}
        <input name="password" type="password" autoComplete="new-password" minLength={user ? undefined : 8} />
      </label>
      <Pending pending={pending} label={user ? "Save account" : "Create account"} />
    </form>
  );
}

export function PostForm({
  post,
}: {
  post?: {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    authorName: string;
    published: boolean;
  } | null;
}) {
  const [state, action, pending] = useActionState(savePost, empty);
  return (
    <form action={action} className="fields">
      {post ? <input type="hidden" name="id" value={post.id} /> : null}
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <label>
        Title
        <input name="title" defaultValue={post?.title ?? ""} required />
      </label>
      <label>
        Slug
        <input name="slug" defaultValue={post?.slug ?? ""} />
      </label>
      <label>
        Excerpt
        <input name="excerpt" defaultValue={post?.excerpt ?? ""} required />
      </label>
      <label>
        Author name
        <input name="authorName" defaultValue={post?.authorName ?? ""} />
      </label>
      <label>
        Essay
        <textarea name="content" defaultValue={post?.content ?? ""} required />
      </label>
      <label className="check">
        <input type="checkbox" name="published" defaultChecked={post?.published ?? false} />
        Published
      </label>
      <Pending pending={pending} label={post ? "Save essay" : "Create essay"} />
    </form>
  );
}
