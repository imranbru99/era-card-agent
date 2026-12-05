export const PERMISSIONS = [
  {
    key: "cards.read",
    name: "Read the shelf",
    description: "View each year, the sentence, and whether a learner marked the card read.",
  },
  {
    key: "cards.write",
    name: "Write a card",
    description: "Add or edit a year and one true short sentence. Learners do not receive this.",
  },
  {
    key: "cards.mark",
    name: "Mark a card read",
    description: "Mark a card read or return it to unread. The sentence stays as written.",
  },
  {
    key: "users.read",
    name: "Read accounts",
    description: "View the account directory.",
  },
  {
    key: "users.write",
    name: "Edit accounts",
    description: "Create learner accounts and update names. Role changes stay with admins.",
  },
  {
    key: "users.delete",
    name: "Delete accounts",
    description: "Remove an account. The server action allows this for admins only.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change which permissions a role holds. The server action allows this for admins only.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the READ_COUNT queue.",
  },
  {
    key: "jobs.process",
    name: "Run the read job",
    description: "Enqueue and run READ_COUNT so the filed count matches cards marked read.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change desk settings, including the readEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the journal",
    description: "Publish and edit essays about the shelf.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit rates, quotes, and the paper register.",
  },
  {
    key: "notifications.read",
    name: "Read all notices",
    description: "View in-app notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail.",
  },
  {
    key: "export.cards",
    name: "Export the shelf",
    description: "Download a detailed CSV of every era card.",
  },
  {
    key: "messages.read",
    name: "Read contact notes",
    description: "View notes sent from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = ["cards.read", "cards.mark"];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  return user.role === "ADMIN" || user.permissions.includes(permission);
}

export function isAdmin(user: { role: string }) {
  return user.role === "ADMIN";
}
